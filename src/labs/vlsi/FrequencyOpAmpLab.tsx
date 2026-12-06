import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const OPAMP_TOPOS = [
  {
    id: 'ota5t',
    name: '5T OTA (单级五管)',
    gain: 45,
    swing: 80,
    speed: 92,
    power: 90,
    formula: 'Av = gmN · (rON ∥ rOP)',
    note: '结构最简、速度最快、单极点易稳定，但直流增益仅 ~30–40 dB（受单管本征增益限制）。',
  },
  {
    id: 'telescopic',
    name: 'Telescopic Cascode (套筒式)',
    gain: 82,
    swing: 45,
    speed: 85,
    power: 82,
    formula: 'Av ≈ gm1 · [(gm3·rO3·rO1) ∥ (gm5·rO5·rO7)]',
    note: '高速高增益且功耗低（仅两支路），最大缺点是堆叠 5 管导致输出摆幅最小，且输入/输出难以短接作单位增益缓冲。',
  },
  {
    id: 'folded',
    name: 'Folded Cascode (折叠共源共栅)',
    gain: 78,
    swing: 68,
    speed: 75,
    power: 60,
    formula: 'Av ≈ gm1 · [(gm3·rO3·(rO1∥rO5)) ∥ (gm7·rO7·rO9)]',
    note: '将输入管折叠分离，允许输入共模包含地/电源轨且摆幅略大于套筒式；代价是功耗翻倍且噪声稍大。',
  },
  {
    id: 'twostage',
    name: 'Two-Stage Op-Amp (两级运放)',
    gain: 88,
    swing: 95,
    speed: 58,
    power: 62,
    formula: 'Av = Av1 · Av2 = [gm1(rO2∥rO4)] · [gm6(rO6∥rO7)]',
    note: '第一级提供高增益，第二级 CS 提供接近轨到轨的最大输出摆幅！但有两个低频极点，必须加密勒补偿电容 Cc（会产生 RHP 零点）。',
  },
  {
    id: 'gainboost',
    name: 'Gain-Boosted Cascode (增益自举)',
    gain: 98,
    swing: 50,
    speed: 78,
    power: 55,
    formula: 'Rout ≈ (A1 + 1)·gm2·rO2·rO1',
    note: '用辅助放大器 A1 负反馈钳位 Cascode 源端电位，不增加额外管子堆叠即可将增益再抬升 A1 倍（突破 100 dB）！',
  },
];

