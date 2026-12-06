import React, { useState } from 'react';
import { motion } from 'framer-motion';

const GATE_ALPHAS = [
  { name: 'XOR2', alpha: 0.25, desc: 'p0=0.5, p1=0.5 → α=0.25' },
  { name: 'NOR2 / NAND2', alpha: 0.1875, desc: 'p0=0.75, p1=0.25 → α=0.1875' },
  { name: 'Random Logic', alpha: 0.1, desc: '典型随机逻辑平均 α=0.10' },
  { name: 'Clock Net', alpha: 1.0, desc: '每周期必翻转一次 → α=1.0' },
];

export const PowerScalingLab: React.FC = () => {
  const [vdd, setVdd] = useState(1.2);
  const [vt, setVt] = useState(0.35);
  const [alpha, setAlpha] = useState(0.25);
  const [freqMhz, setFreqMhz] = useState(500);
  const [capFf, setCapFf] = useState(50);

  // Dynamic Power in uW: alpha * C(fF -> 1e-15) * Vdd^2 * f(MHz -> 1e6) * 1e6(to uW)
  const pDyn = alpha * capFf * 1e-15 * vdd * vdd * freqMhz * 1e6 * 1e6; // uW

  // Short-circuit power (~10% scaling with (Vdd - 2Vt)^3 if Vdd > 2Vt)
  const scFactor = vdd > 2 * vt ? Math.pow((vdd - 2 * vt) / Math.max(0.2, 1.2 - 0.7), 2) : 0;
  const pSc = pDyn * 0.12 * scFactor;

  // Subthreshold leakage: exponential in -Vt / (n * vT), n*vT ≈ 0.038 V
  const nVt = 0.038;
  const iLeakRef = 1.8; // uA at Vt=0.35V (scaled for demonstration of chip block)
  const iLeak = iLeakRef * Math.exp((0.35 - vt) / nVt);
  const pStatic = Math.min(200, iLeak * vdd); // uW

  const pTotal = pDyn + pSc + pStatic;
  const dynPct = (pDyn / Math.max(1e-6, pTotal)) * 100;
  const scPct = (pSc / Math.max(1e-6, pTotal)) * 100;
  const statPct = (pStatic / Math.max(1e-6, pTotal)) * 100;

  // Proportional scaling demo (Exam Exercise 5.2!)
  const applyScalePreset = (factor: number) => {
    setVdd(Number((1.2 * factor).toFixed(2)));
    setVt(Number((0.35 * factor).toFixed(3)));
  };

  return (
    <div className="space-y-4">
      {/* Gate Activity Presets + Exercise 5.2 Quick Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {GATE_ALPHAS.map((g) => (
            <button
              key={g.name}
              type="button"
              onClick={() => setAlpha(g.alpha)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-tech border cursor-pointer transition-all ${
                Math.abs(alpha - g.alpha) < 0.001
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {g.name} (α={g.alpha})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-[var(--text-muted)]">Ex 5.2 等比例缩降:</span>
          {[
            { lbl: '1.0× (基准)', f: 1.0 },
            { lbl: '0.8×', f: 0.8 },
            { lbl: '0.65× (看漏电暴涨!)', f: 0.65 },
          ].map((p) => (
            <button
              key={p.lbl}
              type="button"
              onClick={() => applyScalePreset(p.f)}
              className="px-2 py-1 rounded-lg text-[11px] font-medium border border-[var(--accent-copper)]/40 bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] cursor-pointer hover:opacity-85"
            >
              {p.lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Live Stacked Breakdown Bar */}
      <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="text-xs font-mono-tech text-[var(--text-muted)]">
            TOTAL POWER = P_dyn + P_sc + P_static
          </div>
          <div className="font-mono-tech text-lg font-bold text-[var(--text-primary)]">
            {pTotal.toFixed(2)} μW
          </div>
        </div>

        <div className="h-7 rounded-xl overflow-hidden flex bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <motion.div
            animate={{ width: `${dynPct}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="bg-teal-500 h-full flex items-center justify-center text-[10px] font-mono-tech font-bold text-white overflow-hidden"
          >
            {dynPct > 14 && `Dyn ${dynPct.toFixed(0)}%`}
          </motion.div>
          <motion.div
            animate={{ width: `${scPct}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="bg-amber-500 h-full flex items-center justify-center text-[10px] font-mono-tech font-bold text-white overflow-hidden"
          >
            {scPct > 12 && `SC ${scPct.toFixed(0)}%`}
          </motion.div>
          <motion.div
            animate={{ width: `${statPct}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="bg-rose-500 h-full flex items-center justify-center text-[10px] font-mono-tech font-bold text-white overflow-hidden"
          >
            {statPct > 14 && `Leak ${statPct.toFixed(0)}%`}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono-tech">
          <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-teal-500/30">
            <div className="text-teal-600 dark:text-teal-400 font-semibold">动态开关功耗 P_dyn</div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-0.5">{pDyn.toFixed(2)} μW</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">∝ α · C_L · V_DD² · f（随 V_DD 平方下降）</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-amber-500/30">
            <div className="text-amber-600 dark:text-amber-400 font-semibold">短路直通功耗 P_sc</div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-0.5">{pSc.toFixed(2)} μW</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">仅在 V_tn &lt; V_in &lt; V_DD - |V_tp| 时存在</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-rose-500/30">
            <div className="text-rose-600 dark:text-rose-400 font-semibold">静态漏电功耗 P_static</div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-0.5">{pStatic.toFixed(2)} μW</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">∝ V_DD · exp(-V_t / nV_T)（V_t 降低则指数暴涨!）</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
        {[
          { label: '电源电压 V_DD (V)', v: vdd, min: 0.6, max: 2.5, step: 0.05, set: setVdd, fmt: (x: number) => `${x.toFixed(2)} V` },
          { label: '阈值电压 V_t (V)', v: vt, min: 0.18, max: 0.55, step: 0.01, set: setVt, fmt: (x: number) => `${x.toFixed(2)} V` },
          { label: '活动因子 α', v: alpha, min: 0.05, max: 1.0, step: 0.01, set: setAlpha, fmt: (x: number) => x.toFixed(2) },
          { label: '时钟频率 f (MHz)', v: freqMhz, min: 50, max: 2000, step: 50, set: setFreqMhz, fmt: (x: number) => `${x} MHz` },
          { label: '负载电容 C_L (fF)', v: capFf, min: 10, max: 200, step: 5, set: setCapFf, fmt: (x: number) => `${x} fF` },
        ].map((c) => (
          <label key={c.label} className="block space-y-1">
            <div className="flex justify-between text-[11px] font-mono-tech">
              <span className="text-[var(--text-secondary)]">{c.label}</span>
              <span className="font-bold text-[var(--accent-primary)]">{c.fmt(c.v)}</span>
            </div>
            <input type="range" min={c.min} max={c.max} step={c.step} value={c.v} onChange={(e) => c.set(Number(e.target.value))} className="w-full studio-slider" />
          </label>
        ))}
      </div>
    </div>
  );
};
