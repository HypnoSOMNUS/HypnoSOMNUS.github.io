import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const CANNY_STEPS = [
  {
    name: '1. 高斯平滑',
    detail: '用二维高斯核 G_σ(x,y) 先滤除高频随机噪声，防止后续微分算子把噪点误判为假边缘。',
  },
  {
    name: '2. 计算梯度幅值与方向',
    detail: '用 Sobel 算子计算 gx, gy，得到边缘强度 M = √(gx²+gy²) 与梯度方向 α = arctan(gy/gx)（量化为 0°/45°/90°/135° 四方向）。',
  },
  {
    name: '3. 非极大值抑制 (NMS)',
    detail: '沿梯度垂直于边缘的方向比较前后两个相邻像素：只保留局部最大值，其余全置 0 → 把粗边缘精准细化为 1 像素单线！',
  },
  {
    name: '4. 双阈值分割 (T_L, T_H)',
    detail: '将梯度分为三类：M ≥ T_H 判为强边缘 (Strong)；T_L ≤ M < T_H 判为候选弱边缘 (Weak)；M < T_L 直接丢弃！常用比例 T_H : T_L ≈ 2:1 ~ 3:1。',
  },
  {
    name: '5. 滞后边缘连接 (Hysteresis)',
    detail: '凡与强边缘 8-邻域连通的弱边缘全部“救活”晋升为真边缘；不与任何强边缘相连的孤立弱边缘视为噪声彻底删除！',
  },
];

// Bimodal 16-bin histogram for Otsu thresholding
const BIMODAL_HIST = [2, 8, 22, 45, 58, 40, 18, 8, 5, 10, 26, 48, 54, 34, 14, 4];

