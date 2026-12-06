import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

type KernelKey = 'hw35' | 'median' | 'laplacian4' | 'sobelX';

const HW35_INPUT = [
  [0, 0, 0, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0],
];

const SALT_PEPPER_INPUT = [
  [40, 42, 41, 40, 43],
  [41, 255, 42, 41, 40],
  [40, 41, 0, 42, 41],
  [42, 40, 41, 255, 42],
  [41, 42, 40, 41, 40],
];

const KERNELS: Record<
  KernelKey,
  {
    name: string;
    isMedian?: boolean;
    w: number[][];
    input: number[][];
    desc: string;
  }
> = {
  hw35: {
    name: 'HW 3.5 高斯加权平滑 (中心对称)',
    w: [
      [1, 2, 1],
      [2, 4, 2],
      [1, 2, 1],
    ],
    input: HW35_INPUT,
    desc: '因为核满足中心对称 w(x,y) = w(-x,-y)，旋转 180° 后完全不变，因此相关 (Correlation) 与卷积 (Convolution) 结果完全一致！',
  },
  median: {
    name: '3×3 中值滤波 (椒盐噪声杀手)',
    isMedian: true,
    w: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
    input: SALT_PEPPER_INPUT,
    desc: '将 3×3 窗口内 9 个像素排序取第 5 个中位数：孤立的 0(椒) 和 255(盐) 脉冲被完美剔除，且不会像均值滤波那样把边缘抹糊！',
  },
  laplacian4: {
    name: '拉普拉斯 4-邻域锐化核 (二阶导)',
    w: [
      [0, 1, 0],
      [1, -4, 1],
      [0, 1, 0],
    ],
    input: HW35_INPUT,
    desc: '各向同性 (90° 旋转不变) 二阶微分算子，核权和为 0（平坦区输出 0），在边缘处产生正负双峰响应！',
  },
  sobelX: {
    name: 'Sobel 水平梯度核 (非对称 · 演示卷积旋转)',
    w: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
    input: HW35_INPUT,
    desc: 'Sobel 核非中心对称：切换「卷积 (旋转180°)」与「相关 (不旋转)」可亲眼看到输出符号翻转！',
  },
};

