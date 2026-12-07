import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface StickPreset {
  id: string;
  name: string;
  formula: string;
  eulerOrder: string[];
  tracksW: number;
  tracksH: number;
  areaNote: string;
  pNets: { x: number; label: string; to?: 'VDD' | 'OUT' }[];
  nNets: { x: number; label: string; to?: 'GND' | 'OUT' }[];
  pBridges: [number, number][];
  nBridges: [number, number][];
  stepsDesc: string[];
}

const PRESETS: StickPreset[] = [
  {
    id: 'review-p14',
    name: 'Review p14: ¬(A·B·(C+D))',
    formula: 'OUT = ¬(A · B · (C + D))',
    eulerOrder: ['A', 'B', 'C', 'D'],
    tracksW: 5,
    tracksH: 6,
    areaNote: '5 × 6 tracks = 30 × (8λ × 8λ) = 1920 λ²',
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'OUT', to: 'OUT' },
      { x: 2, label: 'VDD', to: 'VDD' },
      { x: 3, label: 'mid' },
      { x: 4, label: 'OUT', to: 'OUT' },
    ],
    nNets: [
      { x: 0, label: 'OUT', to: 'OUT' },
      { x: 1, label: 'n1' },
      { x: 2, label: 'n2' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'n2' },
    ],
    pBridges: [[1, 4]],
    nBridges: [[2, 4]],
    stepsDesc: [
      'Step 1 · 找 PUN 与 PDN 的公共欧拉路径：A → B → C → D，确保 p-diff 和 n-diff 都是一条连续不断开的扩散条（零 diffusion break）。',
      'Step 2 · 按欧拉路径顺序垂直排布 4 根红色多晶硅栅极列：A, B, C, D。',
      'Step 3 · 上方横穿 p+ 扩散条 (PMOS)，下方横穿 n+ 扩散条 (NMOS)，交叉点即晶体管。',
      'Step 4 · 放置 VDD / GND 蓝色金属轨、接触孔 (×) 以及节点互连金属桥（并联节点 C||D 在 PDN 汇合，OUT 汇总输出）。',
      'Step 5 · 轨道面积估算：水平 5 tracks (4 poly + 1 margin)，垂直 6 tracks，每 track = 8λ → 面积 = 5×6×64λ² = 1920 λ²！',
    ],
  },
  {
    id: 'hw-oai22',
    name: 'HW Q2: OAI22 ¬((A+B)(C+D))',
    formula: 'F = ¬((A + B)(C + D))',
    eulerOrder: ['A', 'B', 'C', 'D'],
    tracksW: 5,
    tracksH: 6,
    areaNote: '水平 5 tracks × 垂直 6 tracks (无扩散断开，最紧凑)',
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'p1' },
      { x: 2, label: 'OUT', to: 'OUT' },
      { x: 3, label: 'p2' },
      { x: 4, label: 'VDD', to: 'VDD' },
    ],
    nNets: [
      { x: 0, label: 'OUT', to: 'OUT' },
      { x: 1, label: 'X' },
      { x: 2, label: 'OUT', to: 'OUT' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'X' },
    ],
    pBridges: [],
    nBridges: [[0, 2], [1, 4]],
    stepsDesc: [
      'Step 1 · OAI22 的 PUN=(pA-pB)||(pC-pD)，PDN=(nA||nB)-(nC||nD)，找到公共欧拉路径 A → B → C → D！',
      'Step 2 · 垂直铺设 A, B, C, D 四根多晶硅列。',
      'Step 3 · 铺设连续 p-diff（顶部）与 n-diff（底部），8 个交叉点对应 4 PMOS + 4 NMOS。',
      'Step 4 · PUN 中间节点接 OUT、两端接 VDD；PDN 用金属桥连接并联对 (nA||nB) 与中间节点 X 及 (nC||nD)。',
      'Step 5 · 因为完全没有 diffusion break，宽仅需 5 tracks，面积极小（远小于未优化的多行版图）。',
    ],
  },
  {
    id: 'cla-carry',
    name: 'Exam Q2-2: 进位生成门 ¬G',
    formula: 'Ḡ = ¬(G3 + P3(G2 + P2(G1 + P1·G0)))',
    eulerOrder: ['G0', 'P1', 'G1', 'P2', 'G2', 'P3', 'G3'],
    tracksW: 11,
    tracksH: 6,
    areaNote: '7 根多晶硅栅极 · 连续欧拉路径顺序 G0-P1-G1-P2-G2-P3-G3',
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'm1' },
      { x: 2, label: 'VDD', to: 'VDD' },
      { x: 3, label: 'm2' },
      { x: 4, label: 'VDD', to: 'VDD' },
      { x: 5, label: 'm3' },
      { x: 6, label: 'VDD', to: 'VDD' },
      { x: 7, label: 'OUT', to: 'OUT' },
    ],
    nNets: [
      { x: 0, label: 'GND', to: 'GND' },
      { x: 1, label: 'k0' },
      { x: 2, label: 'k1' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'k2' },
      { x: 5, label: 'GND', to: 'GND' },
      { x: 6, label: 'k3' },
      { x: 7, label: 'OUT', to: 'OUT' },
    ],
    pBridges: [[1, 3], [3, 5]],
    nBridges: [[2, 4], [4, 6]],
    stepsDesc: [
      'Step 1 · 经典 4-bit CLA 进位生成复合门：从最内层 G0, P1 交替向外走欧拉路径 G0 → P1 → G1 → P2 → G2 → P3 → G3！',
      'Step 2 · 竖直放置 7 根红色多晶硅输入栅极列。',
      'Step 3 · 铺设连续 p-diff 与 n-diff，14 个晶体管紧密排成两排。',
      'Step 4 · 通过蓝色金属跳线实现嵌套并联/串联节点回连，右端统一引出 Ḡ（若需原码 G，末端再加一级反相器）。',
      'Step 5 · 考试常见考法：先画原理图 → 找欧拉路径 → 画 Stick Diagram → 用 tracks × 64λ² 估算版图面积。',
    ],
  },
];

