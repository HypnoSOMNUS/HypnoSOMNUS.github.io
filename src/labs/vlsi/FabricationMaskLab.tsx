import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Layers, CheckCircle2 } from 'lucide-react';

type MaskKey = 'nwell' | 'poly' | 'ndiff' | 'pdiff' | 'contact' | 'metal';

const MASKS: {
  key: MaskKey;
  examNum: number;
  label: string;
  zh: string;
  color: string;
  desc: string;
}[] = [
  {
    key: 'nwell',
    examNum: 1,
    label: 'N-well',
    zh: 'N 阱掩膜',
    color: '#eab308',
    desc: '在 p-substrate 右侧注入 n 型杂质形成 N-well，用来容纳 PMOS 器件。',
  },
  {
    key: 'poly',
    examNum: 2,
    label: 'Polysilicon',
    zh: '多晶硅栅极',
    color: '#ef4444',
    desc: '同时跨过 NMOS 与 PMOS 有源区，构成反相器共同输入端 A 的栅极（自对准工艺核心）。',
  },
  {
    key: 'ndiff',
    examNum: 3,
    label: 'n+ Diffusion',
    zh: 'n+ 扩散区',
    color: '#10b981',
    desc: '定义 NMOS 的源/漏区，以及 N-well 右侧的 well tap（n+ 欧姆接触，接 VDD 防闩锁）。',
  },
  {
    key: 'pdiff',
    examNum: 4,
    label: 'p+ Diffusion',
    zh: 'p+ 扩散区',
    color: '#f97316',
    desc: '定义 PMOS 的源/漏区，以及 p-substrate 左侧的 substrate tap（p+ 接触，接 GND）。',
  },
  {
    key: 'contact',
    examNum: 5,
    label: 'Contact',
    zh: '接触孔',
    color: '#64748b',
    desc: '在绝缘氧化层上刻蚀出通孔，让上层金属向下连接到扩散区和多晶硅栅极。',
  },
  {
    key: 'metal',
    examNum: 6,
    label: 'Metal 1',
    zh: '金属互连层',
    color: '#3b82f6',
    desc: '布置左侧 GND 电源轨、中间输出端 Y 互连线以及右侧 VDD 电源轨。',
  },
];

const FAB_STEPS = [
  {
    title: 'Step 1 · p-Substrate & SiO₂ 准备',
    tag: 'Oxidation',
    detail: '在轻掺杂 p 型硅衬底表面热生长初始氧化层，作为后续光刻掩蔽保护层。',
  },
  {
    title: 'Step 2 · N-well 离子注入与推进',
    tag: 'N-well Implant',
    detail: '通过光刻胶开窗，向右侧区域注入磷/砷离子并高温退火扩散，形成容纳 PMOS 的 N-well。',
  },
  {
    title: 'Step 3 · 场氧 FOX 与 Channel-Stop 注入',
    tag: 'Exam Q1-5 必考',
    detail:
      '在器件之间生长厚场氧 (Field Oxide, FOX)，并在其下方进行 Channel-Stop 注入（NMOS 侧注硼 B，PMOS 侧注磷 P），将寄生场区阈值电压抬高至超过 VDD，彻底隔离相邻 MOS 管！',
  },
  {
    title: 'Step 4 · 栅氧生长与 Threshold-Adjust 注入',
    tag: 'Exam Q1-5 必考',
    detail:
      '生长极薄高质量栅氧 (Gate Oxide) 后进行阈值调节注入：天然阈值通常偏负 (VTHN≈0, VTHP≈-1V)，浅表面离子注入使 NMOS 与 PMOS 的阈值电压向正方向精准校准。',
  },
  {
    title: 'Step 5 · 多晶硅栅极 & 自对准 n+/p+ 注入',
    tag: 'Self-Aligned Gate',
    detail:
      '淀积并刻蚀多晶硅 (Poly) 栅极；直接以 Poly 作为硬掩膜分别注入 n+ 与 p+ 源漏区及衬底/阱接触 (Substrate Tap 接 GND, Well Tap 接 VDD)，防止衬底-源漏 PN 结正偏！',
  },
  {
    title: 'Step 6 · 接触孔刻蚀与 Metal 1 金属化',
    tag: 'Metallization',
    detail:
      '淀积层间介质、刻蚀 Contact 窗口并溅射金属铝/铜形成 GND、输出 Y 与 VDD 互连线，一颗完整 CMOS 反相器诞生。',
  },
];

