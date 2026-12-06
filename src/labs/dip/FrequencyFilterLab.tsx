import React, { useState } from 'react';

type FilterMode = 'lpf' | 'hpf' | 'homo' | 'hw42';

export const FrequencyFilterLab: React.FC = () => {
  const [mode, setMode] = useState<FilterMode>('lpf');
  const [d0, setD0] = useState(35); // cutoff radius 10..80
  const [orderN, setOrderN] = useState(2); // Butterworth order 1..6
  const [gammaL, setGammaL] = useState(0.4);
  const [gammaH, setGammaH] = useState(2.0);

  const evalIdeal = (d: number) => {
    const lp = d <= d0 ? 1 : 0;
    return mode === 'hpf' ? 1 - lp : lp;
  };
  const evalButter = (d: number) => {
    const lp = 1 / (1 + Math.pow(d / Math.max(1, d0), 2 * orderN));
    return mode === 'hpf' ? 1 - lp : lp;
  };
  const evalGauss = (d: number) => {
    const lp = Math.exp(-(d * d) / (2 * d0 * d0));
    return mode === 'hpf' ? 1 - lp : lp;
  };
  const evalHomo = (d: number) =>
    (gammaH - gammaL) * (1 - Math.exp(-(d * d) / (d0 * d0))) + gammaL;

  const evalHw42 = (uNorm: number) => 0.5 * (Math.cos(Math.PI * uNorm) + 1); // v=0 slice of 1/2[cos(2pi u/M)+cos(2pi v/N)]

  const W = 390;
  const H = 205;
  const pL = 42;
  const pR = 16;
  const pT = 18;
  const pB = 30;
  const maxY = mode === 'homo' ? 2.5 : 1.15;
  const minY = mode === 'hw42' ? -0.15 : 0;

  const toX = (d: number) => pL + (d / 100) * (W - pL - pR);
  const toY = (val: number) =>
    H - pB - ((val - minY) / (maxY - minY)) * (H - pT - pB);

  const makePath = (fn: (d: number) => number) =>
    Array.from({ length: 100 }, (_, i) => {
      const d = (i / 99) * 100;
      return `${i === 0 ? 'M' : 'L'} ${toX(d).toFixed(1)} ${toY(fn(d)).toFixed(1)}`;
    }).join(' ');

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] gap-0.5">
        {(
          [
            ['lpf', '低通滤波 (ILPF / BLPF / GLPF)'],
            ['hpf', '高通滤波 (IHPF / BHPF / GHPF)'],
            ['homo', '同态滤波 Homomorphic (Lec 8)'],
            ['hw42', 'HW 4.2 四邻域均值频响'],
          ] as const
        ).map(([m, lbl]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              mode === m
                ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Radial 1D Frequency Transfer Function Plot */}
        <div className="lg:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
          <div className="flex justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5">
            <span>RADIAL TRANSFER FUNCTION H(D)</span>
            <span>{mode === 'hw42' ? 'H(u,0) = 0.5[cos(2πu/M) + 1]' : `截止半径 D₀ = ${d0}`}</span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
            <line x1={pL} y1={pT} x2={pL} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1={pL} y1={toY(0)} x2={W - pR} y2={toY(0)} stroke="var(--border-strong)" strokeWidth="1.5" />

            {/* H = 1 guide */}
            <line x1={pL} y1={toY(1)} x2={W - pR} y2={toY(1)} stroke="var(--border-subtle)" strokeDasharray="3 3" />
            <text x="12" y={toY(1) + 3} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">1.0</text>
            {mode === 'homo' && (
              <>
                <line x1={pL} y1={toY(gammaL)} x2={W - pR} y2={toY(gammaL)} stroke="#10b981" strokeDasharray="3 3" strokeOpacity="0.5" />
                <text x="6" y={toY(gammaL) + 3} fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">γL={gammaL}</text>
                <line x1={pL} y1={toY(gammaH)} x2={W - pR} y2={toY(gammaH)} stroke="#f97316" strokeDasharray="3 3" strokeOpacity="0.5" />
                <text x="6" y={toY(gammaH) + 3} fill="#f97316" fontSize="9" fontFamily="JetBrains Mono">γH={gammaH}</text>
              </>
            )}

            {/* Cutoff D0 vertical guide */}
            {mode !== 'hw42' && (
              <>
                <line x1={toX(d0)} y1={pT} x2={toX(d0)} y2={H - pB} stroke="var(--accent-copper)" strokeDasharray="4 4" strokeOpacity="0.7" />
                <text x={toX(d0) + 4} y={pT + 12} fill="var(--accent-copper)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">D₀={d0}</text>
              </>
            )}

            {(mode === 'lpf' || mode === 'hpf') && (
              <>
                <path d={makePath(evalIdeal)} fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeDasharray="5 3" />
                <path d={makePath(evalButter)} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                <path d={makePath(evalGauss)} fill="none" stroke="#10b981" strokeWidth="2.8" />
              </>
            )}
            {mode === 'homo' && <path d={makePath(evalHomo)} fill="none" stroke="var(--accent-primary)" strokeWidth="3" />}
            {mode === 'hw42' && <path d={makePath((d) => evalHw42(d / 100))} fill="none" stroke="var(--accent-copper)" strokeWidth="3" />}

            <text x={W - 95} y={H - 8} fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
              {mode === 'hw42' ? 'u / (M/2)' : 'Freq Radius D(u,v)'}
            </text>
          </svg>

          {(mode === 'lpf' || mode === 'hpf') && (
            <div className="flex flex-wrap gap-3 text-[11px] font-mono-tech mt-1">
              <span className="text-rose-500 font-semibold">-- Ideal (剧烈振铃 Ringing!)</span>
              <span className="text-blue-500 font-semibold">— Butterworth (n={orderN} 阶可控)</span>
              <span className="text-emerald-500 font-semibold">— Gaussian (零振铃!)</span>
            </div>
          )}
        </div>

        {/* Controls + Ringing Physics Explanation */}
        <div className="lg:col-span-5 space-y-3">
          {mode !== 'hw42' && (
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              <label className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span>截止频率半径 D₀</span>
                  <span className="font-bold text-[var(--accent-primary)]">{d0}</span>
                </div>
                <input type="range" min={10} max={80} step={2} value={d0} onChange={(e) => setD0(Number(e.target.value))} className="w-full studio-slider" />
              </label>

              {(mode === 'lpf' || mode === 'hpf') && (
                <label className="block">
                  <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                    <span>巴特沃斯阶数 n (越大越逼近 Ideal!)</span>
                    <span className="font-bold text-blue-500">n = {orderN}</span>
                  </div>
                  <input type="range" min={1} max={8} step={1} value={orderN} onChange={(e) => setOrderN(Number(e.target.value))} className="w-full studio-slider" />
                </label>
              )}

              {mode === 'homo' && (
                <>
                  <label className="block">
                    <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                      <span>低频压缩系数 γ_L (&lt;1 抑照明)</span>
                      <span className="font-bold text-emerald-500">{gammaL.toFixed(2)}</span>
                    </div>
                    <input type="range" min={0.1} max={0.95} step={0.05} value={gammaL} onChange={(e) => setGammaL(Number(e.target.value))} className="w-full studio-slider" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                      <span>高频增强系数 γ_H (&gt;1 提反射细节)</span>
                      <span className="font-bold text-orange-500">{gammaH.toFixed(2)}</span>
                    </div>
                    <input type="range" min={1.1} max={2.4} step={0.1} value={gammaH} onChange={(e) => setGammaH(Number(e.target.value))} className="w-full studio-slider" />
                  </label>
                </>
              )}
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed space-y-1.5">
            {mode === 'homo' ? (
              <>
                <div className="font-bold text-[var(--accent-primary)]">同态滤波五步流水线（分离乘性照明与反射）</div>
                <div className="font-mono-tech text-[11px] text-[var(--text-primary)]">
                  f = i·r → ln(f) = ln(i)+ln(r) → DFT → ×H(u,v) → IDFT → exp()
                </div>
                <p className="m-0">
                  照明分量 i(x,y) 慢变居于低频（用 γ_L&lt;1 压缩动态范围），反射细节 r(x,y) 居于高频（用 γ_H&gt;1 增强对比度）！
                </p>
              </>
            ) : mode === 'hw42' ? (
              <>
                <div className="font-bold text-[var(--accent-copper)]">HW 4.2 结论：四邻域均值核是低通滤波器</div>
                <p className="m-0">
                  在直流处 H(0,0)=1，低频附近 H ≈ 1 - π²(u²/M² + v²/N²)，随频率升高平滑衰减，证实空域局部平均等价于频域低通平滑（注意对角高频角点处为 -1）。
                </p>
              </>
            ) : (
              <>
                <div className="font-bold text-[var(--accent-copper)]">高频考点：为什么 Ideal 滤波有振铃而 Gaussian 没有？</div>
                <p className="m-0">
                  频域理想圆盘的傅里叶反变换是带正负振荡旁瓣的 <strong>sinc / J₁(r)/r 函数</strong>，与图像卷积会产生水波纹状<strong>振铃效应 (Ringing)</strong>；而高斯函数的傅里叶反变换仍是单调非负的高斯函数，故<strong>绝对不会产生振铃</strong>！Butterworth n 越大越陡峭，振铃也越明显。
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