export const EulerStickLab: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState(4);
  const [playing, setPlaying] = useState(false);

  const preset = PRESETS[presetIdx];
  const n = preset.eulerOrder.length;

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStep((s) => {
        if (s >= 4) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1500);
    return () => window.clearInterval(t);
  }, [playing]);

  const W = 540;
  const startX = 90;
  const spacing = (W - 180) / Math.max(1, n - 1);
  const polyXs = preset.eulerOrder.map((_, i) => startX + i * spacing);
  const nodeXs = [
    polyXs[0] - spacing * 0.45,
    ...polyXs.slice(0, -1).map((x, i) => (x + polyXs[i + 1]) / 2),
    polyXs[polyXs.length - 1] + spacing * 0.45,
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetIdx(i);
                setStep(4);
                setPlaying(false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
                presetIdx === i
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (step >= 4) setStep(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? '暂停' : '分步动画'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step selector */}
      <div className="grid grid-cols-5 gap-1.5">
        {['1. 欧拉路径', '2. 多晶硅列', '3. 扩散条', '4. 金属布线', '5. 面积估算'].map((lbl, i) => (
          <button
            key={lbl}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(i);
            }}
            className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border text-center cursor-pointer transition-all ${
              step === i
                ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] font-semibold'
                : i < step
                  ? 'border-emerald-500/40 bg-emerald-500/8 text-[var(--text-secondary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Stick Diagram SVG Canvas */}
      <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech mb-2">
          <span className="font-bold text-[var(--text-primary)]">{preset.formula}</span>
          <span className="text-[var(--accent-copper)]">Euler Order: {preset.eulerOrder.join(' → ')}</span>
        </div>

        <svg viewBox={`0 0 ${W} 215`} className="w-full h-auto select-none">
          {/* Step 4+: Track grid overlay for area estimation */}
          {step >= 4 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.45 }}>
              <rect x="42" y="22" width={W - 84} height="168" fill="none" stroke="var(--accent-copper)" strokeWidth="1.5" strokeDasharray="6 4" rx="4" />
              <text x="50" y="18" fill="var(--accent-copper)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                Bounding Box: {preset.tracksW} × {preset.tracksH} tracks
              </text>
            </motion.g>
          )}

          {/* N-well dashed outline around p-diff */}
          {step >= 2 && (
            <rect x="52" y="52" width={W - 104} height="44" rx="6" fill="#eab308" fillOpacity="0.1" stroke="#eab308" strokeWidth="1.5" strokeDasharray="6 4" />
          )}

          {/* VDD and GND metal rails */}
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <line x1="46" y1="34" x2={W - 46} y2="34" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
              <text x="14" y="38" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>
              <line x1="46" y1="178" x2={W - 46} y2="178" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
              <text x="14" y="182" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">GND</text>
            </motion.g>
          )}

          {/* Step >= 2: Diffusion strips */}
          {step >= 2 && (
            <motion.g
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'left center' }}
            >
              {/* p-diffusion */}
              <line x1={nodeXs[0] - 8} y1="74" x2={nodeXs[nodeXs.length - 1] + 8} y2="74" stroke="#eab308" strokeWidth="7" strokeLinecap="round" />
              <text x={W - 40} y="78" fill="#ca8a04" className="dark:fill-yellow-400" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">p+</text>
              {/* n-diffusion */}
              <line x1={nodeXs[0] - 8} y1="138" x2={nodeXs[nodeXs.length - 1] + 8} y2="138" stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
              <text x={W - 40} y="142" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">n+</text>
            </motion.g>
          )}

          {/* Step >= 1: Vertical Poly strips */}
          {step >= 1 &&
            polyXs.map((px, i) => (
              <motion.g
                key={preset.eulerOrder[i]}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <line x1={px} y1="48" x2={px} y2="164" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
                <text x={px} y="202" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                  {preset.eulerOrder[i]}
                </text>
              </motion.g>
            ))}

          {/* Step === 0: Animated Euler Path Ribbon */}
          {step === 0 && (
            <g>
              <motion.line
                x1={polyXs[0]} y1="106" x2={polyXs[polyXs.length - 1]} y2="106"
                stroke="var(--accent-copper)" strokeWidth="4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }}
              />
              {polyXs.map((px, i) => (
                <motion.g
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                >
                  <circle cx={px} cy="106" r="16" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2.5" />
                  <text x={px} y="110" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                    {preset.eulerOrder[i]}
                  </text>
                </motion.g>
              ))}
            </g>
          )}

          {/* Step >= 3: Metal wires & Contacts */}
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Output center bus */}
              <line x1={nodeXs[0]} y1="106" x2={W - 28} y2="106" stroke="#3b82f6" strokeWidth="2.8" />
              <text x={W - 24} y="110" fill="#3b82f6" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">OUT</text>

              {preset.pNets.map((net, i) => {
                const nx = nodeXs[net.x];
                if (nx === undefined) return null;
                return (
                  <g key={`p-${i}`}>
                    {net.to === 'VDD' && <line x1={nx} y1="34" x2={nx} y2="74" stroke="#3b82f6" strokeWidth="2.5" />}
                    {net.to === 'OUT' && <line x1={nx} y1="74" x2={nx} y2="106" stroke="#3b82f6" strokeWidth="2.5" />}
                    {net.to && <rect x={nx - 4} y="70" width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />}
                  </g>
                );
              })}

              {preset.nNets.map((net, i) => {
                const nx = nodeXs[net.x];
                if (nx === undefined) return null;
                return (
                  <g key={`n-${i}`}>
                    {net.to === 'GND' && <line x1={nx} y1="138" x2={nx} y2="178" stroke="#3b82f6" strokeWidth="2.5" />}
                    {net.to === 'OUT' && <line x1={nx} y1="106" x2={nx} y2="138" stroke="#3b82f6" strokeWidth="2.5" />}
                    {net.to && <rect x={nx - 4} y="134" width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />}
                  </g>
                );
              })}

              {preset.pBridges.map(([a, b], idx) => (
                <path
                  key={`pb-${idx}`}
                  d={`M ${nodeXs[a]} 74 L ${nodeXs[a]} 92 L ${nodeXs[b]} 92 L ${nodeXs[b]} 74`}
                  fill="none" stroke="#3b82f6" strokeWidth="2.2"
                />
              ))}
              {preset.nBridges.map(([a, b], idx) => (
                <path
                  key={`nb-${idx}`}
                  d={`M ${nodeXs[a]} 138 L ${nodeXs[a]} 156 L ${nodeXs[b]} 156 L ${nodeXs[b]} 138`}
                  fill="none" stroke="#3b82f6" strokeWidth="2.2"
                />
              ))}
            </motion.g>
          )}
        </svg>

        <div className="mt-3 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
            {preset.stepsDesc[step]}
          </p>
          <span className="shrink-0 font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold">
            {preset.areaNote}
          </span>
        </div>
      </div>
    </div>
  );
};