export const FabricationMaskLab: React.FC = () => {
  const [mode, setMode] = useState<'masks' | 'process'>('masks');
  const [activeMasks, setActiveMasks] = useState<Record<MaskKey, boolean>>({
    nwell: true,
    poly: true,
    ndiff: true,
    pdiff: true,
    contact: true,
    metal: true,
  });
  const [focusedMask, setFocusedMask] = useState<MaskKey | null>(null);
  const [fabStep, setFabStep] = useState(5);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || mode !== 'process') return;
    const timer = window.setInterval(() => {
      setFabStep((prev) => {
        if (prev >= FAB_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [playing, mode]);

  const toggleMask = (k: MaskKey) => {
    setActiveMasks((prev) => ({ ...prev, [k]: !prev[k] }));
    setFocusedMask(k);
  };

  const showOnly = (k: MaskKey) => {
    setActiveMasks({
      nwell: k === 'nwell',
      poly: k === 'poly',
      ndiff: k === 'ndiff',
      pdiff: k === 'pdiff',
      contact: k === 'contact',
      metal: k === 'metal',
    });
    setFocusedMask(k);
  };

  const showAll = () => {
    setActiveMasks({
      nwell: true,
      poly: true,
      ndiff: true,
      pdiff: true,
      contact: true,
      metal: true,
    });
    setFocusedMask(null);
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => {
              setMode('masks');
              setPlaying(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              mode === 'masks'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            6 层掩膜对应关系 (Q1-4)
          </button>
          <button
            type="button"
            onClick={() => setMode('process')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              mode === 'process'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            CMOS 工艺流程动画 (Q1-5)
          </button>
        </div>

        {mode === 'masks' ? (
          <button
            type="button"
            onClick={showAll}
            className="text-xs font-mono-tech px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-secondary)] cursor-pointer"
          >
            显示全部 6 层
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (fabStep >= FAB_STEPS.length - 1) setFabStep(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? '暂停' : '自动演示'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setFabStep(0);
              }}
              className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              title="重置到第一步"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {mode === 'masks' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* SVG Cross-section + Top-down Layout */}
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5 flex justify-between">
                <span>CROSS-SECTION VIEW · CMOS 反相器剖面图</span>
                <span>Tap 保护：p-sub → GND | n-well → VDD</span>
              </div>
              <svg viewBox="0 0 640 205" className="w-full h-auto select-none">
                {/* p-substrate */}
                <rect x="20" y="95" width="600" height="95" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="155" y="176" fill="var(--text-muted)" fontSize="12" fontFamily="JetBrains Mono">p-substrate (Body → GND)</text>

                {/* N-well */}
                <motion.rect
                  x="335"
                  y="95"
                  width="270"
                  height="64"
                  rx="10"
                  fill="#eab308"
                  fillOpacity={activeMasks.nwell ? 0.25 : 0.03}
                  stroke="#eab308"
                  strokeWidth={focusedMask === 'nwell' ? 3 : 1.5}
                  strokeDasharray={activeMasks.nwell ? 'none' : '4 4'}
                  animate={{ opacity: activeMasks.nwell ? 1 : 0.2 }}
                />
                {activeMasks.nwell && (
                  <text x="442" y="149" fill="#b45309" className="dark:fill-amber-300" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono">
                    n-well (→ VDD)
                  </text>
                )}

                {/* Oxide layer */}
                <rect x="20" y="76" width="600" height="19" fill="var(--border-subtle)" fillOpacity="0.45" />

                {/* p+ diffusion: substrate tap + PMOS S/D */}
                <motion.g animate={{ opacity: activeMasks.pdiff ? 1 : 0.1 }}>
                  <rect x="44" y="95" width="48" height="28" rx="4" fill="#f97316" fillOpacity="0.85" />
                  <text x="58" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">p+</text>
                  <rect x="360" y="95" width="52" height="28" rx="4" fill="#f97316" fillOpacity="0.85" />
                  <text x="376" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">p+</text>
                  <rect x="466" y="95" width="52" height="28" rx="4" fill="#f97316" fillOpacity="0.85" />
                  <text x="482" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">p+</text>
                </motion.g>

                {/* n+ diffusion: NMOS S/D + well tap */}
                <motion.g animate={{ opacity: activeMasks.ndiff ? 1 : 0.1 }}>
                  <rect x="108" y="95" width="52" height="28" rx="4" fill="#10b981" fillOpacity="0.88" />
                  <text x="124" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">n+</text>
                  <rect x="214" y="95" width="52" height="28" rx="4" fill="#10b981" fillOpacity="0.88" />
                  <text x="230" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">n+</text>
                  <rect x="536" y="95" width="48" height="28" rx="4" fill="#10b981" fillOpacity="0.88" />
                  <text x="550" y="113" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">n+</text>
                </motion.g>

                {/* Poly gates */}
                <motion.g animate={{ opacity: activeMasks.poly ? 1 : 0.1 }}>
                  <rect x="163" y="62" width="48" height="24" rx="2" fill="#ef4444" />
                  <rect x="415" y="62" width="48" height="24" rx="2" fill="#ef4444" />
                  {/* Gate bridge wire label A */}
                  <path d="M 187 62 L 187 24 L 439 24 L 439 62" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="4 3" />
                  <circle cx="313" cy="24" r="10" fill="#ef4444" />
                  <text x="309" y="28" fill="#fff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">A</text>
                </motion.g>

                {/* Contacts */}
                <motion.g animate={{ opacity: activeMasks.contact ? 1 : 0.08 }}>
                  {[68, 134, 240, 386, 492, 560].map((cx) => (
                    <rect key={cx} x={cx - 5} y="54" width="10" height="41" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
                  ))}
                </motion.g>

                {/* Metal 1 */}
                <motion.g animate={{ opacity: activeMasks.metal ? 1 : 0.08 }}>
                  {/* GND metal */}
                  <rect x="34" y="42" width="120" height="14" rx="3" fill="#3b82f6" />
                  <text x="76" y="34" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">GND</text>
                  {/* Output Y metal */}
                  <rect x="224" y="42" width="180" height="14" rx="3" fill="#3b82f6" />
                  <text x="308" y="37" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">Y</text>
                  {/* VDD metal */}
                  <rect x="476" y="42" width="118" height="14" rx="3" fill="#3b82f6" />
                  <text x="520" y="34" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>
                </motion.g>

                {/* Tap annotations */}
                <text x="38" y="138" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">sub tap</text>
                <text x="165" y="138" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono">NMOS</text>
                <text x="418" y="138" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono">PMOS</text>
                <text x="534" y="138" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">well tap</text>
              </svg>
            </div>

            {/* Top-down vertical mask stack view */}
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-1.5">
                TOP-DOWN MASK OVERLAY · 俯视版图叠层（对应 Q1-4 题图）
              </div>
              <svg viewBox="0 0 640 120" className="w-full h-auto select-none">
                <rect x="20" y="10" width="600" height="100" rx="8" fill="var(--bg-subtle)" fillOpacity="0.45" stroke="var(--border-subtle)" />
                {/* (1) N-well */}
                <motion.rect
                  x="335" y="16" width="270" height="88" rx="6"
                  fill="#eab308" fillOpacity={activeMasks.nwell ? 0.22 : 0}
                  stroke="#eab308" strokeWidth="1.5" strokeDasharray="5 3"
                  animate={{ opacity: activeMasks.nwell ? 1 : 0.05 }}
                />
                {/* (3) n+ diff */}
                <motion.g animate={{ opacity: activeMasks.ndiff ? 0.85 : 0.05 }}>
                  <rect x="108" y="38" width="158" height="44" rx="4" fill="#10b981" />
                  <rect x="536" y="42" width="48" height="36" rx="4" fill="#10b981" />
                </motion.g>
                {/* (4) p+ diff */}
                <motion.g animate={{ opacity: activeMasks.pdiff ? 0.85 : 0.05 }}>
                  <rect x="44" y="42" width="48" height="36" rx="4" fill="#f97316" />
                  <rect x="360" y="38" width="158" height="44" rx="4" fill="#f97316" />
                </motion.g>
                {/* (2) Poly */}
                <motion.path
                  d="M 187 92 L 187 24 L 439 24 L 439 92"
                  fill="none" stroke="#ef4444" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round"
                  animate={{ opacity: activeMasks.poly ? 0.9 : 0.05 }}
                />
                {/* (6) Metal 1 */}
                <motion.g animate={{ opacity: activeMasks.metal ? 0.65 : 0.05 }}>
                  <rect x="34" y="20" width="22" height="80" rx="3" fill="#3b82f6" />
                  <rect x="44" y="52" width="106" height="16" rx="2" fill="#3b82f6" />
                  <rect x="228" y="52" width="172" height="16" rx="2" fill="#3b82f6" />
                  <rect x="480" y="52" width="104" height="16" rx="2" fill="#3b82f6" />
                  <rect x="580" y="20" width="22" height="80" rx="3" fill="#3b82f6" />
                </motion.g>
                {/* (5) Contacts */}
                <motion.g animate={{ opacity: activeMasks.contact ? 1 : 0.05 }}>
                  {[68, 134, 240, 386, 492, 560].map((cx) => (
                    <rect key={cx} x={cx - 6} y="54" width="12" height="12" rx="1.5" fill="#1e293b" stroke="#fff" strokeWidth="1.5" />
                  ))}
                </motion.g>
              </svg>
            </div>
          </div>

          {/* Mask Controls */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1.5 mb-1">
              <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              点击切换掩膜层（双击“单看”）
            </div>
            {MASKS.map((m) => {
              const on = activeMasks[m.key];
              return (
                <div
                  key={m.key}
                  onClick={() => toggleMask(m.key)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    on
                      ? 'bg-[var(--bg-surface)] border-[var(--border-strong)]'
                      : 'bg-[var(--bg-subtle)]/40 border-[var(--border-subtle)] opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span className="font-mono-tech text-xs font-bold text-[var(--text-muted)]">
                        ({m.examNum})
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {m.label}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{m.zh}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showOnly(m.key);
                      }}
                      className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-primary)] text-[var(--text-muted)] cursor-pointer"
                    >
                      单看
                    </button>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-snug mb-0">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Fabrication Process Animated Stepper */
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5">
            {FAB_STEPS.map((st, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setFabStep(idx);
                }}
                className={`px-2 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                  fabStep === idx
                    ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--text-primary)]'
                    : idx < fabStep
                      ? 'border-emerald-500/40 bg-emerald-500/8 text-[var(--text-secondary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono-tech">
                  <span>STEP {idx + 1}</span>
                  {idx < fabStep && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                </div>
                <div className="text-[11px] font-semibold truncate mt-0.5">{st.tag}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <svg viewBox="0 0 640 190" className="w-full h-auto">
              {/* Wafer base */}
              <rect x="20" y="95" width="600" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="275" y="164" fill="var(--text-muted)" fontSize="12" fontFamily="JetBrains Mono">p-substrate</text>

              {/* Step >= 1: N-well */}
              {fabStep >= 1 && (
                <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                  <rect x="355" y="95" width="245" height="54" rx="10" fill="#eab308" fillOpacity="0.28" stroke="#eab308" strokeWidth="1.5" />
                  <text x="452" y="139" fill="#b45309" className="dark:fill-amber-300" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono">n-well</text>
                </motion.g>
              )}

              {/* Step === 1: Ion shower */}
              {fabStep === 1 && (
                <g stroke="#eab308" strokeWidth="2">
                  {[390, 430, 470, 510, 550].map((x) => (
                    <motion.line
                      key={x}
                      x1={x} y1="24" x2={x} y2="88"
                      strokeDasharray="6 4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    />
                  ))}
                  <text x="408" y="18" fill="#eab308" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">N-type Implant (P/As)</text>
                </g>
              )}

              {/* Step >= 2: FOX + Channel Stop */}
              {fabStep >= 2 && (
                <motion.g initial={{ scaleX: 0.4, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}>
                  {/* Channel stop dots beneath FOX */}
                  <rect x="285" y="103" width="76" height="10" rx="5" fill="#8b5cf6" fillOpacity="0.45" />
                  <text x="268" y="128" fill="#7c3aed" className="dark:fill-violet-300" fontSize="9.5" fontFamily="JetBrains Mono">Channel-Stop</text>
                  {/* Thick FOX bird's beak */}
                  <ellipse cx="323" cy="95" rx="38" ry="13" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
                  <text x="311" y="99" fill="#fff" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">FOX</text>
                </motion.g>
              )}

              {/* Step >= 3: Thin gate oxide + Vt adjust */}
              {fabStep >= 3 && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <rect x="140" y="90" width="90" height="5" fill="#38bdf8" />
                  <rect x="410" y="90" width="90" height="5" fill="#38bdf8" />
                  {fabStep === 3 && (
                    <g>
                      {[160, 185, 210, 430, 455, 480].map((x) => (
                        <motion.line
                          key={x} x1={x} y1="30" x2={x} y2="87" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 4"
                          initial={{ y: -8, opacity: 0.4 }} animate={{ y: 4, opacity: 1 }} transition={{ duration: 0.6, repeat: Infinity }}
                        />
                      ))}
                      <text x="115" y="22" fill="#0891b2" className="dark:fill-cyan-300" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                        Threshold-Adjust Implant (校准 VTHN / VTHP)
                      </text>
                    </g>
                  )}
                </motion.g>
              )}

              {/* Step >= 4: Poly + S/D implants */}
              {fabStep >= 4 && (
                <motion.g initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
                  <rect x="165" y="66" width="44" height="24" rx="2" fill="#ef4444" />
                  <text x="174" y="82" fill="#fff" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Poly</text>
                  <rect x="435" y="66" width="44" height="24" rx="2" fill="#ef4444" />
                  <text x="444" y="82" fill="#fff" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">Poly</text>

                  {/* n+ S/D + well tap */}
                  <rect x="115" y="95" width="48" height="22" rx="4" fill="#10b981" />
                  <text x="131" y="110" fill="#fff" fontSize="10" fontWeight="700">n+</text>
                  <rect x="211" y="95" width="48" height="22" rx="4" fill="#10b981" />
                  <text x="227" y="110" fill="#fff" fontSize="10" fontWeight="700">n+</text>
                  <rect x="542" y="95" width="42" height="22" rx="4" fill="#10b981" />
                  <text x="556" y="110" fill="#fff" fontSize="10" fontWeight="700">n+</text>

                  {/* p+ S/D + sub tap */}
                  <rect x="54" y="95" width="42" height="22" rx="4" fill="#f97316" />
                  <text x="68" y="110" fill="#fff" fontSize="10" fontWeight="700">p+</text>
                  <rect x="385" y="95" width="48" height="22" rx="4" fill="#f97316" />
                  <text x="401" y="110" fill="#fff" fontSize="10" fontWeight="700">p+</text>
                  <rect x="481" y="95" width="48" height="22" rx="4" fill="#f97316" />
                  <text x="497" y="110" fill="#fff" fontSize="10" fontWeight="700">p+</text>
                </motion.g>
              )}

              {/* Step >= 5: Contacts + Metal */}
              {fabStep >= 5 && (
                <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                  {[75, 139, 235, 409, 505, 563].map((cx) => (
                    <rect key={cx} x={cx - 4} y="52" width="8" height="43" fill="#475569" />
                  ))}
                  <rect x="48" y="40" width="110" height="13" rx="3" fill="#3b82f6" />
                  <text x="88" y="33" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">GND</text>
                  <rect x="220" y="40" width="204" height="13" rx="3" fill="#3b82f6" />
                  <text x="317" y="33" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">OUT (Y)</text>
                  <rect x="490" y="40" width="94" height="13" rx="3" fill="#3b82f6" />
                  <text x="524" y="33" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">VDD</text>
                </motion.g>
              )}
            </svg>

            <div className="mt-3 p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {FAB_STEPS[fabStep].title}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed mb-0">
                {FAB_STEPS[fabStep].detail}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
