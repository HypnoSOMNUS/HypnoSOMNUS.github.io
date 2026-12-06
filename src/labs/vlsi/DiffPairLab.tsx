import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export const DiffPairLab: React.FC = () => {
  const [mode, setMode] = useState<'steer' | 'half'>('steer');
  const [dVin, setDVin] = useState(0.15); // V
  const [iss, setIss] = useState(1.0); // mA
  const [knWl, setKnWl] = useState(8.0); // mA/V^2 (= mu_n Cox W/L)
  const [halfType, setHalfType] = useState<'dm' | 'cm'>('dm');
  const [rss, setRss] = useState(50); // kOhm tail source resistance
  const [rd, setRd] = useState(5); // kOhm

  // Full steering input voltage: dVin1 = sqrt(2 * Iss / (mu_n Cox W/L))
  const dVin1 = Math.sqrt((2 * iss) / knWl);

  const calcCurrents = (dv: number) => {
    if (Math.abs(dv) >= dVin1) {
      return dv > 0 ? { id1: iss, id2: 0 } : { id1: 0, id2: iss };
    }
    const diff = 0.5 * knWl * dv * Math.sqrt((4 * iss) / knWl - dv * dv);
    return {
      id1: 0.5 * (iss + diff),
      id2: 0.5 * (iss - diff),
    };
  };

  const curr = calcCurrents(dVin);
  const id1Pct = (curr.id1 / iss) * 100;
  const id2Pct = (curr.id2 / iss) * 100;
  const gm0 = Math.sqrt(knWl * iss); // mS at dVin=0

  // Small-signal DM & CM gains
  const aDm = gm0 * rd; // V/V magnitude
  const aCm = rd / (1 / gm0 + 2 * rss); // V/V magnitude (with 2% RD mismatch or single-ended)
  const cmrrDb = 20 * Math.log10(aDm / Math.max(1e-6, aCm));

  // Plot large-signal steering curves
  const W = 360;
  const H = 200;
  const pL = 38;
  const pR = 18;
  const pT = 16;
  const pB = 28;
  const maxDv = 1.0;
  const toX = (dv: number) => pL + ((dv + maxDv) / (2 * maxDv)) * (W - pL - pR);
  const toY = (i: number) => H - pB - (i / (iss * 1.1)) * (H - pT - pB);

  const { path1, path2 } = useMemo(() => {
    const p1: string[] = [];
    const p2: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const dv = -maxDv + (i / 80) * (2 * maxDv);
      const { id1, id2 } = calcCurrents(dv);
      p1.push(`${i === 0 ? 'M' : 'L'} ${toX(dv).toFixed(1)} ${toY(id1).toFixed(1)}`);
      p2.push(`${i === 0 ? 'M' : 'L'} ${toX(dv).toFixed(1)} ${toY(id2).toFixed(1)}`);
    }
    return { path1: p1.join(' '), path2: p2.join(' ') };
  }, [iss, knWl]);

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setMode('steer')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            mode === 'steer'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          大信号尾电流转向动画 (Current Steering)
        </button>
        <button
          type="button"
          onClick={() => setMode('half')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            mode === 'half'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-indigo)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          半电路法 (DM 虚地 vs CM 2R_SS) & CMRR
        </button>
      </div>

      {mode === 'steer' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Animated Differential Pair Schematic */}
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="flex justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-1">
              <span>DIFFERENTIAL PAIR · 实时电流分配</span>
              <span>ΔV_in1 = ±{dVin1.toFixed(2)} V (全转向点)</span>
            </div>
            <svg viewBox="0 0 360 215" className="w-full h-auto select-none">
              {/* VDD */}
              <line x1="65" y1="16" x2="295" y2="16" stroke="#3b82f6" strokeWidth="3" />
              <text x="166" y="12" fill="#3b82f6" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>

              {/* Left branch ID1 */}
              <line
                x1="110" y1="16" x2="110" y2="144"
                stroke="#10b981"
                strokeWidth={Math.max(1.2, (curr.id1 / iss) * 5.5)}
                className={curr.id1 > 0.02 ? 'animate-current-flow' : ''}
              />
              {/* Right branch ID2 */}
              <line
                x1="250" y1="16" x2="250" y2="144"
                stroke="#f97316"
                strokeWidth={Math.max(1.2, (curr.id2 / iss) * 5.5)}
                className={curr.id2 > 0.02 ? 'animate-current-flow' : ''}
              />

              {/* Loads RD */}
              <rect x="88" y="28" width="44" height="28" rx="6" fill="var(--bg-surface)" stroke="#3b82f6" strokeWidth="1.8" />
              <text x="110" y="46" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">R_D</text>
              <rect x="228" y="28" width="44" height="28" rx="6" fill="var(--bg-surface)" stroke="#3b82f6" strokeWidth="1.8" />
              <text x="250" y="46" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">R_D</text>

              {/* Vout1 / Vout2 taps */}
              <circle cx="110" cy="68" r="4" fill="#10b981" />
              <text x="48" y="72" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Vout1</text>
              <circle cx="250" cy="68" r="4" fill="#f97316" />
              <text x="262" y="72" fill="#f97316" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Vout2</text>

              {/* M1 & M2 */}
              <rect x="85" y="88" width="50" height="36" rx="7" fill="var(--bg-surface)" stroke="#10b981" strokeWidth="2.2" />
              <text x="110" y="104" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">M1</text>
              <text x="110" y="118" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="JetBrains Mono">{id1Pct.toFixed(0)}%</text>

              <rect x="225" y="88" width="50" height="36" rx="7" fill="var(--bg-surface)" stroke="#f97316" strokeWidth="2.2" />
              <text x="250" y="104" textAnchor="middle" fill="#f97316" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">M2</text>
              <text x="250" y="118" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="JetBrains Mono">{id2Pct.toFixed(0)}%</text>

              {/* Inputs */}
              <line x1="45" y1="106" x2="85" y2="106" stroke="var(--text-secondary)" strokeWidth="2" />
              <text x="10" y="110" fill="var(--text-primary)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Vin1</text>
              <line x1="275" y1="106" x2="315" y2="106" stroke="var(--text-secondary)" strokeWidth="2" />
              <text x="320" y="110" fill="var(--text-primary)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Vin2</text>

              {/* Tail node P */}
              <line x1="110" y1="144" x2="250" y2="144" stroke="var(--accent-indigo)" strokeWidth="2.8" />
              <circle cx="180" cy="144" r="5" fill="var(--accent-indigo)" />
              <text x="190" y="140" fill="var(--accent-indigo)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Node P</text>

              {/* Tail current source ISS */}
              <line x1="180" y1="144" x2="180" y2="205" stroke="var(--accent-indigo)" strokeWidth="3.5" className="animate-current-flow" />
              <circle cx="180" cy="176" r="16" fill="var(--bg-surface)" stroke="var(--accent-indigo)" strokeWidth="2.2" />
              <text x="180" y="180" textAnchor="middle" fill="var(--accent-indigo)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">I_SS</text>
            </svg>

            {/* Current balance bar */}
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-[11px] font-mono-tech">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">I_D1 = {curr.id1.toFixed(2)} mA</span>
                <span className="text-orange-600 dark:text-orange-400 font-bold">I_D2 = {curr.id2.toFixed(2)} mA</span>
              </div>
              <div className="h-3.5 rounded-full overflow-hidden flex bg-[var(--bg-subtle)]">
                <motion.div animate={{ width: `${id1Pct}%` }} className="bg-emerald-500 h-full" />
                <motion.div animate={{ width: `${id2Pct}%` }} className="bg-orange-500 h-full" />
              </div>
            </div>
          </div>

          {/* Transfer Curve + Sliders */}
          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
                <line x1={toX(0)} y1={pT} x2={toX(0)} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1={pL} y1={H - pB} x2={W - pR} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.2" />

                {/* +/- dVin1 dashed markers */}
                {[-dVin1, dVin1].map((v) =>
                  Math.abs(v) <= maxDv ? (
                    <line key={v} x1={toX(v)} y1={pT} x2={toX(v)} y2={H - pB} stroke="var(--accent-indigo)" strokeDasharray="3 3" strokeOpacity="0.6" />
                  ) : null,
                )}

                <path d={path1} fill="none" stroke="#10b981" strokeWidth="2.5" />
                <path d={path2} fill="none" stroke="#f97316" strokeWidth="2.5" />

                <motion.circle cx={toX(dVin)} cy={toY(curr.id1)} animate={{ cx: toX(dVin), cy: toY(curr.id1) }} r="5.5" fill="#10b981" stroke="#fff" strokeWidth="1.8" />
                <motion.circle cx={toX(dVin)} cy={toY(curr.id2)} animate={{ cx: toX(dVin), cy: toY(curr.id2) }} r="5.5" fill="#f97316" stroke="#fff" strokeWidth="1.8" />

                <text x={W - 70} y={H - 8} fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">ΔV_in (V)</text>
                <text x="6" y="24" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">I_D</text>
              </svg>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              <label className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span>差分输入 ΔV_in = V_in1 - V_in2</span>
                  <span className="font-bold text-[var(--accent-copper)]">{dVin >= 0 ? `+${dVin.toFixed(2)}` : dVin.toFixed(2)} V</span>
                </div>
                <input type="range" min={-0.95} max={0.95} step={0.05} value={dVin} onChange={(e) => setDVin(Number(e.target.value))} className="w-full studio-slider" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                    <span>尾电流 I_SS</span>
                    <span className="font-bold text-[var(--accent-primary)]">{iss.toFixed(1)} mA</span>
                  </div>
                  <input type="range" min={0.4} max={2.0} step={0.1} value={iss} onChange={(e) => setIss(Number(e.target.value))} className="w-full studio-slider" />
                </label>
                <label className="block">
                  <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                    <span>μn·Cox·(W/L)</span>
                    <span className="font-bold text-[var(--accent-primary)]">{knWl.toFixed(0)} mA/V²</span>
                  </div>
                  <input type="range" min={2} max={20} step={1} value={knWl} onChange={(e) => setKnWl(Number(e.target.value))} className="w-full studio-slider" />
                </label>
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                当 |ΔV_in| ≥ √(2I_SS / (μnCox·W/L)) = <strong>{dVin1.toFixed(2)} V</strong> 时，一侧管子彻底截止，全部尾电流转向另一侧！（增大 W/L → 增益变大但线性输入范围变窄）
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* DM vs CM Half-Circuit & CMRR Explorer */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setHalfType('dm')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  halfType === 'dm'
                    ? 'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                差模半电路 (DM · 虚地)
              </button>
              <button
                type="button"
                onClick={() => setHalfType('cm')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  halfType === 'cm'
                    ? 'border-amber-500 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                共模半电路 (CM · 2R_SS 负反馈)
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed space-y-2">
              {halfType === 'dm' ? (
                <>
                  <div className="font-bold text-emerald-600 dark:text-emerald-400">
                    Differential Mode: 公共尾节点 P 电位不变 → 交流虚地 (Virtual Ground)!
                  </div>
                  <p className="text-[var(--text-secondary)] m-0">
                    左右两边施加反相小信号 +ΔVin/2 与 -ΔVin/2，电流一增一减总和恒定，尾电流源中无交流电流，因此节点 P 直接接地！半电路退化为最简单的共源放大器：
                  </p>
                  <div className="font-mono-tech font-bold text-sm text-[var(--text-primary)] p-2 rounded bg-[var(--bg-subtle)] text-center">
                    |A_DM| = gm · R_D = {aDm.toFixed(1)} V/V ({(20 * Math.log10(aDm)).toFixed(1)} dB)
                  </div>
                </>
              ) : (
                <>
                  <div className="font-bold text-amber-600 dark:text-amber-400">
                    Common Mode: 尾电流源内阻 R_SS 拆分为两个并联的 2R_SS！
                  </div>
                  <p className="text-[var(--text-secondary)] m-0">
                    两边施加同相输入 ΔV_in,CM，两管电流同向变化，等价于各自接一个 <strong>2R_SS</strong> 的源极负反馈电阻，强烈抑制共模增益：
                  </p>
                  <div className="font-mono-tech font-bold text-sm text-[var(--text-primary)] p-2 rounded bg-[var(--bg-subtle)] text-center">
                    |A_CM| = R_D / (1/gm + 2R_SS) = {aCm.toFixed(4)} V/V
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--text-primary)]">共模抑制比 CMRR = |A_DM / A_CM|</span>
              <span className="font-mono-tech text-lg font-bold text-[var(--accent-indigo)]">
                {cmrrDb.toFixed(1)} dB
              </span>
            </div>
            <label className="block">
              <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                <span>尾电流源输出阻抗 R_SS (越大 CMRR 越高!)</span>
                <span className="font-bold text-[var(--accent-indigo)]">{rss} kΩ</span>
              </div>
              <input type="range" min={5} max={200} step={5} value={rss} onChange={(e) => setRss(Number(e.target.value))} className="w-full studio-slider" />
            </label>
            <label className="block">
              <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                <span>负载电阻 R_D</span>
                <span className="font-bold text-[var(--accent-primary)]">{rd} kΩ</span>
              </div>
              <input type="range" min={1} max={20} step={1} value={rd} onChange={(e) => setRd(Number(e.target.value))} className="w-full studio-slider" />
            </label>
            <div className="text-xs text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
              公式速记：<code className="font-mono-tech">CMRR = 1 + 2·gm·R_SS</code>（理想对称单端输出时）；若存在负载失配 ΔRD 或管子失配 Δgm，会产生共模转差模干扰（CM-to-DM conversion），因此实际常使用 <strong>Cascode 尾电流源</strong> 将 R_SS 提到 MΩ 级！
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
