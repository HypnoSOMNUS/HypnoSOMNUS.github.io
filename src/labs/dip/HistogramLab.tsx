import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// Exact Example 3.5 / HW 3.3 counts (L=8, MN=4096)
const EX35_COUNTS = [790, 1023, 850, 656, 329, 245, 122, 81];

// Exact HW 3.1 4x4 matrix
const HW31_MATRIX = [
  [0, 1, 8, 6],
  [2, 2, 1, 1],
  [1, 15, 14, 12],
  [3, 6, 9, 10],
];

export const HistogramLab: React.FC = () => {
  const [tab, setTab] = useState<'he' | 'point' | 'bitplane'>('he');

  // HE state
  const [counts, setCounts] = useState<number[]>(EX35_COUNTS);

  // Point transform state
  const [xform, setXform] = useState<'gamma' | 'log' | 'negative'>('gamma');
  const [gamma, setGamma] = useState(0.5);

  // Bit-plane state
  const [bitK, setBitK] = useState(3);

  const heData = useMemo(() => {
    const total = Math.max(1, counts.reduce((a, b) => a + b, 0));
    let running = 0;
    const rows = counts.map((nk, k) => {
      running += nk;
      const cdf = running / total;
      const scaled = 7 * cdf;
      const sk = Math.round(scaled);
      return { k, nk, ck: running, cdf, scaled, sk };
    });
    const outBins = new Array(8).fill(0);
    rows.forEach((row) => {
      outBins[row.sk] += row.nk;
    });
    return { total, rows, outBins };
  }, [counts]);

  const evalPoint = (rNorm: number) => {
    if (xform === 'negative') return 1 - rNorm;
    if (xform === 'log') return Math.log(1 + rNorm * 9) / Math.log(10);
    return Math.pow(rNorm, gamma);
  };

  const maxIn = Math.max(...counts, 1);
  const maxOut = Math.max(...heData.outBins, 1);

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] gap-0.5">
        {(
          [
            ['he', '直方图均衡化 HE 交互表 (HW 3.3 / Ex 3.5)'],
            ['point', 'Gamma / Log / 反色灰度曲线 (Lec 5)'],
            ['bitplane', '位平面提取 B_k (HW 3.1 原题)'],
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

      {tab === 'he' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[var(--text-secondary)]">
              切换预设对比不同直方图分布，实时观看 CDF 映射与离散直方图合并过程（总像素 MN = {heData.total}）
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setCounts(EX35_COUNTS)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] cursor-pointer"
              >
                载入教材 Ex 3.5 (暗图)
              </button>
              <button
                type="button"
                onClick={() => setCounts([60, 120, 210, 420, 680, 950, 920, 736])}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
              >
                偏亮图像
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Before Histogram */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
                BEFORE · 原始直方图 n_k (集中在低灰度暗区)
              </div>
              <div className="flex items-end gap-2 h-32 pt-3">
                {counts.map((nk, k) => (
                  <div key={k} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[9.5px] font-mono-tech text-[var(--text-muted)]">{nk}</span>
                    <motion.div
                      animate={{ height: `${Math.max(4, (nk / maxIn) * 100)}%` }}
                      className="w-full rounded-t-md bg-[var(--accent-copper)]/80"
                    />
                    <span className="text-[10px] font-mono-tech font-bold text-[var(--text-primary)]">r{k}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* After Equalized Histogram */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
                AFTER · 均衡化输出 n&apos;_k（观察空槽与合并槽！）
              </div>
              <div className="flex items-end gap-2 h-32 pt-3">
                {heData.outBins.map((val, k) => (
                  <div key={k} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[9.5px] font-mono-tech text-[var(--text-muted)]">{val > 0 ? val : '0'}</span>
                    <motion.div
                      animate={{ height: `${val > 0 ? Math.max(6, (val / maxOut) * 100) : 2}%` }}
                      className={`w-full rounded-t-md ${val > 0 ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-subtle)]'}`}
                    />
                    <span className="text-[10px] font-mono-tech font-bold text-[var(--text-primary)]">s{k}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exact Step Table */}
          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full text-xs font-mono-tech text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-subtle)]/70 border-b border-[var(--border-subtle)]">
                  <th className="px-3 py-2">灰度 r_k</th>
                  <th className="px-3 py-2">像素数 n_k</th>
                  <th className="px-3 py-2">累计 C_k</th>
                  <th className="px-3 py-2">CDF = C_k/MN</th>
                  <th className="px-3 py-2">(L-1)·CDF</th>
                  <th className="px-3 py-2 text-[var(--accent-primary)]">取整映射 s_k</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]/60">
                {heData.rows.map((row) => (
                  <tr key={row.k} className="hover:bg-[var(--bg-subtle)]/35">
                    <td className="px-3 py-1.5 font-bold">{row.k}</td>
                    <td className="px-3 py-1.5">{row.nk}</td>
                    <td className="px-3 py-1.5">{row.ck}</td>
                    <td className="px-3 py-1.5">{row.cdf.toFixed(4)}</td>
                    <td className="px-3 py-1.5">{row.scaled.toFixed(3)}</td>
                    <td className="px-3 py-1.5 font-bold text-[var(--accent-primary)]">→ {row.sk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'point' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5">
              INTENSITY TRANSFORMATION s = T(r)
            </div>
            <svg viewBox="0 0 280 210" className="w-full h-auto select-none">
              <line x1="36" y1="18" x2="36" y2="180" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="36" y1="180" x2="256" y2="180" stroke="var(--border-strong)" strokeWidth="1.5" />
              {/* Identity dashed line */}
              <line x1="36" y1="180" x2="256" y2="18" stroke="var(--text-muted)" strokeDasharray="4 4" strokeOpacity="0.45" />
              {/* Curve */}
              <path
                d={Array.from({ length: 60 }, (_, i) => {
                  const rN = i / 59;
                  const sN = evalPoint(rN);
                  const x = 36 + rN * 220;
                  const y = 180 - sN * 162;
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}
                fill="none" stroke="var(--accent-primary)" strokeWidth="3"
              />
              <text x="198" y="198" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono">Input r</text>
              <text x="6" y="24" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono">Out s</text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ['gamma', '幂律 Gamma'],
                  ['log', '对数 Log'],
                  ['negative', '图像反转'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setXform(m)}
                  className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    xform === m
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {xform === 'gamma' && (
              <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
                <label className="block">
                  <div className="flex justify-between text-xs font-mono-tech mb-1">
                    <span>指数 γ (s = r^γ)</span>
                    <span className="font-bold text-[var(--accent-copper)]">γ = {gamma.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.15} max={4.0} step={0.05} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} className="w-full studio-slider" />
                </label>
                <div className="text-xs text-[var(--text-secondary)]">
                  {gamma < 1
                    ? 'γ < 1：拉伸暗部灰度区间、压缩亮部 → 拯救过暗/欠曝图像！'
                    : gamma > 1
                      ? 'γ > 1：拉伸亮部对比度、压暗发白图像 → 拯救过曝/泛白图像！'
                      : 'γ = 1：恒等变换，图像无变化。'}
                </div>
              </div>
            )}

            {/* Live grayscale patch strip comparison */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)]">输入灰度条 vs 变换后输出灰度条</div>
              <div className="grid grid-cols-12 h-7 rounded-lg overflow-hidden">
                {Array.from({ length: 12 }, (_, i) => {
                  const v = Math.round((i / 11) * 255);
                  return <div key={i} style={{ backgroundColor: `rgb(${v},${v},${v})` }} />;
                })}
              </div>
              <div className="grid grid-cols-12 h-7 rounded-lg overflow-hidden">
                {Array.from({ length: 12 }, (_, i) => {
                  const v = Math.round(evalPoint(i / 11) * 255);
                  return <div key={i} style={{ backgroundColor: `rgb(${v},${v},${v})` }} />;
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'bitplane' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="text-xs font-mono-tech font-bold text-[var(--text-primary)] mb-2 text-center">
              HW 3.1 · 4-bit 原始图像 f(x,y) → 第 B_{bitK} 位平面 (权重 2^{bitK} = {Math.pow(2, bitK)})
            </div>
            <div className="grid grid-cols-4 gap-2 max-w-[280px] mx-auto">
              {HW31_MATRIX.map((rowArr, r) =>
                rowArr.map((val, c) => {
                  const bit = (val >> bitK) & 1;
                  const binStr = val.toString(2).padStart(4, '0');
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`p-2 rounded-xl border text-center font-mono-tech transition-all ${
                        bit
                          ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <div className="text-sm font-bold">{bit}</div>
                      <div className="text-[9.5px] opacity-80">
                        {val} ({binStr})
                      </div>
                    </div>
                  );
                }),
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setBitK(k)}
                  className={`py-2 rounded-xl text-xs font-mono-tech font-bold border cursor-pointer ${
                    bitK === k
                      ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  B_{k} {k === 3 ? '(MSB)' : k === 0 ? '(LSB)' : ''}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--accent-primary)]">提取公式：</strong>
              <code className="font-mono-tech">B_k(x,y) = floor(f / 2^k) mod 2</code>，重构为 <code className="font-mono-tech">f = ∑ 2^k B_k</code>。
              高位平面 (MSB) 携带绝大部分视觉轮廓与结构信息，低位平面 (LSB) 接近随机噪声，常用于<strong>图像压缩丢弃或数字水印隐写</strong>！
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
