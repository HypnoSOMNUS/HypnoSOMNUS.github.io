import React, { useState } from 'react';
import { motion } from 'framer-motion';

type AmpTopology = 'cs-res' | 'cs-diode' | 'cs-csource' | 'cs-degen' | 'sf' | 'cascode';

const TOPO_INFO: Record<
  AmpTopology,
  { name: string; short: string; polarity: string; keyFormula: string; intuition: string; swingLossVov: number }
> = {
  'cs-res': {
    name: '共源级 · 电阻负载 (CS + RD)',
    short: 'CS + RD',
    polarity: '反相 (-)',
    keyFormula: 'Av = -gm · (RD ∥ rO) ,  Rout = RD ∥ rO',
    intuition: '增大 RD 可提升增益，但受 VDD 压降限制 (ID·RD 不能太大，否则 M1 掉入线性区) 且影响速度。',
    swingLossVov: 1,
  },
  'cs-diode': {
    name: '共源级 · 二极管连接负载',
    short: 'CS + Diode',
    polarity: '反相 (-)',
    keyFormula: 'Av ≈ -gm1 / (gm2 + gmb2) ≈ -√[(W/L)1 / (W/L)2]',
    intuition: '增益仅由几何尺寸比决定（线性度极佳、抗工艺波动），但增益受限且消耗额外 VTH 裕度！',
    swingLossVov: 2.2,
  },
  'cs-csource': {
    name: '共源级 · 电流源负载',
    short: 'CS + I_load',
    polarity: '反相 (-)',
    keyFormula: 'Av = -gm1 · (rO1 ∥ rO2) ,  Rout = rO1 ∥ rO2',
    intuition: '用饱和区 PMOS 充当高阻负载，打破电阻直流压降矛盾，逼近单管本征增益 gm·rO/2。',
    swingLossVov: 2,
  },
  'cs-degen': {
    name: '共源级 · 源极负反馈 (Degeneration)',
    short: 'CS + RS',
    polarity: '反相 (-)',
    keyFormula: 'Gm = gm/(1+gmRS) ,  Rout ≈ [1+(gm+gmb)rO]RS + rO',
    intuition: '串联 RS 牺牲一部分跨导换取极高线性度，同时将输出阻抗放大近 (1 + gm·rO) 倍！',
    swingLossVov: 1.8,
  },
  sf: {
    name: '源极跟随器 (Source Follower / CD)',
    short: 'Source Follower',
    polarity: '同相 (+)',
    keyFormula: 'Av = gm·RL / [1 + (gm + gmb)RL] < 1 ,  Rout ≈ 1/(gm + gmb)',
    intuition: '高输入阻抗、极低输出阻抗（理想电压缓冲器），但体效应 gmb 使增益永远小于 1/(1+η) 且电平下移 VGS。',
    swingLossVov: 2.3,
  },
  cascode: {
    name: '共源共栅级 (Cascode = CS + CG)',
    short: 'Cascode',
    polarity: '反相 (-)',
    keyFormula: 'Rout ≈ (gm2 + gmb2)·rO2·rO1 ,  Av ≈ -gm1·gm2·rO1·rO2',
    intuition: '上管 CG 像盾牌屏蔽漏极电压波动，输出阻抗暴增至 (gm·rO)·rO 量级（~gm²rO² 增益），代价是损失额外 1 个 Vov 摆幅！',
    swingLossVov: 3,
  },
};

