import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Exact HW 2.3 matrix
const HW23_GRID = [
  [3, 1, 2, 1],
  [2, 2, 0, 2],
  [1, 2, 1, 1],
  [1, 0, 1, 2],
];

// Coordinates [row, col] 0-indexed: p=(3,0), q=(0,3)
const HW23_PATHS: Record<string, Record<'4' | '8' | 'm', { len: string; cells: [number, number][]; note: string }>> = {
  '01': {
    '4': {
      len: '∞ (无通路)',
      cells: [[3, 0], [3, 1], [3, 2], [2, 2], [2, 3]],
      note: 'V={0,1} 时，(1,3)=2 与 (0,2)=2 把通向右上角 q=(1,4) 的 4-邻域通道彻底封死，故不存在 4-通路！',
    },
    '8': {
      len: '4',
      cells: [[3, 0], [3, 1], [2, 2], [1, 2], [0, 3]],
      note: '允许对角线跳跃：(4,1)→(4,2)→(3,3)→(2,3)→(1,4)，共 4 条边！',
    },
    m: {
      len: '5',
      cells: [[3, 0], [3, 1], [3, 2], [2, 2], [1, 2], [0, 3]],
      note: 'm-邻接禁止 (4,2)→(3,3) 对角直跳（因公共 4-邻域 (4,3)=1∈V），必须绕行 (4,3)，最后一步 (2,3)→(1,4) 公共 4-邻域均为 2∉V 允许斜跳，总长 5！',
    },
  },
  '12': {
    '4': {
      len: '6',
      cells: [[3, 0], [2, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3]],
      note: 'V={1,2} 时最短 4-通路沿左边缘上行再右折，共 6 步。',
    },
    '8': {
      len: '4',
      cells: [[3, 0], [2, 0], [1, 1], [0, 2], [0, 3]],
      note: '8-通路可斜穿 (3,1)→(2,2)→(1,3)→(1,4)，仅需 4 步。',
    },
    m: {
      len: '6',
      cells: [[3, 0], [2, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3]],
      note: '对角 (3,1)→(2,2) 的公共 4-邻域 (3,2)=2∈V，(2,2)→(1,3) 的公共 4-邻域 (2,1)=2∈V，斜跳均不合法！故最短 m-通路退化为 4-通路，长度 6。',
    },
  },
};

