import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

interface GateOption {
  id: string;
  label: string;
  g: number;
  p: number;
}

const GATE_LIB: GateOption[] = [
  { id: 'INV', label: 'INV', g: 1, p: 1 },
  { id: 'NAND2', label: 'NAND2', g: 4 / 3, p: 2 },
  { id: 'NAND3', label: 'NAND3', g: 5 / 3, p: 3 },
  { id: 'NAND4', label: 'NAND4', g: 6 / 3, p: 4 },
  { id: 'NOR2', label: 'NOR2', g: 5 / 3, p: 2 },
  { id: 'NOR3', label: 'NOR3', g: 7 / 3, p: 3 },
  { id: 'NOR4', label: 'NOR4', g: 9 / 3, p: 4 },
  { id: 'XOR2', label: 'XOR/XNOR2', g: 4, p: 4 },
];

const PRESETS = [
  {
    name: 'Review p28 (a): NAND2 → INV',
    stages: ['NAND2', 'INV'],
    H: 6,
    B: 1,
    cin: 1,
  },
  {
    name: 'Review p28 (b): INV → NOR2',
    stages: ['INV', 'NOR2'],
    H: 6,
    B: 1,
    cin: 1,
  },
  {
    name: 'Exam Q2-4: 16-bit 比较器',
    stages: ['XOR2', 'NOR4', 'NAND4', 'NOR2'],
    H: 1,
    B: 16,
    cin: 10,
  },
  {
    name: 'HW Q12 (b): NAND3 → NOR2',
    stages: ['NAND3', 'NOR2'],
    H: 5,
    B: 1,
    cin: 1,
  },
];

