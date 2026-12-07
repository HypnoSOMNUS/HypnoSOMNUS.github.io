import React, { useState } from 'react';

export const RestorationLab: React.FC = () => {
  const [tab, setTab] = useState<'contra' | 'wiener' | 'notch'>('contra');

  // Contraharmonic mean Q lab
  const [noiseKind, setNoiseKind] = useState<'pepper' | 'salt'>('pepper');
  const [qVal, setQVal] = useState(1.5);

  // Wiener vs Inverse filter lab
  const [wienerK, setWienerK] = useState(0.04);

  // Neighborhood of 9 pixels around true gray=120 with 2 corrupted impulse pixels
  const pixels =
    noiseKind === 'pepper'
      ? [118, 122, 120, 0, 121, 119, 120, 0, 122]
      : [118, 122, 120, 255, 121, 119, 120, 255, 122];

  const calcContraharmonic = (arr: number[], q: number) => {
    // Avoid 0^negative division by zero (clamp 0 to 0.5 for visualization if q < 0)
    const safe = arr.map((v) => (v === 0 && q <= 0 ? 0.01 : v));
    let num = 0;
    let den = 0;
    for (const v of safe) {
      num += Math.pow(v, q + 1);
      den += Math.pow(v, q);
    }
    return Math.max(0, Math.min(255, num / Math.max(1e-9, den)));
  };

  const outVal = calcContraharmonic(pixels, qVal);
  const arithMean = pixels.reduce((a, b) => a + b, 0) / pixels.length;
  const medianVal = [...pixels].sort((a, b) => a - b)[4];
  const isWrongSign =
    (noiseKind === 'pepper' && qVal < -0.1) || (noiseKind === 'salt' && qVal > 0.1);

  // Wiener plot: simulate motion blur H(f) = sinc(f * 3) = sin(3pi f)/(3pi f)
  const W = 380;
  const H = 195;
  const pL = 38;
  const pR = 16;
  const pT = 16;
  const pB = 28;
  const toX = (u: number) => pL + u * (W - pL - pR);
  const toY = (val: number) => H - pB - (Math.min(5, Math.max(0, val)) / 5) * (H - pT - pB);

  const hFunc = (u: number) => {
    if (u < 0.005) return 1;
    const x = Math.PI * 2.5 * u;
    return Math.abs(Math.sin(x) / x);
  };

  const makeCurve = (fn: (u: number) => number) =>
    Array.from({ length: 120 }, (_, i) => {
      const u = i / 119;
      return `${i === 0 ? 'M' : 'L'} ${toX(u).toFixed(1)} ${toY(fn(u)).toFixed(1)}`;
    }).join(' ');

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] gap-0.5">
        {(
          [
            ['contra', '逆谐波均值滤波器 Q 符号法则 (Lec 9)'],
            ['wiener', '直接逆滤波 vs 维纳滤波 (Wiener)'],
            ['notch', 'HW 5.1 周期条纹与共轭陷波器 (Notch)'],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              tab === k
                ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'contra' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-tech text-[var(--text-muted)]">3×3 含噪窗口 (真实灰度 = 120)</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => { setNoiseKind('pepper'); setQVal(1.5); }}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${noiseKind === 'pepper' ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]' : 'border-[var(--border-subtle)] text-[var(--text-muted)]'}`}
                >
                  胡椒噪声 (0 · 黑点)
                </button>
                <button
                  type="button"
                  onClick={() => { setNoiseKind('salt'); setQVal(-1.5); }}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${noiseKind === 'salt' ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]' : 'border-[var(--border-subtle)] text-[var(--text-muted)]'}`}
                >
                  盐粒噪声 (255 · 白点)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 max-w-[220px] mx-auto">
              {pixels.map((p, i) => (
                <div
                  key={i}
                  className={`h-12 rounded-xl border flex items-center justify-center font-mono-tech text-xs font-bold ${
                    p === 0
                      ? 'bg-slate-900 text-rose-400 border-rose-500'
                      : p === 255
                        ? 'bg-white text-amber-600 border-amber-500'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {p}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono-tech text-xs">
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <div className="text-[10px] text-[var(--text-muted)]">算术均值 (Q=0)</div>
                <div className="font-bold">{arithMean.toFixed(1)}</div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-emerald-500/40">
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400">中值滤波</div>
                <div className="font-bold">{medianVal}</div>
              </div>
              <div className={`p-2 rounded-lg border ${isWrongSign ? 'bg-rose-500/15 border-rose-500' : 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]'}`}>
                <div className="text-[10px]">逆谐波 (Q={qVal.toFixed(1)})</div>
                <div className="font-bold text-sm">{outVal.toFixed(1)}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
              <label className="block">
                <div className="flex justify-between text-xs font-mono-tech mb-1">
                  <span>阶数 Q（试试把 Q 调到错误符号！）</span>
                  <span className="font-bold text-[var(--accent-primary)]">Q = {qVal.toFixed(1)}</span>
                </div>
                <input type="range" min={-3} max={3} step={0.5} value={qVal} onChange={(e) => setQVal(Number(e.target.value))} className="w-full studio-slider" />
              </label>
              <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono-tech">
                {[
                  { q: 1.5, lbl: 'Q=+1.5 (去椒)' },
                  { q: 0, lbl: 'Q=0 (算术均值)' },
                  { q: -1, lbl: 'Q=-1 (谐波 · 去盐)' },
                  { q: -1.5, lbl: 'Q=-1.5 (去盐)' },
                ].map((b) => (
                  <button
                    key={b.q}
                    type="button"
                    onClick={() => setQVal(b.q)}
                    className="px-2 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] cursor-pointer hover:border-[var(--accent-primary)]"
                  >
                    {b.lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${isWrongSign ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300' : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
              {isWrongSign ? (
                <span>
                  <strong>灾难性警告！选错 Q 符号了！</strong> 当前是 {noiseKind === 'pepper' ? '胡椒 (0)' : '盐粒 (255)'} 噪声，结果输出严重偏离真实值 120 → 变成了 <strong>{outVal.toFixed(1)}</strong>（把脉冲噪声放大扩散到了整个窗口）！
                </span>
              ) : (
                <span>
                  <strong>记忆口诀：正去椒 (Pepper=0，Q&gt;0)，负去盐 (Salt=255，Q&lt;0)！</strong> 若同时存在椒盐噪声，逆谐波无法兼顾，必须改用<strong>中值滤波</strong>或 Alpha-Trimmed 均值。
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'wiener' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="flex justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5">
              <span>DEBLURRING GAIN: 1/H(u) vs WIENER FILTER</span>
              <span>K = S_η / S_f = {wienerK.toFixed(3)}</span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
              <line x1={pL} y1={pT} x2={pL} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1={pL} y1={H - pB} x2={W - pR} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.5" />

              {/* H(u) degradation curve */}
              <path d={makeCurve((u) => hFunc(u))} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
              {/* Direct inverse 1/H(u) explodes near zero */}
              <path d={makeCurve((u) => 1 / Math.max(0.02, hFunc(u)))} fill="none" stroke="#f43f5e" strokeWidth="2" />
              {/* Wiener filter H / (H^2 + K) */}
              <path d={makeCurve((u) => { const h = hFunc(u); return h / (h * h + wienerK); })} fill="none" stroke="#10b981" strokeWidth="2.8" />

              <text x="54" y="30" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">— 直接逆滤波 1/H (零点处噪声爆炸!)</text>
              <text x="54" y="45" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">— 维纳滤波 H/(|H|²+K) (零点平滑归零!)</text>
              <text x="54" y="60" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">-- 退化函数 |H(u)| (运动模糊 sinc)</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
              <label className="block">
                <div className="flex justify-between text-xs font-mono-tech mb-1">
                  <span>维纳噪信比常数 K = S_η/S_f</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{wienerK.toFixed(3)}</span>
                </div>
                <input type="range" min={0.002} max={0.3} step={0.004} value={wienerK} onChange={(e) => setWienerK(Number(e.target.value))} className="w-full studio-slider" />
              </label>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--accent-primary)]">为什么直接逆滤波会失效？</strong>
              <p className="mt-1 mb-0">
                <code className="font-mono-tech">F̂ = F + N/H</code>。当 <code className="font-mono-tech">H(u,v)</code> 出现零点或极小值时，噪声项 <code className="font-mono-tech">N(u,v)/H(u,v)</code> 被无限放大彻底淹没图像！维纳滤波在无噪 (K=0) 时退化为逆滤波，在 H → 0 处自动平滑衰减至 0，同时兼顾去模糊与抗噪（最小均方误差 MMSE 最优）！
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'notch' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col items-center">
            <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
              HW 5.1 · 2D 中心化频谱与共轭陷波带阻 (Notch Reject)
            </div>
            <svg viewBox="0 0 220 200" className="w-52 h-auto">
              <rect x="20" y="10" width="180" height="180" rx="10" fill="#0f172a" stroke="var(--border-strong)" />
              {/* Axes */}
              <line x1="110" y1="10" x2="110" y2="190" stroke="#334155" strokeDasharray="3 3" />
              <line x1="20" y1="100" x2="200" y2="100" stroke="#334155" strokeDasharray="3 3" />
              {/* DC Peak */}
              <circle cx="110" cy="100" r="10" fill="#38bdf8" fillOpacity="0.65" />
              <text x="118" y="96" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">DC(0,0)</text>

              {/* Conjugate impulse pair from diagonal sine wave */}
              <circle cx="155" cy="55" r="14" fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="4 2">
                <animate attributeName="r" values="13;16;13" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="155" cy="55" r="4.5" fill="#fbbf24" />
              <text x="140" y="34" fill="#fbbf24" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">(+u₀,+v₀)</text>

              <circle cx="65" cy="145" r="14" fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="4 2">
                <animate attributeName="r" values="13;16;13" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="65" cy="145" r="4.5" fill="#fbbf24" />
              <text x="35" y="170" fill="#fbbf24" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">(-u₀,-v₀)</text>
            </svg>
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs space-y-2 leading-relaxed text-[var(--text-secondary)]">
            <div className="font-bold text-sm text-[var(--accent-copper)]">HW 5.1 &amp; 5.2 经典周期噪声陷波法</div>
            <p className="m-0">
              对角周期条纹噪声 <code className="font-mono-tech">n(x,y) = A·sin(π(x+y)/L + φ)</code> 的周期为 <code className="font-mono-tech">2L</code>，它在 2D DFT 频谱中表现为一对关于原点对称的<strong>共轭冲激峰</strong>：<code className="font-mono-tech">(+M/2L, +N/2L)</code> 与 <code className="font-mono-tech">(-M/2L, -N/2L)</code>。
            </p>
            <p className="m-0">
              只需使用<strong>高斯/巴特沃斯陷波带阻滤波器 (Notch Reject Filter)</strong> 精准挖掉这两个对称亮点，即可近乎无损地去除全图条纹！因为斜条纹在 x 和 y 方向同时变化，<strong>必须用 2D DFT（不可仅靠单次 1D DFT）</strong>。
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
