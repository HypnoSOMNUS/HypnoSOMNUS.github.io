import React, { useState } from 'react';
import { Eye, EyeOff, Sigma, Star, Search } from 'lucide-react';
import { VLSI_FORMULAS } from '../data/vlsi';
import { useStudy } from '../context/StudyContext';
import { MathFormula, RichText } from '../components/MathBlock';

export const FormulaSheetPage: React.FC = () => {
  const { clozeMode, toggleClozeMode } = useStudy();
  const [part, setPart] = useState<'all' | 'digital' | 'analog'>('all');
  const [query, setQuery] = useState('');

  const filtered = VLSI_FORMULAS.filter((f) => {
    if (part !== 'all' && f.part !== part) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return `${f.name} ${f.category} ${f.memoryTip} ${f.condition || ''}`.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Global Cloze Switch */}
      <div className="studio-card rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-primary)] font-semibold flex items-center gap-1.5">
            <Sigma className="w-3.5 h-3.5" />
            EXAM-EVE FORMULA WALL · BLUR-TO-RECALL
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1 m-0">
            VLSI 期末考前核心公式墙
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 mb-0">
            精选 20 组数字与模拟必背公式。点击右侧按钮开启<strong>背诵遮罩模式</strong>：等号右边自动模糊，脑中先推导再悬停或点击核对！
          </p>
        </div>

        <button
          type="button"
          onClick={toggleClozeMode}
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold border transition-all cursor-pointer shrink-0 ${
            clozeMode
              ? 'bg-[var(--accent-copper)] text-white border-[var(--accent-copper)] shadow-md'
              : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--accent-copper)]'
          }`}
        >
          {clozeMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {clozeMode ? '背诵遮罩已开启（悬停/点击揭晓）' : '开启背诵遮罩模式 (Blur-to-Recall)'}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {(
            [
              ['all', `全部 (${VLSI_FORMULAS.length})`],
              ['digital', 'Digital CMOS'],
              ['analog', 'Analog CMOS'],
            ] as const
          ).map(([v, lbl]) => (
            <button
              key={v}
              type="button"
              onClick={() => setPart(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                part === v
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="过滤公式：如 Miller、Body、Logical..."
            className="flex-1 bg-transparent outline-none text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      {/* Formula Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((f) => (
          <div
            key={f.id}
            className="studio-card rounded-2xl p-5 flex flex-col justify-between space-y-3 hover:border-[var(--border-strong)] transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10.5px] font-mono-tech font-semibold ${
                      f.part === 'digital'
                        ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]'
                    }`}
                  >
                    {f.category}
                  </span>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{f.name}</span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500 shrink-0" title="考频星级">
                  {Array.from({ length: f.examFreq }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-500" />
                  ))}
                </div>
              </div>

              {/* Formula expression with LHS visible and RHS blurred when clozeMode=true */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-x-auto flex items-center gap-2 flex-wrap">
                <MathFormula latex={f.lhs} />
                <MathFormula latex={f.rhs} cloze={clozeMode} />
              </div>

              {f.condition && (
                <div className="text-[11.5px] font-mono-tech text-[var(--text-muted)]">
                  适用条件：{f.condition}
                </div>
              )}
            </div>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
              <strong className="text-[var(--accent-copper)]">助记口诀：</strong>
              <RichText text={f.memoryTip} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