export const ColorAndSamplingLab: React.FC = () => {
  const [tab, setTab] = useState<'color' | 'quant' | 'adj'>('color');

  // RGB state
  const [r, setR] = useState(217);
  const [g, setG] = useState(107);
  const [b, setB] = useState(39);

  // Quantization state
  const [bits, setBits] = useState(3);

  // Adjacency HW 2.3 state
  const [vSet, setVSet] = useState<'01' | '12'>('01');
  const [adjMode, setAdjMode] = useState<'4' | '8' | 'm'>('m');

  // Exact Gonzalez RGB -> HSI & CMY conversion
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const I = (rn + gn + bn) / 3;
  const minRgb = Math.min(rn, gn, bn);
  const S = rn + gn + bn === 0 ? 0 : 1 - (3 * minRgb) / (rn + gn + bn);
  const num = 0.5 * ((rn - gn) + (rn - bn));
  const den = Math.sqrt((rn - gn) * (rn - gn) + (rn - bn) * (gn - bn));
  const thetaRad = den < 1e-6 ? 0 : Math.acos(Math.max(-1, Math.min(1, num / den)));
  const thetaDeg = (thetaRad * 180) / Math.PI;
  const H = bn <= gn ? thetaDeg : 360 - thetaDeg;

  const C = 1 - rn;
  const M = 1 - gn;
  const Y = 1 - bn;

  const levels = Math.pow(2, bits);
  const activePath = HW23_PATHS[vSet][adjMode];

  const isInPath = (row: number, col: number) =>
    activePath.cells.findIndex(([rr, cc]) => rr === row && cc === col);

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] gap-0.5">
        {(
          [
            ['color', 'RGB ↔ HSI ↔ CMY 色彩空间 (Lec 3)'],
            ['quant', '量化位深与伪轮廓 / 马赫带 (Lec 2 & 4)'],
            ['adj', '4 / 8 / m-邻接最短路径 (HW 2.3 原题)'],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              tab === k
                ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'color' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Animated HSI Color Wheel & Swatch */}
          <div className="lg:col-span-5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 flex flex-col items-center gap-3">
            <svg viewBox="0 0 220 200" className="w-52 h-auto select-none">
              <defs>
                <linearGradient id="hueHint" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              {/* HSI Circle */}
              <circle cx="110" cy="100" r="76" fill="var(--bg-subtle)" stroke="url(#hueHint)" strokeWidth="5" />
              <circle cx="110" cy="100" r="38" fill="none" stroke="var(--border-subtle)" strokeDasharray="3 3" />

              {/* Primary vertices R(0°), G(120°), B(240°) */}
              <text x="192" y="104" fill="#ef4444" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">R (0°)</text>
              <text x="42" y="28" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">G (120°)</text>
              <text x="40" y="182" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">B (240°)</text>

              {/* Hue + Saturation vector */}
              {(() => {
                const rad = (-H * Math.PI) / 180;
                const vx = 110 + Math.cos(rad) * S * 72;
                const vy = 100 + Math.sin(rad) * S * 72;
                return (
                  <g>
                    <line x1="110" y1="100" x2={vx} y2={vy} stroke="var(--text-primary)" strokeWidth="2.5" />
                    <motion.circle
                      cx={vx}
                      cy={vy}
                      animate={{ cx: vx, cy: vy }}
                      r="9"
                      fill={`rgb(${r},${g},${b})`}
                      stroke="#fff"
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })()}
              <circle cx="110" cy="100" r="3.5" fill="var(--text-muted)" />
            </svg>

            <div className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div
                className="w-12 h-12 rounded-xl border border-black/15 shrink-0 shadow-inner"
                style={{ backgroundColor: `rgb(${r},${g},${b})` }}
              />
              <div className="text-xs font-mono-tech space-y-0.5">
                <div className="font-bold text-[var(--text-primary)]">RGB({r}, {g}, {b})</div>
                <div className="text-[var(--text-muted)]">
                  CMY({C.toFixed(2)}, {M.toFixed(2)}, {Y.toFixed(2)})
                </div>
              </div>
            </div>
          </div>

          {/* Sliders & Live HSI Formula Values */}
          <div className="lg:col-span-7 space-y-3">
            <div className="grid grid-cols-3 gap-2 font-mono-tech text-center">
              <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">色相 Hue (H)</div>
                <div className="text-lg font-bold text-[var(--accent-copper)]">{H.toFixed(1)}°</div>
                <div className="text-[10px] text-[var(--text-muted)]">{b <= g ? 'B≤G ⇒ H=θ' : 'B>G ⇒ 360°-θ'}</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">饱和度 Sat (S)</div>
                <div className="text-lg font-bold text-[var(--accent-primary)]">{(S * 100).toFixed(1)}%</div>
                <div className="text-[10px] text-[var(--text-muted)]">1 - 3·min/(R+G+B)</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">亮度 Int (I)</div>
                <div className="text-lg font-bold text-[var(--accent-indigo)]">{(I * 100).toFixed(1)}%</div>
                <div className="text-[10px] text-[var(--text-muted)]">(R+G+B) / 3</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              {[
                { label: 'Red (R)', v: r, set: setR, color: 'text-rose-500' },
                { label: 'Green (G)', v: g, set: setG, color: 'text-emerald-500' },
                { label: 'Blue (B)', v: b, set: setB, color: 'text-blue-500' },
              ].map((ch) => (
                <label key={ch.label} className="block">
                  <div className="flex justify-between text-xs font-mono-tech mb-1">
                    <span className={`font-bold ${ch.color}`}>{ch.label}</span>
                    <span>{ch.v} ({(ch.v / 255).toFixed(2)})</span>
                  </div>
                  <input type="range" min={0} max={255} step={1} value={ch.v} onChange={(e) => ch.set(Number(e.target.value))} className="w-full studio-slider" />
                </label>
              ))}
              <div className="text-[11px] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
                HSI 核心优势：将<strong>亮度分量 I 与彩色信息 (H, S) 完全解耦</strong>，因此灰度直方图均衡/锐化算法可直接只对 I 通道操作而不偏色！
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'quant' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                拖动位深 k 体验量化级数 L = 2^k 减少带来的「伪轮廓效应 (False Contouring)」
              </div>
              <span className="font-mono-tech text-xs font-bold text-[var(--accent-copper)]">
                k = {bits} bits → L = {levels} 灰度级
              </span>
            </div>

            {/* Quantized smooth ramp */}
            <div className="grid grid-cols-32 h-16 rounded-xl overflow-hidden border border-[var(--border-strong)]">
              {Array.from({ length: 32 }, (_, i) => {
                const raw = i / 31;
                const q = Math.round(raw * (levels - 1)) / Math.max(1, levels - 1);
                const v = Math.round(q * 255);
                return <div key={i} style={{ backgroundColor: `rgb(${v},${v},${v})` }} />;
              })}
            </div>

            <label className="block">
              <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                <span>每像素量化位数 k (Bit Depth)</span>
                <span className="font-bold text-[var(--accent-primary)]">{bits} bit ({levels} levels)</span>
              </div>
              <input type="range" min={1} max={8} step={1} value={bits} onChange={(e) => setBits(Number(e.target.value))} className="w-full studio-slider" />
            </label>

            {/* Simultaneous Contrast Psycho-visual demo */}
            <div className="pt-3 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-semibold text-[var(--text-primary)] mb-2">
                同时对比度错觉 (Simultaneous Contrast · Lec 2)：中间三个小方块的灰度值<strong>完全相同 (RGB 128)</strong>，但背景越暗显得越亮！
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[38, 128, 222].map((bg) => (
                  <div
                    key={bg}
                    className="h-20 rounded-xl flex items-center justify-center border border-[var(--border-subtle)]"
                    style={{ backgroundColor: `rgb(${bg},${bg},${bg})` }}
                  >
                    <div className="w-8 h-8 rounded-sm" style={{ backgroundColor: 'rgb(128,128,128)' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'adj' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="flex justify-between text-xs font-mono-tech mb-2.5">
              <span className="font-bold text-[var(--text-primary)]">HW 2.3 矩阵 · p=(4,1) → q=(1,4)</span>
              <span className="text-[var(--accent-copper)] font-bold">最短路长 = {activePath.len}</span>
            </div>

            <div className="grid grid-cols-4 gap-2 max-w-[270px] mx-auto">
              {HW23_GRID.map((rowArr, rIdx) =>
                rowArr.map((val, cIdx) => {
                  const inV = vSet === '01' ? val === 0 || val === 1 : val === 1 || val === 2;
                  const stepIdx = isInPath(rIdx, cIdx);
                  const isP = rIdx === 3 && cIdx === 0;
                  const isQ = rIdx === 0 && cIdx === 3;
                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      animate={{ scale: stepIdx >= 0 ? 1.04 : 1 }}
                      className={`relative h-14 rounded-xl border flex flex-col items-center justify-center font-mono-tech transition-colors ${
                        stepIdx >= 0
                          ? adjMode === '4' && vSet === '01'
                            ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                            : 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--accent-primary)]'
                          : inV
                            ? 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-primary)]'
                            : 'bg-[var(--bg-subtle)]/50 border-[var(--border-subtle)] text-[var(--text-muted)] opacity-55'
                      }`}
                    >
                      <span className="text-base font-bold">{val}</span>
                      <span className="text-[9px] opacity-75">
                        {isP ? 'p(起)' : isQ ? 'q(终)' : `(${rIdx + 1},${cIdx + 1})`}
                      </span>
                      {stepIdx >= 0 && (
                        <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[var(--accent-copper)] text-white text-[9.5px] font-bold flex items-center justify-center">
                          {stepIdx}
                        </span>
                      )}
                    </motion.div>
                  );
                }),
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex gap-2">
              {(['01', '12'] as const).map((vs) => (
                <button
                  key={vs}
                  type="button"
                  onClick={() => setVSet(vs)}
                  className={`flex-1 py-2 rounded-xl text-xs font-mono-tech font-bold border cursor-pointer ${
                    vSet === vs
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  集合 V = {'{'}{vs === '01' ? '0, 1' : '1, 2'}{'}'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ['4', '4-邻接通路'],
                  ['8', '8-邻接通路'],
                  ['m', 'm-邻接通路'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAdjMode(m)}
                  className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    adjMode === m
                      ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--accent-primary)]">m-邻接防歧义黄金规则：</strong>
              两个像素对角相邻时，<strong>只有当它们的两个公共 4-邻域像素都不在集合 V 中</strong>，才允许走对角线！
              <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] text-[var(--text-primary)]">
                {activePath.note}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