export const LogicalEffortLab: React.FC = () => {
  const [tab, setTab] = useState<'le' | 'elmore'>('le');

  // Logical effort state
  const [stages, setStages] = useState<string[]>(['NAND2', 'INV']);
  const [H, setH] = useState(6);
  const [B, setB] = useState(1);
  const [cin, setCin] = useState(1);

  // Elmore NOR2 state (Review p26-27)
  const [rp, setRp] = useState(2); // kOhm
  const [rn, setRn] = useState(1); // kOhm
  const [coutF, setCoutF] = useState(8); // fF
  const [cxF, setCxF] = useState(2); // fF

  const analysis = useMemo(() => {
    const objs = stages.map((id) => GATE_LIB.find((g) => g.id === id) || GATE_LIB[0]);
    const N = objs.length;
    const G = objs.reduce((acc, g) => acc * g.g, 1);
    const P = objs.reduce((acc, g) => acc + g.p, 0);
    const F = G * B * H;
    const fHat = Math.pow(F, 1 / N);
    const D = N * fHat + P;
    const fo4 = D / 5;
    const bestN = Math.max(1, Math.round(Math.log(Math.max(1.2, F)) / Math.log(4)));

    // Backward sizing: Cin_i = g_i * Cout_i / fHat (approximate assuming branch at last stage or distributed)
    const sizes: number[] = new Array(N).fill(0);
    let nextC = cin * H;
    for (let i = N - 1; i >= 0; i--) {
      const bLocal = i === N - 2 && B > 1 ? B : 1;
      const ci = (objs[i].g * nextC * bLocal) / fHat;
      sizes[i] = ci;
      nextC = ci;
    }

    // Delay curve across N=1..8 for same F (assuming adding inverters adds p=1 each)
    const nCurve = Array.from({ length: 8 }, (_, idx) => {
      const nVal = idx + 1;
      const extraInv = Math.max(0, nVal - N);
      const dVal = nVal * Math.pow(F, 1 / nVal) + P + extraInv;
      return { n: nVal, d: dVal };
    });

    return { objs, N, G, P, F, fHat, D, fo4, bestN, sizes, nCurve };
  }, [stages, H, B, cin]);

  // Elmore calculations for 2-input NOR (Review p26-27)
  // Worst-case rising: 2 PMOS in series => tau_r = 2*Rp*Cout + Rp*Cx
  const tauRise = 2 * rp * coutF + rp * cxF; // ps (kOhm * fF = ps)
  const trRise = 2.2 * tauRise;
  const tpdr = Math.LN2 * tauRise;
  // Worst-case falling: 1 NMOS conducting => tau_f = Rn * Cout
  const tauFall = rn * coutF;
  const tfFall = 2.2 * tauFall;
  const tpdf = Math.LN2 * tauFall;

  const addStage = (id: string) => {
    if (stages.length < 6) setStages((s) => [...s, id]);
  };

  const removeStage = (idx: number) => {
    if (stages.length > 1) setStages((s) => s.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setTab('le')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'le'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          逻辑努力多级路径优化器 (Logical Effort)
        </button>
        <button
          type="button"
          onClick={() => setTab('elmore')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            tab === 'elmore'
              ? 'bg-[var(--bg-surface)] text-[var(--accent-copper)] shadow-xs'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          Elmore 延时与 NOR2 瞬态波形 (Review p26–27)
        </button>
      </div>

      {tab === 'le' ? (
        <div className="space-y-4">
          {/* Exam presets */}
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((pr) => (
              <button
                key={pr.name}
                type="button"
                onClick={() => {
                  setStages(pr.stages);
                  setH(pr.H);
                  setB(pr.B);
                  setCin(pr.cin);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] cursor-pointer transition-colors"
              >
                {pr.name}
              </button>
            ))}
          </div>

          {/* Interactive Stage Chain */}
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">逻辑链条（点击门可切换，或右侧添加）：</span>
              <div className="flex flex-wrap gap-1">
                {['INV', 'NAND2', 'NAND3', 'NOR2', 'NOR4'].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => addStage(id)}
                    className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] text-[11px] font-mono-tech text-[var(--text-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    {id}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <div className="px-2.5 py-2 rounded-lg bg-[var(--bg-subtle)] text-[11px] font-mono-tech shrink-0 text-center">
                <div className="text-[var(--text-muted)]">C_in</div>
                <div className="font-bold text-[var(--text-primary)]">{cin}C</div>
              </div>

              {analysis.objs.map((gate, i) => (
                <React.Fragment key={i}>
                  <div className="w-5 h-0.5 bg-[var(--accent-primary)] shrink-0" />
                  <motion.div
                    layout
                    className="relative min-w-[116px] p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shrink-0"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <select
                        value={stages[i]}
                        onChange={(e) => {
                          const next = [...stages];
                          next[i] = e.target.value;
                          setStages(next);
                        }}
                        className="text-xs font-mono-tech font-bold bg-transparent text-[var(--accent-primary)] outline-none cursor-pointer"
                      >
                        {GATE_LIB.map((opt) => (
                          <option key={opt.id} value={opt.id} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {stages.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeStage(i)}
                          className="text-[var(--text-muted)] hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">
                      g={gate.g.toFixed(2)} · p={gate.p}
                    </div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[var(--accent-copper)] mt-1">
                      Opt C_i ≈ {analysis.sizes[i].toFixed(2)}
                    </div>
                  </motion.div>
                </React.Fragment>
              ))}

              <div className="w-5 h-0.5 bg-[var(--accent-primary)] shrink-0" />
              <div className="px-2.5 py-2 rounded-lg bg-[var(--accent-copper-soft)] border border-[var(--accent-copper)]/40 text-[11px] font-mono-tech shrink-0 text-center">
                <div className="text-[var(--accent-copper)]">C_out</div>
                <div className="font-bold text-[var(--text-primary)]">{(cin * H).toFixed(0)}C</div>
              </div>
            </div>

            {/* Key metrics readout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-3">
              {[
                { k: 'Path G = ∏g', v: analysis.G.toFixed(2) },
                { k: 'Path F = GBH', v: analysis.F.toFixed(1) },
                { k: 'Opt f̂ = F^(1/N)', v: analysis.fHat.toFixed(2), hi: analysis.fHat > 5 || analysis.fHat < 2.2 },
                { k: 'Parasitic P', v: `${analysis.P}` },
                { k: 'Min Delay D', v: `${analysis.D.toFixed(2)} τ`, accent: true },
                { k: 'FO4 (= D/5)', v: `${analysis.fo4.toFixed(2)} FO4`, accent: true },
              ].map((m) => (
                <div
                  key={m.k}
                  className={`p-2.5 rounded-xl border text-center ${
                    m.accent
                      ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]/40'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
                  }`}
                >
                  <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">{m.k}</div>
                  <div className={`text-sm font-mono-tech font-bold mt-0.5 ${m.hi ? 'text-[var(--accent-copper)]' : 'text-[var(--text-primary)]'}`}>
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sliders + Stage count sensitivity bar chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 p-3.5 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2.5">
              <label className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span>电气努力 H = C_out / C_in</span>
                  <span className="font-bold text-[var(--accent-primary)]">{H}</span>
                </div>
                <input type="range" min={1} max={64} step={1} value={H} onChange={(e) => setH(Number(e.target.value))} className="w-full studio-slider" />
              </label>
              <label className="block">
                <div className="flex justify-between text-[11px] font-mono-tech mb-1">
                  <span>分支努力 B = ∏b_i</span>
                  <span className="font-bold text-[var(--accent-copper)]">{B}</span>
                </div>
                <input type="range" min={1} max={16} step={1} value={B} onChange={(e) => setB(Number(e.target.value))} className="w-full studio-slider" />
              </label>
              <div className="text-xs text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)] leading-relaxed">
                理论最佳级数 <strong className="font-mono-tech text-[var(--accent-primary)]">N* ≈ log₄(F) ≈ {analysis.bestN} 级</strong>（每级努力 f̂ ≈ 3.6–4 时最优）。
                {analysis.fHat > 5 && ' 当前 f̂ > 5 偏大，可在末端增加偶数个反相器缓冲级来加速！'}
              </div>
            </div>

            <div className="lg:col-span-7 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mb-2">
                总延时 D(N) 随级数 N 变化敏感度（F = {analysis.F.toFixed(1)} 固定）
              </div>
              <div className="flex items-end gap-2 h-28 pt-2">
                {analysis.nCurve.map((pt) => {
                  const maxD = Math.max(...analysis.nCurve.map((c) => c.d));
                  const pct = Math.min(100, (pt.d / maxD) * 100);
                  const isCurr = pt.n === analysis.N;
                  const isMin = pt.d === Math.min(...analysis.nCurve.map((c) => c.d));
                  return (
                    <div key={pt.n} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <span className="text-[9.5px] font-mono-tech text-[var(--text-muted)]">{pt.d.toFixed(1)}</span>
                      <motion.div
                        animate={{ height: `${Math.max(12, pct)}%` }}
                        className={`w-full rounded-t-md ${
                          isCurr
                            ? 'bg-[var(--accent-copper)]'
                            : isMin
                              ? 'bg-emerald-500'
                              : 'bg-[var(--accent-primary)]/45'
                        }`}
                      />
                      <span className={`text-[10px] font-mono-tech ${isCurr ? 'font-bold text-[var(--accent-copper)]' : 'text-[var(--text-secondary)]'}`}>
                        N={pt.n}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Elmore Delay NOR2 Waveform Simulator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-2">
              2-INPUT NOR GATE · RC 瞬态充放电波形 (t_pd = 0.69τ, t_r = 2.2τ)
            </div>
            <svg viewBox="0 0 400 190" className="w-full h-auto select-none">
              <line x1="40" y1="20" x2="40" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="40" y1="155" x2="380" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />

              {/* 10%, 50%, 90% guide lines */}
              {[
                { frac: 0.9, lbl: '0.9 VDD' },
                { frac: 0.5, lbl: '0.5 VDD' },
                { frac: 0.1, lbl: '0.1 VDD' },
              ].map((g) => {
                const y = 155 - g.frac * 125;
                return (
                  <g key={g.lbl}>
                    <line x1="40" y1={y} x2="375" y2={y} stroke="var(--border-subtle)" strokeDasharray="3 3" />
                    <text x="4" y={y + 3} fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono">{g.lbl}</text>
                  </g>
                );
              })}

              {/* Rising exponential 1 - exp(-t/tauRise) */}
              <path
                d={Array.from({ length: 60 }, (_, i) => {
                  const t = (i / 59) * 180; // ps
                  const x = 40 + (t / 180) * 335;
                  const y = 155 - (1 - Math.exp(-t / Math.max(1, tauRise))) * 125;
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}
                fill="none" stroke="var(--accent-copper)" strokeWidth="2.8"
              />

              {/* Falling exponential exp(-t/tauFall) */}
              <path
                d={Array.from({ length: 60 }, (_, i) => {
                  const t = (i / 59) * 180;
                  const x = 40 + (t / 180) * 335;
                  const y = 155 - Math.exp(-t / Math.max(1, tauFall)) * 125;
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}
                fill="none" stroke="var(--accent-primary)" strokeWidth="2.4" strokeDasharray="5 3"
              />

              <text x="235" y="42" fill="var(--accent-copper)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                Rising (2串联PMOS): t_r = {trRise.toFixed(1)} ps
              </text>
              <text x="235" y="138" fill="var(--accent-primary)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono">
                Falling (单NMOS): t_f = {tfFall.toFixed(1)} ps
              </text>
              <text x="330" y="176" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">Time (ps)</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono-tech space-y-1.5">
              <div className="font-bold text-[var(--accent-copper)]">Elmore 公式（对应 Review p26–27 真题）</div>
              <div>τ_rise = (2R_p)·C_out + R_p·C_x = <strong>{tauRise.toFixed(1)} ps</strong></div>
              <div>最坏上升时间 t_r = 2.2·τ_rise = <strong className="text-[var(--accent-copper)]">{trRise.toFixed(1)} ps</strong></div>
              <div>上升传播延时 t_pdr = ln(2)·τ_rise = <strong>{tpdr.toFixed(1)} ps</strong></div>
              <div>最坏下降传播延时 t_pdf = ln(2)·R_n·C_out = <strong>{tpdf.toFixed(1)} ps</strong></div>
            </div>

            <div className="p-3 rounded-xl bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
              {[
                { label: 'R_p (kΩ)', v: rp, min: 0.5, max: 5, step: 0.5, set: setRp },
                { label: 'R_n (kΩ)', v: rn, min: 0.5, max: 3, step: 0.5, set: setRn },
                { label: '输出电容 C_out (fF)', v: coutF, min: 2, max: 25, step: 1, set: setCoutF },
                { label: '串联中间节点 C_x (fF)', v: cxF, min: 0, max: 10, step: 1, set: setCxF },
              ].map((c) => (
                <label key={c.label} className="block">
                  <div className="flex justify-between text-[11px] font-mono-tech">
                    <span>{c.label}</span>
                    <span className="font-bold text-[var(--accent-primary)]">{c.v}</span>
                  </div>
                  <input type="range" min={c.min} max={c.max} step={c.step} value={c.v} onChange={(e) => c.set(Number(e.target.value))} className="w-full studio-slider" />
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