export const SegmentationLab: React.FC = () => {
  const [tab, setTab] = useState<'hough' | 'canny' | 'otsu'>('hough');

  // Hough Transform points in [-4..4, -4..4]
  const [points, setPoints] = useState<[number, number][]>([
    [-2, -2],
    [0, 0],
    [2, 2],
  ]);

  // Canny stepper
  const [cannyStep, setCannyStep] = useState(4);

  // Otsu threshold T (bin 1..14)
  const [thresh, setThresh] = useState(7);

  // Compute Otsu between-class variance across all k
  const otsuData = useMemo(() => {
    const total = BIMODAL_HIST.reduce((a, b) => a + b, 0);
    const p = BIMODAL_HIST.map((n) => n / total);
    const mG = p.reduce((acc, pk, k) => acc + k * pk, 0);
    const variances = p.map((_, k) => {
      let p1 = 0;
      let m1Sum = 0;
      for (let i = 0; i <= k; i++) {
        p1 += p[i];
        m1Sum += i * p[i];
      }
      const p2 = 1 - p1;
      if (p1 <= 1e-6 || p2 <= 1e-6) return 0;
      const m1 = m1Sum / p1;
      const m2 = (mG - m1Sum) / p2;
      return p1 * p2 * (m1 - m2) * (m1 - m2);
    });
    let bestK = 0;
    variances.forEach((v, k) => {
      if (v > variances[bestK]) bestK = k;
    });
    return { variances, bestK, maxVar: Math.max(...variances, 0.001) };
  }, []);

  // Hough space geometry: theta in [-90, 90], rho in [-6, 6]
  const HW = 340;
  const HH = 190;
  const toHX = (deg: number) => 36 + ((deg + 90) / 180) * (HW - 54);
  const toHY = (rho: number) => HH - 26 - ((rho + 6) / 12) * (HH - 42);

  const togglePoint = (x: number, y: number) => {
    setPoints((prev) => {
      const exists = prev.some(([px, py]) => px === x && py === y);
      if (exists) return prev.length > 1 ? prev.filter(([px, py]) => !(px === x && py === y)) : prev;
      return prev.length < 5 ? [...prev, [x, y]] : [...prev.slice(1), [x, y]];
    });
  };

  const COLORS = ['#0d9488', '#ea580c', '#6366f1', '#ec4899', '#eab308'];

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] gap-0.5">
        {(
          [
            ['hough', '霍夫变换 (x,y) ↔ (ρ,θ) 对偶空间 (Lec 15)'],
            ['canny', 'Canny 五步边缘检测流水线 (Lec 15)'],
            ['otsu', 'Otsu 最大类间方差阈值分割 (Lec 16)'],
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

      {tab === 'hough' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[var(--text-secondary)]">
              点击左侧网格增删共线点，观察右侧极坐标正弦曲线 <code className="font-mono-tech">ρ = x·cosθ + y·sinθ</code> 交于同一峰值！
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setPoints([[-2, -2], [0, 0], [2, 2]])}
                className="px-2 py-1 rounded text-[11px] font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-surface)] cursor-pointer"
              >
                45° 斜线
              </button>
              <button
                type="button"
                onClick={() => setPoints([[2, -2], [2, 0], [2, 2]])}
                className="px-2 py-1 rounded text-[11px] font-mono-tech border border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] cursor-pointer"
              >
                垂直线 x=2 (θ=0°, ρ=2!)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Image Space (x, y) */}
            <div className="lg:col-span-5 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5 text-center">
                IMAGE SPACE (x, y) · 点击坐标点
              </div>
              <svg viewBox="0 0 220 200" className="w-56 mx-auto h-auto select-none">
                <line x1="110" y1="15" x2="110" y2="185" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="25" y1="100" x2="195" y2="100" stroke="var(--border-strong)" strokeWidth="1.2" />
                {[-3, -2, -1, 0, 1, 2, 3].map((x) =>
                  [-3, -2, -1, 0, 1, 2, 3].map((y) => {
                    const cx = 110 + x * 24;
                    const cy = 100 - y * 24;
                    const pIdx = points.findIndex(([px, py]) => px === x && py === y);
                    return (
                      <circle
                        key={`${x},${y}`}
                        cx={cx}
                        cy={cy}
                        r={pIdx >= 0 ? 7 : 3.5}
                        fill={pIdx >= 0 ? COLORS[pIdx % COLORS.length] : 'var(--border-strong)'}
                        fillOpacity={pIdx >= 0 ? 1 : 0.45}
                        stroke={pIdx >= 0 ? '#fff' : 'none'}
                        strokeWidth="2"
                        onClick={() => togglePoint(x, y)}
                        className="cursor-pointer"
                      />
                    );
                  }),
                )}
              </svg>
            </div>

            {/* Hough Parameter Space (theta, rho) */}
            <div className="lg:col-span-7 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5">
                HOUGH SPACE (θ, ρ) · 共线点对应的正弦曲线必然交于一点！
              </div>
              <svg viewBox={`0 0 ${HW} ${HH}`} className="w-full h-auto select-none">
                <line x1={toHX(0)} y1="14" x2={toHX(0)} y2={HH - 26} stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="36" y1={toHY(0)} x2={HW - 18} y2={toHY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />

                {points.map(([px, py], idx) => {
                  const d = Array.from({ length: 91 }, (_, i) => {
                    const deg = -90 + i * 2;
                    const rad = (deg * Math.PI) / 180;
                    const rho = px * Math.cos(rad) + py * Math.sin(rad);
                    return `${i === 0 ? 'M' : 'L'} ${toHX(deg).toFixed(1)} ${toHY(rho).toFixed(1)}`;
                  }).join(' ');
                  return (
                    <path
                      key={`${px},${py}`}
                      d={d}
                      fill="none"
                      stroke={COLORS[idx % COLORS.length]}
                      strokeWidth="2.3"
                      strokeOpacity="0.9"
                    />
                  );
                })}

                <text x={toHX(-90)} y={HH - 8} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">-90°</text>
                <text x={toHX(0) - 6} y={HH - 8} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">0°</text>
                <text x={toHX(90) - 18} y={HH - 8} fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">+90°</text>
                <text x="6" y="24" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">ρ</text>
              </svg>
              <div className="text-[11px] text-[var(--text-secondary)] mt-1">
                <strong>必考原理：</strong>斜截式 <code className="font-mono-tech">y = ax + b</code> 遇到垂直线时斜率 a → ∞ 无法建表；改用极坐标法线式 <code className="font-mono-tech">ρ = x·cosθ + y·sinθ</code> 后参数范围有界（点击“垂直线 x=2”可见交点稳稳落在 θ=0°, ρ=2！）。
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'canny' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {CANNY_STEPS.map((st, idx) => (
              <button
                key={st.name}
                type="button"
                onClick={() => setCannyStep(idx)}
                className={`p-2 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-all ${
                  cannyStep === idx
                    ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                    : idx < cannyStep
                      ? 'border-emerald-500/40 bg-emerald-500/8 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                }`}
              >
                {st.name}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
            {/* Visual schematic strip of an edge profile transforming through Canny stages */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-mono-tech text-xs">
              <div className={`p-3 rounded-xl border ${cannyStep >= 2 ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'}`}>
                <div className="text-[10px] text-[var(--text-muted)]">边缘宽度变化</div>
                <div className="font-bold mt-1 text-[var(--text-primary)]">
                  {cannyStep < 2 ? '宽梯度带 (3–5 px)' : '单像素细线 (NMS 抑制后!)'}
                </div>
              </div>
              <div className={`p-3 rounded-xl border ${cannyStep >= 3 ? 'border-amber-500/50 bg-amber-500/10' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'}`}>
                <div className="text-[10px] text-[var(--text-muted)]">边缘分级状态</div>
                <div className="font-bold mt-1 text-[var(--text-primary)]">
                  {cannyStep < 3 ? '连续灰度梯度 M' : '强边缘(≥TH) / 弱边缘(TL~TH) / 舍弃'}
                </div>
              </div>
              <div className={`p-3 rounded-xl border ${cannyStep === 4 ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'}`}>
                <div className="text-[10px] text-[var(--text-muted)]">噪声与断裂控制</div>
                <div className="font-bold mt-1 text-[var(--text-primary)]">
                  {cannyStep === 4 ? '孤立噪点清空 + 弱边缘连通救活!' : '待滞后连接筛选'}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <strong className="text-[var(--accent-copper)]">{CANNY_STEPS[cannyStep].name}：</strong>
              {CANNY_STEPS[cannyStep].detail}
            </div>
          </div>
        </div>
      )}

      {tab === 'otsu' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2">
            <div className="flex justify-between text-[11px] font-mono-tech">
              <span className="text-[var(--text-muted)]">双峰直方图与类间方差 σ_B²(T) 曲线</span>
              <span className="font-bold text-[var(--accent-primary)]">
                当前 T={thresh} (σ_B²={otsuData.variances[thresh].toFixed(2)}) · 最优 T*={otsuData.bestK}
              </span>
            </div>

            <div className="flex items-end gap-1 h-32 pt-2">
              {BIMODAL_HIST.map((val, k) => {
                const isBg = k <= thresh;
                const isOpt = k === otsuData.bestK;
                return (
                  <div key={k} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                    <motion.div
                      animate={{ height: `${(val / 62) * 100}%` }}
                      className={`w-full rounded-t-sm ${
                        isOpt
                          ? 'bg-[var(--accent-copper)]'
                          : isBg
                            ? 'bg-indigo-500/75'
                            : 'bg-teal-500/80'
                      }`}
                    />
                    <span className="text-[9px] font-mono-tech text-[var(--text-muted)]">{k}</span>
                  </div>
                );
              })}
            </div>

            {/* Between-class variance mini bar strip */}
            <div className="text-[10px] font-mono-tech text-[var(--text-muted)] pt-1">
              类间方差 σ_B²(k) = P₁(k)P₂(k)[m₁(k) - m₂(k)]²（越高分离度越好！）
            </div>
            <div className="flex items-end gap-1 h-14">
              {otsuData.variances.map((v, k) => (
                <div key={k} className="flex-1 h-full flex items-end">
                  <div
                    className={`w-full rounded-t-xs ${k === thresh ? 'bg-[var(--accent-copper)]' : 'bg-emerald-500/45'}`}
                    style={{ height: `${Math.max(4, (v / otsuData.maxVar) * 100)}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              <label className="block">
                <div className="flex justify-between text-xs font-mono-tech mb-1">
                  <span>拖动阈值 T</span>
                  <span className="font-bold text-[var(--accent-copper)]">T = {thresh}</span>
                </div>
                <input type="range" min={1} max={14} step={1} value={thresh} onChange={(e) => setThresh(Number(e.target.value))} className="w-full studio-slider" />
              </label>
              <button
                type="button"
                onClick={() => setThresh(otsuData.bestK)}
                className="w-full py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold cursor-pointer hover:opacity-92"
              >
                一键跳至 Otsu 全局最优阈值 T* = {otsuData.bestK}
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--accent-primary)]">Otsu 核心思想：</strong>
              遍历所有候选阈值 k，寻找使前景与背景<strong>类间方差 σ_B²(k) = P₁P₂(m₁ − m₂)² 最大</strong>（等价于类内方差最小）的 k*，全程无须人工调参！若照明不均导致直方图不再双峰，需改用<strong>局部移动平均/可变阈值</strong>或先做边缘加权滤波。
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