export const AnalogAmplifierLab: React.FC = () => {
  const [topo, setTopo] = useState<AmpTopology>('cascode');
  const [gm, setGm] = useState(2.0); // mS
  const [rO, setRO] = useState(40); // kOhm
  const [rLoad, setRLoad] = useState(15); // kOhm (RD or RS)
  const [eta, setEta] = useState(0.2); // gmb / gm

  const gmb = gm * eta;
  const gmrO = gm * rO; // dimensionless (mS * kOhm = 1)
  const vdd = 1.8;
  const vov = 0.25;

  const compute = () => {
    const par = (a: number, b: number) => (a * b) / (a + b);
    switch (topo) {
      case 'cs-res': {
        const rout = par(rLoad, rO);
        const av = -gm * rout;
        return { av, rin: '∞ (Gate)', rout, routUnit: 'kΩ' };
      }
      case 'cs-diode': {
        const rDiode = 1 / (gm * 0.5 + gmb * 0.5); // assume (W/L)2 = 0.25 (W/L)1 => gm2 = 0.5 gm1
        const rout = par(rDiode, rO);
        const av = -gm * rout;
        return { av, rin: '∞ (Gate)', rout, routUnit: 'kΩ' };
      }
      case 'cs-csource': {
        const rout = par(rO, rO);
        const av = -gm * rout;
        return { av, rin: '∞ (Gate)', rout, routUnit: 'kΩ' };
      }
      case 'cs-degen': {
        const rs = rLoad * 0.2; // scale RS to reasonable 0.4–6 kOhm
        const routUp = rO + (1 + (gm + gmb) * rO) * rs;
        const gmEff = gm / (1 + (gm + gmb) * rs);
        const av = -gmEff * par(rLoad, routUp);
        return { av, rin: '∞ (Gate)', rout: routUp, routUnit: 'kΩ' };
      }
      case 'sf': {
        const rout = 1 / (gm + gmb + 1 / rO);
        const av = (gm * par(rLoad, rO)) / (1 + (gm + gmb) * par(rLoad, rO));
        return { av, rin: '∞ (Gate)', rout, routUnit: 'kΩ' };
      }
      case 'cascode': {
        const routDown = (1 + (gm + gmb) * rO) * rO + rO;
        const routTotal = par(routDown, routDown); // cascode PMOS load too
        const av = -gm * routTotal;
        return { av, rin: '∞ (Gate)', rout: routTotal, routUnit: 'kΩ' };
      }
    }
  };

  const res = compute();
  const avDb = 20 * Math.log10(Math.max(0.01, Math.abs(res.av)));
  const info = TOPO_INFO[topo];
  const maxSwing = Math.max(0.2, vdd - info.swingLossVov * vov);
  const swingPct = (maxSwing / vdd) * 100;

  return (
    <div className="space-y-4">
      {/* Topology selector pills */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(TOPO_INFO) as AmpTopology[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTopo(key)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
              topo === key
                ? 'border-[var(--accent-indigo)] bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] font-semibold'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
            }`}
          >
            {TOPO_INFO[key].short}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Animated Topology Schematic */}
        <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
          <div className="flex items-center justify-between text-xs font-mono-tech mb-2">
            <span className="font-bold text-[var(--text-primary)]">{info.name}</span>
            <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--accent-indigo)]">
              {info.polarity}
            </span>
          </div>

          <svg viewBox="0 0 360 220" className="w-full h-auto select-none">
            {/* VDD & GND */}
            <line x1="110" y1="16" x2="230" y2="16" stroke="#3b82f6" strokeWidth="3" />
            <text x="158" y="12" fill="#3b82f6" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>
            <line x1="125" y1="204" x2="215" y2="204" stroke="var(--text-secondary)" strokeWidth="3" />
            <text x="158" y="217" fill="var(--text-secondary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">GND</text>

            {/* Central signal trunk */}
            <line x1="170" y1="16" x2="170" y2="204" stroke="var(--accent-primary)" strokeWidth="2.2" className="animate-current-flow-slow" />

            {/* Top load block */}
            {topo !== 'sf' && (
              <g>
                <rect x="132" y="30" width="76" height="40" rx="8" fill="var(--bg-surface)" stroke="#f97316" strokeWidth="2" />
                <text x="170" y="54" textAnchor="middle" fill="#f97316" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                  {topo === 'cs-res' || topo === 'cs-degen'
                    ? `R_D = ${rLoad}kΩ`
                    : topo === 'cs-diode'
                      ? 'Diode M2'
                      : topo === 'cascode'
                        ? 'Cascode I'
                        : 'PMOS I_load'}
                </text>
              </g>
            )}

            {/* Cascode upper CG device M2 */}
            {topo === 'cascode' && (
              <g>
                <rect x="135" y="92" width="70" height="32" rx="7" fill="var(--bg-surface)" stroke="#818cf8" strokeWidth="2.2" />
                <text x="170" y="112" textAnchor="middle" fill="#818cf8" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">CG M2 (Vb)</text>
                <line x1="95" y1="108" x2="135" y2="108" stroke="#818cf8" strokeWidth="2" />
                <text x="72" y="112" fill="#818cf8" fontSize="10" fontFamily="JetBrains Mono">Vb</text>
              </g>
            )}

            {/* Main amplifying transistor M1 */}
            <rect
              x="135"
              y={topo === 'sf' ? 60 : topo === 'cascode' ? 142 : 114}
              width="70"
              height="36"
              rx="8"
              fill="var(--bg-surface)"
              stroke="#10b981"
              strokeWidth="2.5"
            />
            <text
              x="170"
              y={topo === 'sf' ? 82 : topo === 'cascode' ? 164 : 136}
              textAnchor="middle"
              fill="#10b981"
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono"
            >
              M1 (gm={gm})
            </text>

            {/* Input wire */}
            <line
              x1="62"
              y1={topo === 'sf' ? 78 : topo === 'cascode' ? 160 : 132}
              x2="135"
              y2={topo === 'sf' ? 78 : topo === 'cascode' ? 160 : 132}
              stroke="var(--accent-primary)"
              strokeWidth="2.5"
            />
            <circle cx="62" cy={topo === 'sf' ? 78 : topo === 'cascode' ? 160 : 132} r="4.5" fill="var(--accent-primary)" />
            <text x="26" y={(topo === 'sf' ? 78 : topo === 'cascode' ? 160 : 132) + 4} fill="var(--accent-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
              V_in
            </text>

            {/* Degeneration RS or SF RL at bottom */}
            {(topo === 'cs-degen' || topo === 'sf') && (
              <g>
                <rect x="135" y="160" width="70" height="32" rx="7" fill="var(--bg-surface)" stroke="#eab308" strokeWidth="2" />
                <text x="170" y="180" textAnchor="middle" fill="#ca8a04" className="dark:fill-yellow-400" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                  {topo === 'sf' ? `R_L=${rLoad}kΩ` : `R_S=${(rLoad * 0.2).toFixed(1)}kΩ`}
                </text>
              </g>
            )}

            {/* Output wire */}
            <line
              x1="170"
              y1={topo === 'sf' ? 128 : 82}
              x2="282"
              y2={topo === 'sf' ? 128 : 82}
              stroke="var(--accent-copper)"
              strokeWidth="2.5"
            />
            <circle cx="282" cy={topo === 'sf' ? 128 : 82} r="5" fill="var(--accent-copper)" />
            <text x="292" y={(topo === 'sf' ? 128 : 82) + 4} fill="var(--accent-copper)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
              V_out
            </text>

            {/* Rout arrow annotation */}
            <text x="218" y={(topo === 'sf' ? 128 : 82) - 10} fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
              ← R_out = {res.rout >= 1000 ? `${(res.rout / 1000).toFixed(2)} MΩ` : `${res.rout.toFixed(1)} kΩ`}
            </text>
          </svg>

          <div className="mt-2 p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11.5px] font-mono-tech text-[var(--accent-indigo)] text-center">
            {info.keyFormula}
          </div>
        </div>

        {/* Live Metrics + Headroom Gauge + Sliders */}
        <div className="lg:col-span-6 space-y-3">
          {/* Numeric KPIs */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center">
              <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">小信号增益 Av</div>
              <div className="text-base font-mono-tech font-bold text-[var(--accent-primary)] mt-0.5">
                {res.av.toFixed(1)} V/V
              </div>
              <div className="text-[10.5px] font-mono-tech text-[var(--text-muted)]">{avDb.toFixed(1)} dB</div>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center">
              <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">输出阻抗 R_out</div>
              <div className="text-base font-mono-tech font-bold text-[var(--accent-copper)] mt-0.5">
                {res.rout >= 1000 ? `${(res.rout / 1000).toFixed(2)} MΩ` : `${res.rout.toFixed(1)} kΩ`}
              </div>
              <div className="text-[10.5px] font-mono-tech text-[var(--text-muted)]">gm·rO = {gmrO.toFixed(0)}</div>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center">
              <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">可用摆幅 (1.8V)</div>
              <div className="text-base font-mono-tech font-bold text-[var(--accent-indigo)] mt-0.5">
                {maxSwing.toFixed(2)} V
              </div>
              <div className="text-[10.5px] font-mono-tech text-[var(--text-muted)]">损耗 ≈ {info.swingLossVov}Vov</div>
            </div>
          </div>

          {/* Headroom bar */}
          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="flex justify-between text-[11px] font-mono-tech mb-1.5">
              <span className="text-[var(--text-secondary)]">输出摆幅裕度 (Voltage Headroom)</span>
              <span className="font-bold text-[var(--accent-indigo)]">{swingPct.toFixed(0)}% of VDD</span>
            </div>
            <div className="h-3 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <motion.div
                animate={{ width: `${swingPct}%` }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-indigo)] rounded-full"
              />
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-2 mb-0 leading-relaxed">{info.intuition}</p>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
            {[
              { label: '跨导 gm (mS)', v: gm, min: 0.5, max: 6.0, step: 0.25, set: setGm },
              { label: '输出电阻 rO (kΩ)', v: rO, min: 10, max: 120, step: 5, set: setRO },
              { label: '负载电阻 RD/RL (kΩ)', v: rLoad, min: 2, max: 40, step: 1, set: setRLoad },
              { label: '体效应 η = gmb/gm', v: eta, min: 0, max: 0.35, step: 0.05, set: setEta },
            ].map((s) => (
              <label key={s.label} className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span className="text-[var(--text-secondary)]">{s.label}</span>
                  <span className="font-bold text-[var(--accent-primary)]">{s.v}</span>
                </div>
                <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="w-full studio-slider" />
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
