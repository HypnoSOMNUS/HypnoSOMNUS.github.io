import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface BridgeSpec {
  nodes: number[];
  lane: number; // 0 = inner lane, 1 = outer lane (avoids overlapping wires)
  label?: string;
}

interface StickPreset {
  id: string;
  name: string;
  formula: string;
  punExpr: string;
  pdnExpr: string;
  eulerOrder: string[];
  tracksW: number;
  tracksH: number;
  areaNote: string;
  pNets: { x: number; label: string; to?: 'VDD' | 'OUT' }[];
  nNets: { x: number; label: string; to?: 'GND' | 'OUT' }[];
  pBridges: BridgeSpec[];
  nBridges: BridgeSpec[];
  stepsDesc: string[];
}

const PRESETS: StickPreset[] = [
  {
    id: 'review-p14',
    name: 'Review p14: ¬(A·B·(C+D))',
    formula: 'OUT = ¬(A · B · (C + D))',
    punExpr: 'PUN (PMOS): pA ∥ pB ∥ (pC − pD)',
    pdnExpr: 'PDN (NMOS): nA − nB − (nC ∥ nD)',
    eulerOrder: ['A', 'B', 'C', 'D'],
    tracksW: 5,
    tracksH: 6,
    areaNote: '5 × 6 tracks = 1920 λ²',
    // PUN: [0:VDD]-(pA)-[1:OUT]-(pB)-[2:VDD]-(pC)-[3:mid]-(pD)-[4:OUT]
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'OUT', to: 'OUT' },
      { x: 2, label: 'VDD', to: 'VDD' },
      { x: 3, label: 'mid' },
      { x: 4, label: 'OUT', to: 'OUT' },
    ],
    // PDN: [0:OUT]-(nA)-[1:n1]-(nB)-[2:n2]-(nC)-[3:GND]-(nD)-[4:n2]
    nNets: [
      { x: 0, label: 'OUT', to: 'OUT' },
      { x: 1, label: 'n1' },
      { x: 2, label: 'n2' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'n2' },
    ],
    pBridges: [],
    nBridges: [{ nodes: [2, 4], lane: 1, label: 'n2' }],
    stepsDesc: [
      'Step 1 · 写出对偶网络：PDN = nA−nB−(nC∥nD)，PUN = pA∥pB∥(pC−pD)（注意 pC−pD 串联支路直接跨接在 VDD 与 OUT 之间，故 pC 一端接 VDD、另一端经扩散节点 mid 串接 pD 到 OUT！）。共享欧拉路径：A → B → C → D。',
      'Step 2 · 按欧拉路径顺序垂直排布 4 根红色多晶硅栅极列：A, B, C, D。',
      'Step 3 · 上方横穿连续 p+ 扩散条 (PMOS)，下方横穿连续 n+ 扩散条 (NMOS)，零扩散断开 (0 diffusion break)。',
      'Step 4 · 标出各扩散段节点并打接触孔连金属：PUN 在 0、2 接 VDD，在 1、4 接 OUT，3(mid) 靠扩散自然串联 pC−pD；PDN 在 0 接 OUT、3 接 GND，并用金属桥连接 2 和 4 (节点 n2) 实现 nC∥nD。',
      'Step 5 · 轨道面积估算：水平 5 tracks × 垂直 6 tracks × 64λ² = 1920 λ²（完全对应 Review p14 原图）。',
    ],
  },
  {
    id: 'hw-oai22',
    name: 'HW Q2: OAI22 ¬((A+B)(C+D))',
    formula: 'F = ¬((A + B)(C + D))',
    punExpr: 'PUN (PMOS): (pA − pB) ∥ (pC − pD)',
    pdnExpr: 'PDN (NMOS): (nA ∥ nB) − (nC ∥ nD)',
    eulerOrder: ['A', 'B', 'C', 'D'],
    tracksW: 5,
    tracksH: 6,
    areaNote: '5 × 6 tracks = 1920 λ²（零断开）',
    // PUN: [0:VDD]-(pA)-[1:p1]-(pB)-[2:OUT]-(pC)-[3:p2]-(pD)-[4:VDD]
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'p1' },
      { x: 2, label: 'OUT', to: 'OUT' },
      { x: 3, label: 'p2' },
      { x: 4, label: 'VDD', to: 'VDD' },
    ],
    // PDN: [0:X]-(nA)-[1:OUT]-(nB)-[2:X]-(nC)-[3:GND]-(nD)-[4:X]
    nNets: [
      { x: 0, label: 'X' },
      { x: 1, label: 'OUT', to: 'OUT' },
      { x: 2, label: 'X' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'X' },
    ],
    pBridges: [],
    nBridges: [{ nodes: [0, 2, 4], lane: 0, label: 'X' }],
    stepsDesc: [
      'Step 1 · OAI22 的 PUN=(pA−pB)∥(pC−pD)，PDN=(nA∥nB)−(nC∥nD)（中间汇合点 X）。公共零断开欧拉路径：A → B → C → D！',
      'Step 2 · 垂直铺设 A, B, C, D 四根多晶硅栅极列。',
      'Step 3 · 铺设连续 p+ 扩散条与 n+ 扩散条，8 个交叉点对应 4 PMOS + 4 NMOS。',
      'Step 4 · PUN 中间节点 2 接 OUT、两端 0 和 4 接 VDD，1(p1) 和 3(p2) 自然串联；PDN 在 1 接 OUT、3 接 GND，用一条金属桥把 0–2–4 连成公共中间节点 X，完美构成 (nA∥nB)−(nC∥nD)！',
      'Step 5 · 零扩散断开，仅需 5 × 6 tracks，比多行布线面积压缩十余倍！',
    ],
  },
  {
    id: 'cla-carry',
    name: 'Exam Q2-2: 进位生成门 ¬G (p59–60)',
    formula: 'Ḡ = ¬(G3 + P3(G2 + P2(G1 + P1·G0)))',
    punExpr: 'PUN: pG3 − [pP3 ∥ (pG2 − [pP2 ∥ (pG1 − (pP1∥pG0))])]',
    pdnExpr: 'PDN: nG3 ∥ [nP3 − (nG2 ∥ [nP2 − (nG1 ∥ (nP1−nG0))])]',
    eulerOrder: ['G0', 'P1', 'G1', 'P2', 'G2', 'P3', 'G3'],
    tracksW: 8,
    tracksH: 6,
    areaNote: '7 栅极零断开欧拉路径（Review p59–60）',
    // Exact Review p59-60 zero-break PUN:
    // [0:nC]-(pG0)-[1:nA]-(pP1)-[2:nC]-(pG1)-[3:nB]-(pP2)-[4:nA]-(pG2)-[5:VDD]-(pP3)-[6:nB]-(pG3)-[7:OUT]
    pNets: [
      { x: 0, label: 'nC' },
      { x: 1, label: 'nA' },
      { x: 2, label: 'nC' },
      { x: 3, label: 'nB' },
      { x: 4, label: 'nA' },
      { x: 5, label: 'VDD', to: 'VDD' },
      { x: 6, label: 'nB' },
      { x: 7, label: 'OUT', to: 'OUT' },
    ],
    // Exact Review p59-60 zero-break PDN:
    // [0:dB]-(nG0)-[1:dC]-(nP1)-[2:dA]-(nG1)-[3:dB]-(nP2)-[4:OUT]-(nG2)-[5:dA]-(nP3)-[6:GND]-(nG3)-[7:OUT]
    nNets: [
      { x: 0, label: 'dB' },
      { x: 1, label: 'dC' },
      { x: 2, label: 'dA' },
      { x: 3, label: 'dB' },
      { x: 4, label: 'OUT', to: 'OUT' },
      { x: 5, label: 'dA' },
      { x: 6, label: 'GND', to: 'GND' },
      { x: 7, label: 'OUT', to: 'OUT' },
    ],
    pBridges: [
      { nodes: [0, 2], lane: 0, label: 'nC' },
      { nodes: [1, 4], lane: 1, label: 'nA' },
      { nodes: [3, 6], lane: 0, label: 'nB' },
    ],
    nBridges: [
      { nodes: [0, 3], lane: 1, label: 'dB' },
      { nodes: [2, 5], lane: 0, label: 'dA' },
    ],
    stepsDesc: [
      'Step 1 · Review p59–60 经典 4-bit CLA 进位生成门：通过交换串联上下顺序（将 pG2 置于 VDD 侧、nP3 置于 GND 侧），让 PUN 与 PDN 同时拥有零断开公共欧拉路径 G0 → P1 → G1 → P2 → G2 → P3 → G3！',
      'Step 2 · 自左向右铺设 7 根红色多晶硅栅极列：G0, P1, G1, P2, G2, P3, G3。',
      'Step 3 · 上下各一条连续扩散条，14 颗晶体管零断开紧密排列。',
      'Step 4 · PUN 仅需在节点 5 接 VDD、节点 7 接 OUT，配合 3 条金属桥 (0–2, 1–4, 3–6)；PDN 在节点 6 接 GND、节点 4 和 7 接 OUT，配合 2 条金属桥 (0–3, 2–5)！',
      'Step 5 · 逐管核验即可确认所有 14 颗管子拓扑与原式完全等价（若需原码 G，末端补一级反相器）。',
    ],
  },
  {
    id: 'exam-2025-q2',
    name: '2025 Q2: ¬(A(B+C)+DE)',
    formula: 'Y = ¬(A·(B + C) + D·E)',
    punExpr: 'PUN (PMOS): [pA ∥ (pB − pC)] − (pD ∥ pE)',
    pdnExpr: 'PDN (NMOS): [nA − (nB ∥ nC)] ∥ (nD − nE)',
    eulerOrder: ['B', 'C', 'A', 'D', 'E'],
    tracksW: 6,
    tracksH: 6,
    areaNote: '6 × 6 tracks = 2304 λ²（零断开）',
    // PUN: [0:X]-(pB)-[1:p1]-(pC)-[2:VDD]-(pA)-[3:X]-(pD)-[4:OUT]-(pE)-[5:X]
    pNets: [
      { x: 0, label: 'X' },
      { x: 1, label: 'p1' },
      { x: 2, label: 'VDD', to: 'VDD' },
      { x: 3, label: 'X' },
      { x: 4, label: 'OUT', to: 'OUT' },
      { x: 5, label: 'X' },
    ],
    // PDN: [0:m]-(nB)-[1:OUT]-(nC)-[2:m]-(nA)-[3:GND]-(nD)-[4:k]-(nE)-[5:OUT]
    nNets: [
      { x: 0, label: 'm' },
      { x: 1, label: 'OUT', to: 'OUT' },
      { x: 2, label: 'm' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'k' },
      { x: 5, label: 'OUT', to: 'OUT' },
    ],
    pBridges: [{ nodes: [0, 3, 5], lane: 1, label: 'X' }],
    nBridges: [{ nodes: [0, 2], lane: 0, label: 'm' }],
    stepsDesc: [
      'Step 1 · 2025-12 真题 Q2 压轴 5 输入门：PDN = [nA−(nB∥nC)]∥(nD−nE)，PUN = [pA∥(pB−pC)]−(pD∥pE)。公共零断开欧拉路径：B → C → A → D → E！',
      'Step 2 · 垂直铺设 B, C, A, D, E 五根红色多晶硅栅极列。',
      'Step 3 · 上下各一条连续扩散条，10 颗晶体管零扩散断开。',
      'Step 4 · PUN 在 2 接 VDD、4 接 OUT，一条金属桥连 0–3–5(节点 X)；PDN 在 3 接 GND、1 和 5 接 OUT，一条无交叉金属桥连 0–2(节点 m)，4(k) 自然串联 nD−nE！',
      'Step 5 · 面积估算：6 × 6 tracks × (8λ)² = 2304 λ²；Sizing 为 PDN 全 2，PUN (pB=pC=pD=pE=6, pA=3 或 4)。',
    ],
  },
  {
    id: 'exam-2024-q2',
    name: '2023/2024 Q2: AOI31 ¬(ABC+D)',
    formula: 'Z = ¬(A·B·C + D)  [2024 Q2: ¬(W·Y·Z + X)]',
    punExpr: 'PUN (PMOS): (pA ∥ pB ∥ pC) − pD',
    pdnExpr: 'PDN (NMOS): (nA − nB − nC) ∥ nD',
    eulerOrder: ['A', 'B', 'C', 'D'],
    tracksW: 5,
    tracksH: 6,
    areaNote: '5 × 6 tracks = 1920 λ²（0 交叉）',
    // PUN: [0:VDD]-(pA)-[1:M]-(pB)-[2:VDD]-(pC)-[3:M]-(pD)-[4:OUT]
    pNets: [
      { x: 0, label: 'VDD', to: 'VDD' },
      { x: 1, label: 'M' },
      { x: 2, label: 'VDD', to: 'VDD' },
      { x: 3, label: 'M' },
      { x: 4, label: 'OUT', to: 'OUT' },
    ],
    // PDN: [0:OUT]-(nA)-[1:n1]-(nB)-[2:n2]-(nC)-[3:GND]-(nD)-[4:OUT]
    nNets: [
      { x: 0, label: 'OUT', to: 'OUT' },
      { x: 1, label: 'n1' },
      { x: 2, label: 'n2' },
      { x: 3, label: 'GND', to: 'GND' },
      { x: 4, label: 'OUT', to: 'OUT' },
    ],
    pBridges: [{ nodes: [1, 3], lane: 0, label: 'M' }],
    nBridges: [],
    stepsDesc: [
      'Step 1 · 2023 Q2 (¬(ABC+D)) 与 2024 Q2 (化简后 ¬(WYZ+X)) 同构 AOI31：PUN = (pA∥pB∥pC)−pD，PDN = (nA−nB−nC)∥nD。欧拉路径 A → B → C → D！',
      'Step 2 · 垂直铺设 A, B, C, D 四根多晶硅栅极列。',
      'Step 3 · 上下各一条连续扩散条，8 颗晶体管零扩散断开。',
      'Step 4 · PDN 零金属桥（0、4 接 OUT，3 接 GND，1/2 自然串联）；PUN 在 0、2 接 VDD、4 接 OUT，仅 1 条无交叉金属桥连 1–3(节点 M)！',
      'Step 5 · 面积 5 × 6 tracks = 1920 λ²；Sizing 为 PDN (D=1, A=B=C=3)，PUN 全为 4！',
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

  const W = 580;
  const startX = 104;
  const endX = W - 104;
  const spacing = (endX - startX) / Math.max(1, n - 1);
  const polyXs = preset.eulerOrder.map((_, i) => startX + i * spacing);
  const nodeXs = [
    polyXs[0] - Math.min(40, spacing * 0.44),
    ...polyXs.slice(0, -1).map((x, i) => (x + polyXs[i + 1]) / 2),
    polyXs[polyXs.length - 1] + Math.min(40, spacing * 0.44),
  ];

  const railLeft = Math.min(54, nodeXs[0] - 12);
  const railRight = Math.max(W - 54, nodeXs[nodeXs.length - 1] + 12);

  // Y coordinates with generous room for dual non-overlapping bridge lanes
  const yVdd = 26;
  const yPdiff = 74;
  const yOut = 124;
  const yNdiff = 172;
  const yGnd = 222;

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
        {/* Explicit Schematic Dual Formula Strip so every transistor connection is verifiable at a glance */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech mb-1.5">
          <span className="font-bold text-[var(--text-primary)]">{preset.formula}</span>
          <span className="text-[var(--accent-copper)]">Euler Order: {preset.eulerOrder.join(' → ')}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono-tech mb-3 pb-2 border-b border-[var(--border-subtle)]">
          <span className="text-amber-600 dark:text-amber-400">{preset.punExpr}</span>
          <span className="text-emerald-600 dark:text-emerald-400">{preset.pdnExpr}</span>
        </div>

        <svg viewBox={`0 0 ${W} 258`} className="w-full h-auto select-none">
          {/* Step 4+: Track grid overlay for area estimation */}
          {step >= 4 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.48 }}>
              <rect
                x={railLeft - 4}
                y="14"
                width={railRight - railLeft + 8}
                height="218"
                fill="none"
                stroke="var(--accent-copper)"
                strokeWidth="1.4"
                strokeDasharray="6 4"
                rx="6"
              />
              <text x={railLeft + 4} y="10" fill="var(--accent-copper)" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
                Bounding Box: {preset.tracksW} × {preset.tracksH} tracks
              </text>
            </motion.g>
          )}

          {/* N-well dashed outline around p-diff */}
          {step >= 2 && (
            <rect
              x={nodeXs[0] - 14}
              y={yPdiff - 22}
              width={nodeXs[nodeXs.length - 1] - nodeXs[0] + 28}
              height="44"
              rx="6"
              fill="#eab308"
              fillOpacity="0.09"
              stroke="#eab308"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />
          )}

          {/* VDD and GND metal rails */}
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <line x1={railLeft} y1={yVdd} x2={railRight} y2={yVdd} stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
              <text x="12" y={yVdd + 4} fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>
              <line x1={railLeft} y1={yGnd} x2={railRight} y2={yGnd} stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
              <text x="12" y={yGnd + 4} fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">GND</text>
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
              <line x1={nodeXs[0] - 10} y1={yPdiff} x2={nodeXs[nodeXs.length - 1] + 10} y2={yPdiff} stroke="#eab308" strokeWidth="7" strokeLinecap="round" />
              <text x={W - 34} y={yPdiff + 4} fill="#ca8a04" className="dark:fill-yellow-400" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">p+</text>

              <line x1={nodeXs[0] - 10} y1={yNdiff} x2={nodeXs[nodeXs.length - 1] + 10} y2={yNdiff} stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
              <text x={W - 34} y={yNdiff + 4} fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">n+</text>
            </motion.g>
          )}

          {/* Step >= 1: Vertical Poly strips */}
          {step >= 1 &&
            polyXs.map((px, i) => (
              <motion.g
                key={preset.eulerOrder[i]}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <line x1={px} y1="44" x2={px} y2="206" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
                <text x={px} y="248" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">
                  {preset.eulerOrder[i]}
                </text>
              </motion.g>
            ))}

          {/* Step === 0: Animated Euler Path Ribbon */}
          {step === 0 && (
            <g>
              <motion.line
                x1={polyXs[0]} y1={yOut} x2={polyXs[polyXs.length - 1]} y2={yOut}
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
                  <circle cx={px} cy={yOut} r="16" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2.5" />
                  <text x={px} y={yOut + 4} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                    {preset.eulerOrder[i]}
                  </text>
                </motion.g>
              ))}
            </g>
          )}

          {/* Step >= 3: Metal wires, bridges with contact squares, and diffusion node labels */}
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Output center bus */}
              <line x1={nodeXs[0]} y1={yOut} x2={W - 40} y2={yOut} stroke="#3b82f6" strokeWidth="2.8" />
              <text x={W - 34} y={yOut + 4} fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">OUT</text>

              {/* PUN VDD/OUT vertical taps + diffusion node labels */}
              {preset.pNets.map((net, i) => {
                const nx = nodeXs[net.x];
                if (nx === undefined) return null;
                const hasUpBridge = preset.pBridges.some((br) => br.lane === 1 && br.nodes.includes(net.x));
                const labelBelow = net.to === 'VDD' || hasUpBridge;
                return (
                  <g key={`p-${i}`}>
                    {net.to === 'VDD' && <line x1={nx} y1={yVdd} x2={nx} y2={yPdiff} stroke="#3b82f6" strokeWidth="2.4" />}
                    {net.to === 'OUT' && <line x1={nx} y1={yPdiff} x2={nx} y2={yOut} stroke="#3b82f6" strokeWidth="2.4" />}
                    {net.to && <rect x={nx - 4} y={yPdiff - 4} width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />}
                    <text
                      x={nx}
                      y={labelBelow ? yPdiff + 16 : yPdiff - 10}
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono"
                    >
                      {net.label}
                    </text>
                  </g>
                );
              })}

              {/* PDN GND/OUT vertical taps + diffusion node labels */}
              {preset.nNets.map((net, i) => {
                const nx = nodeXs[net.x];
                if (nx === undefined) return null;
                const hasDownBridge = preset.nBridges.some((br) => br.lane === 0 && br.nodes.includes(net.x));
                const labelAbove = net.to === 'GND' || hasDownBridge;
                return (
                  <g key={`n-${i}`}>
                    {net.to === 'GND' && <line x1={nx} y1={yNdiff} x2={nx} y2={yGnd} stroke="#3b82f6" strokeWidth="2.4" />}
                    {net.to === 'OUT' && <line x1={nx} y1={yOut} x2={nx} y2={yNdiff} stroke="#3b82f6" strokeWidth="2.4" />}
                    {net.to && <rect x={nx - 4} y={yNdiff - 4} width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />}
                    <text
                      x={nx}
                      y={labelAbove ? yNdiff - 10 : yNdiff + 17}
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono"
                    >
                      {net.label}
                    </text>
                  </g>
                );
              })}

              {/* PUN Metal Bridges (with explicit contact squares on EVERY connected node!) */}
              {preset.pBridges.map((br, idx) => {
                const yLane = br.lane === 0 ? yPdiff + 26 : yPdiff - 28;
                const xs = br.nodes.map((k) => nodeXs[k]);
                const xMin = Math.min(...xs);
                const xMax = Math.max(...xs);
                return (
                  <g key={`pb-${idx}`}>
                    <line x1={xMin} y1={yLane} x2={xMax} y2={yLane} stroke="#60a5fa" strokeWidth="2.2" />
                    {xs.map((xPos, j) => (
                      <g key={j}>
                        <line x1={xPos} y1={yPdiff} x2={xPos} y2={yLane} stroke="#60a5fa" strokeWidth="2.2" />
                        <rect x={xPos - 4} y={yPdiff - 4} width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />
                      </g>
                    ))}
                  </g>
                );
              })}

              {/* PDN Metal Bridges (with explicit contact squares on EVERY connected node!) */}
              {preset.nBridges.map((br, idx) => {
                const yLane = br.lane === 0 ? yNdiff + 28 : yNdiff - 22;
                const xs = br.nodes.map((k) => nodeXs[k]);
                const xMin = Math.min(...xs);
                const xMax = Math.max(...xs);
                return (
                  <g key={`nb-${idx}`}>
                    <line x1={xMin} y1={yLane} x2={xMax} y2={yLane} stroke="#60a5fa" strokeWidth="2.2" />
                    {xs.map((xPos, j) => (
                      <g key={j}>
                        <line x1={xPos} y1={yNdiff} x2={xPos} y2={yLane} stroke="#60a5fa" strokeWidth="2.2" />
                        <rect x={xPos - 4} y={yNdiff - 4} width="8" height="8" fill="#0f172a" stroke="#fff" strokeWidth="1.2" />
                      </g>
                    ))}
                  </g>
                );
              })}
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