export const FrequencyOpAmpLab: React.FC = () => {
  const [tab, setTab] = useState<'miller' | 'opamp'>('miller');

  // Miller & CS frequency response parameters
  const [gm, setGm] = useState(2.5); // mS
  const [rd, setRd] = useState(10); // kOhm
  const [rs, setRs] = useState(2); // kOhm source impedance
  const [cgs, setCgs] = useState(100); // fF
  const [cgd, setCgd] = useState(30); // fF (Miller cap!)
  const [cl, setCl] = useState(120); // fF

  const [selectedOp, setSelectedOp] = useState('telescopic');

  // Exact CS stage calculations
  const av0 = gm * rd; // DC gain magnitude (mS * kOhm = V/V)
  const avDb = 20 * Math.log10(Math.max(1, av0));
  const cMillerIn = cgd * (1 + av0); // fF
  const cMillerOut = cgd * (1 + 1 / Math.max(0.1, av0)); // fF

  // Dominant input pole fp1 & output pole fp2 (in MHz)
  // R(kOhm) * C(fF) = 1e3 * 1e-15 = 1e-12 s = ps => f = 1/(2*pi*tau_ps) * 1e6 MHz
  const tauInPs = rs * (cgs + cMillerIn);
  const tauOutPs = rd * (cl + cMillerOut);
  const fp1Mhz = 1e6 / (2 * Math.PI * Math.max(1, tauInPs));
  const fp2Mhz = 1e6 / (2 * Math.PI * Math.max(1, tauOutPs));
  // RHP zero: wz = gm / Cgd => gm(mS=1e-3) / Cgd(fF=1e-15) = 1e12 rad/s => fz = (gm/cgd) * 1e6 / (2*pi) MHz
  const fzMhz = (gm / Math.max(1, cgd)) * (1e6 / (2 * Math.PI));

  // Plot Bode magnitude from 1 MHz (10^0) to 100 GHz (10^5 MHz)
  const W = 390;
  const H = 205;
  const pL = 42;
  const pR = 16;
  const pT = 18;
  const pB = 30;
  const minLogF = 0; // 1 MHz
  const maxLogF = 5; // 100 GHz
  const minDb = -20;
  const maxDb = 45;

  const toX = (logF: number) => pL + ((logF - minLogF) / (maxLogF - minLogF)) * (W - pL - pR);
  const toY = (db: number) => H - pB - ((Math.max(minDb, Math.min(maxDb, db)) - minDb) / (maxDb - minDb)) * (H - pT - pB);

  const bodePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const logF = minLogF + (i / 90) * (maxLogF - minLogF);
      const f = Math.pow(10, logF);
      // Exact 2-pole + 1-zero magnitude
      const mag =
        (av0 * Math.sqrt(1 + Math.pow(f / fzMhz, 2))) /
        (Math.sqrt(1 + Math.pow(f / fp1Mhz, 2)) * Math.sqrt(1 + Math.pow(f / fp2Mhz, 2)));
      const db = 20 * Math.log10(Math.max(1e-4, mag));
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(logF).toFixed(1)} ${toY(db).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [av0, fp1Mhz, fp2Mhz, fzMhz]);

  const activeOp = OPAMP_TOPOS.find((o) => o.id === selectedOp) || OPAMP_TOPOS[0];

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setTab('miller')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'miller'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          密勒效应 & 共源高频波特图 (Lect 19)
        </button>
        <button
          type="button"
          onClick={() => setTab('opamp')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'opamp'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          五种 Op-Amp 架构权衡矩阵 (Lect 20)
        </button>
      </div>

      {tab === 'miller' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Bode Plot */}
          <div className="lg:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech mb-2">
              <span className="font-bold text-[var(--text-primary)]">BODE MAGNITUDE |H(jω)| (dB)</span>
              <span className="text-[var(--accent-copper)]">
                Miller 放大: C_gd={cgd}fF → 等效输入 {cMillerIn.toFixed(0)}fF ({(1 + av0).toFixed(0)}×!)
              </span>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
              {/* Grid lines */}
              {[0, 20, 40].map((db) => (
                <g key={db}>
                  <line x1={pL} y1={toY(db)} x2={W - pR} y2={toY(db)} stroke={db === 0 ? 'var(--border-strong)' : 'var(--border-subtle)'} strokeDasharray={db === 0 ? 'none' : '3 3'} />
                  <text x="8" y={toY(db) + 3} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">{db}dB</text>
                </g>
              ))}

              {/* Decade labels */}
              {[
                { lf: 0, lbl: '1M' },
                { lf: 1, lbl: '10M' },
                { lf: 2, lbl: '100M' },
                { lf: 3, lbl: '1G' },
                { lf: 4, lbl: '10G' },
                { lf: 5, lbl: '100G' },
              ].map((d) => (
                <text key={d.lf} x={toX(d.lf)} y={H - 10} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono">
                  {d.lbl}Hz
                </text>
              ))}

              {/* Pole & Zero vertical markers */}
              {[
                { f: fp1Mhz, lbl: `fp1`, color: '#10b981' },
                { f: fp2Mhz, lbl: `fp2`, color: '#3b82f6' },
                { f: fzMhz, lbl: `fz(RHP)`, color: '#f43f5e' },
              ].map((m) => {
                const lf = Math.log10(Math.max(1, m.f));
                if (lf < minLogF || lf > maxLogF) return null;
                return (
                  <g key={m.lbl}>
                    <line x1={toX(lf)} y1={pT} x2={toX(lf)} y2={H - pB} stroke={m.color} strokeWidth="1.4" strokeDasharray="4 3" />
                    <text x={toX(lf) + 3} y={pT + 11} fill={m.color} fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                      {m.lbl}
                    </text>
                  </g>
                );
              })}

              {/* Main Bode curve */}
              <path d={bodePath} fill="none" stroke="var(--accent-primary)" strokeWidth="2.8" />
            </svg>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 text-center font-mono-tech">
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">DC 增益 |Av0|</div>
                <div className="text-xs font-bold text-[var(--text-primary)]">{avDb.toFixed(1)} dB ({av0.toFixed(0)}×)</div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-emerald-500/35">
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400">主极点 f_p1</div>
                <div className="text-xs font-bold text-[var(--text-primary)]">{fp1Mhz >= 1000 ? `${(fp1Mhz / 1000).toFixed(2)} GHz` : `${fp1Mhz.toFixed(1)} MHz`}</div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-blue-500/35">
                <div className="text-[10px] text-blue-600 dark:text-blue-400">次极点 f_p2</div>
                <div className="text-xs font-bold text-[var(--text-primary)]">{fp2Mhz >= 1000 ? `${(fp2Mhz / 1000).toFixed(2)} GHz` : `${fp2Mhz.toFixed(1)} MHz`}</div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-rose-500/35">
                <div className="text-[10px] text-rose-600 dark:text-rose-400">右半平面零点 f_z</div>
                <div className="text-xs font-bold text-[var(--text-primary)]">{fzMhz >= 1000 ? `${(fzMhz / 1000).toFixed(2)} GHz` : `${fzMhz.toFixed(0)} MHz`}</div>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="lg:col-span-5 p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              拖动 C_GD 观察密勒倍增效应如何把主极点狠狠向左拽！
            </div>
            {[
              { label: '密勒跨接电容 C_GD (fF)', v: cgd, min: 5, max: 120, step: 5, set: setCgd },
              { label: '栅源电容 C_GS (fF)', v: cgs, min: 20, max: 300, step: 10, set: setCgs },
              { label: '负载电容 C_L (fF)', v: cl, min: 20, max: 400, step: 10, set: setCl },
              { label: '跨导 gm (mS)', v: gm, min: 0.5, max: 6.0, step: 0.25, set: setGm },
              { label: '源内阻 R_S (kΩ)', v: rs, min: 0.5, max: 10, step: 0.5, set: setRs },
              { label: '负载电阻 R_D (kΩ)', v: rd, min: 2, max: 30, step: 1, set: setRd },
            ].map((s) => (
              <label key={s.label} className="block">
                <div className="flex justify-between text-[11px] font-mono-tech">
                  <span className="text-[var(--text-secondary)]">{s.label}</span>
                  <span className="font-bold text-[var(--accent-primary)]">{s.v}</span>
                </div>
                <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="w-full studio-slider" />
              </label>
            ))}
            <div className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
              重要考点：CS 存在前馈通路导致<strong>右半平面零点 (RHP Zero)</strong> <code className="font-mono-tech">ω_z = +gm/C_GD</code>，它会抬高幅度但<strong>恶化相位裕度 (-90°)</strong>；Cascode 架构大幅削弱了 C_GD 的密勒放大！
            </div>
          </div>
        </div>
      ) : (
        /* Op-Amp Architecture Comparison Matrix */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 space-y-1.5">
            {OPAMP_TOPOS.map((op) => (
              <button
                key={op.id}
                type="button"
                onClick={() => setSelectedOp(op.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                  selectedOp === op.id
                    ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-xs font-bold text-[var(--text-primary)]">{op.name}</div>
                <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mt-0.5 truncate">{op.formula}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-4">
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)]">{activeOp.name}</div>
              <div className="mt-1.5 p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono-tech text-xs text-[var(--accent-primary)]">
                {activeOp.formula}
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                { lbl: '直流增益 (DC Gain)', val: activeOp.gain, color: 'bg-teal-500' },
                { lbl: '输出摆幅 (Output Swing)', val: activeOp.swing, color: 'bg-indigo-500' },
                { lbl: '速度 / 带宽 (Speed & Stability)', val: activeOp.speed, color: 'bg-amber-500' },
                { lbl: '能效优势 (Low Power)', val: activeOp.power, color: 'bg-emerald-500' },
              ].map((m) => (
                <div key={m.lbl}>
                  <div className="flex justify-between text-xs font-mono-tech mb-1">
                    <span className="text-[var(--text-secondary)]">{m.lbl}</span>
                    <span className="font-bold text-[var(--text-primary)]">{m.val} / 100</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <motion.div
                      animate={{ width: `${m.val}%` }}
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      className={`h-full rounded-full ${m.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] m-0">
              <strong className="text-[var(--accent-copper)]">考试速判要点：</strong> {activeOp.note}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