export const SpatialFilterLab: React.FC = () => {
  const [kernelKey, setKernelKey] = useState<KernelKey>('hw35');
  const [opMode, setOpMode] = useState<'conv' | 'corr'>('conv');
  const [activeIdx, setActiveIdx] = useState(7); // row 1, col 2 = (2,3) in 1-based HW 3.5!
  const [playing, setPlaying] = useState(false);

  const cfg = KERNELS[kernelKey];
  const rAct = Math.floor(activeIdx / 5);
  const cAct = activeIdx % 5;

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= 24) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 520);
    return () => window.clearInterval(t);
  }, [playing]);

  // Effective 3x3 kernel (rotated 180 deg if conv)
  const effKernel = useMemo(() => {
    if (opMode === 'corr' || cfg.isMedian) return cfg.w;
    return [
      [cfg.w[2][2], cfg.w[2][1], cfg.w[2][0]],
      [cfg.w[1][2], cfg.w[1][1], cfg.w[1][0]],
      [cfg.w[0][2], cfg.w[0][1], cfg.w[0][0]],
    ];
  }, [cfg, opMode]);

  const getPixel = (r: number, c: number) => {
    if (r < 0 || r >= 5 || c < 0 || c >= 5) return 0; // zero padding
    return cfg.input[r][c];
  };

  const outputGrid = useMemo(() => {
    return Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => {
        const vals: number[] = [];
        let sum = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const p = getPixel(r + dr, c + dc);
            vals.push(p);
            sum += p * effKernel[dr + 1][dc + 1];
          }
        }
        if (cfg.isMedian) {
          vals.sort((a, b) => a - b);
          return vals[4];
        }
        return sum;
      }),
    );
  }, [cfg, effKernel]);

  // Active cell arithmetic breakdown
  const activeBreakdown = useMemo(() => {
    const terms: string[] = [];
    const vals: number[] = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const p = getPixel(rAct + dr, cAct + dc);
        const w = effKernel[dr + 1][dc + 1];
        vals.push(p);
        if (p !== 0 && w !== 0) terms.push(`${p}×(${w})`);
      }
    }
    if (cfg.isMedian) {
      const sorted = [...vals].sort((a, b) => a - b);
      return `排序窗口: [${sorted.join(', ')}] → 中位数 = ${sorted[4]}`;
    }
    return terms.length > 0
      ? `非零乘加项: ${terms.join(' + ')} = ${outputGrid[rAct][cAct]}`
      : `窗口内乘积全为 0 → 输出 = 0`;
  }, [rAct, cAct, cfg, effKernel, outputGrid]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(KERNELS) as KernelKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setKernelKey(k);
                setActiveIdx(k === 'median' ? 6 : 7);
                setPlaying(false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
                kernelKey === k
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {KERNELS[k].name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {!cfg.isMedian && (
            <div className="inline-flex p-0.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px]">
              <button
                type="button"
                onClick={() => setOpMode('conv')}
                className={`px-2 py-1 rounded-md cursor-pointer ${opMode === 'conv' ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] font-bold' : 'text-[var(--text-muted)]'}`}
              >
                卷积 Conv (180°)
              </button>
              <button
                type="button"
                onClick={() => setOpMode('corr')}
                className={`px-2 py-1 rounded-md cursor-pointer ${opMode === 'corr' ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] font-bold' : 'text-[var(--text-muted)]'}`}
              >
                相关 Corr
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              if (activeIdx >= 24) setActiveIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? '暂停' : '滑窗扫描'}
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setActiveIdx(7); }}
            className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Input Grid + Kernel + Output Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Input 5x5 */}
        <div className="md:col-span-5 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2 text-center">
            INPUT f(x,y)（点击任意格子移动窗口，补零边界）
          </div>
          <div className="grid grid-cols-5 gap-1.5 max-w-[240px] mx-auto">
            {cfg.input.map((row, r) =>
              row.map((val, c) => {
                const inWin = Math.abs(r - rAct) <= 1 && Math.abs(c - cAct) <= 1;
                const isCenter = r === rAct && c === cAct;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => { setPlaying(false); setActiveIdx(r * 5 + c); }}
                    className={`h-10 rounded-lg border font-mono-tech text-xs font-bold cursor-pointer transition-all ${
                      isCenter
                        ? 'border-[var(--accent-copper)] bg-[var(--accent-copper)] text-white scale-105'
                        : inWin
                          ? 'border-[var(--accent-copper)]/60 bg-[var(--accent-copper-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {val}
                  </button>
                );
              }),
            )}
          </div>
        </div>

        {/* 3x3 Kernel */}
        <div className="md:col-span-2 flex flex-col items-center gap-1.5">
          <div className="text-[10.5px] font-mono-tech text-[var(--text-muted)] text-center">
            {cfg.isMedian ? '3×3 Median' : opMode === 'conv' ? '旋转核 w̃' : '原核 w'}
          </div>
          <div className="grid grid-cols-3 gap-1 p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)]">
            {effKernel.flat().map((kv, i) => (
              <div key={i} className="w-7 h-7 rounded bg-[var(--bg-surface)] flex items-center justify-center font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
                {cfg.isMedian ? 'M' : kv}
              </div>
            ))}
          </div>
        </div>

        {/* Output 5x5 */}
        <div className="md:col-span-5 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2 text-center">
            OUTPUT g(x,y) · 当前中心 ({rAct + 1}, {cAct + 1})
          </div>
          <div className="grid grid-cols-5 gap-1.5 max-w-[240px] mx-auto">
            {outputGrid.map((row, r) =>
              row.map((val, c) => {
                const isCenter = r === rAct && c === cAct;
                return (
                  <motion.div
                    key={`${r}-${c}`}
                    animate={{ scale: isCenter ? 1.08 : 1 }}
                    onClick={() => { setPlaying(false); setActiveIdx(r * 5 + c); }}
                    className={`h-10 rounded-lg border font-mono-tech text-xs font-bold flex items-center justify-center cursor-pointer ${
                      isCenter
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {val}
                  </motion.div>
                );
              }),
            )}
          </div>
        </div>
      </div>

      {/* Live Calculation Formula Bar */}
      <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
        <div className="font-mono-tech text-xs font-bold text-[var(--accent-copper)]">
          当前位置 ({rAct + 1}, {cAct + 1}) 计算过程：{activeBreakdown}
        </div>
        <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">{cfg.desc}</p>
      </div>
    </div>
  );
};
