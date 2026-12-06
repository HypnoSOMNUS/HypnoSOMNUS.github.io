import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles, RotateCcw } from 'lucide-react';
import { MicroCheck } from '../types/course';
import { RichText } from './MathBlock';

export const RecallQuizBlock: React.FC<{ check: MicroCheck; title?: string }> = ({
  check,
  title = '即时记忆自测 · Active Recall',
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === check.correctIndex;

  return (
    <div className="studio-card rounded-2xl p-5 border-t-2 border-t-[var(--accent-primary)]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          {title}
        </div>
        {isAnswered && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            重做
          </button>
        )}
      </div>

      <p className="text-sm sm:text-[15px] font-medium text-[var(--text-primary)] mb-3.5 leading-relaxed">
        <RichText text={check.question} />
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {check.options.map((opt, idx) => {
          let stateClasses =
            'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)] text-[var(--text-primary)]';
          if (isAnswered) {
            if (idx === check.correctIndex) {
              stateClasses =
                'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-medium';
            } else if (idx === selected) {
              stateClasses =
                'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300';
            } else {
              stateClasses =
                'border-[var(--border-subtle)] opacity-55 text-[var(--text-muted)]';
            }
          }

          return (
            <motion.button
              key={idx}
              type="button"
              whileTap={!isAnswered ? { scale: 0.985 } : undefined}
              onClick={() => !isAnswered && setSelected(idx)}
              className={`flex items-start gap-2.5 text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${stateClasses}`}
            >
              <span className="font-mono-tech text-xs mt-0.5 px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-secondary)] shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="leading-snug flex-1">
                <RichText text={opt} />
              </span>
              {isAnswered && idx === check.correctIndex && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              )}
              {isAnswered && idx === selected && idx !== check.correctIndex && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-3.5 p-3.5 rounded-xl text-sm leading-relaxed border ${
              isCorrect
                ? 'bg-emerald-500/8 border-emerald-500/30 text-[var(--text-secondary)]'
                : 'bg-amber-500/10 border-amber-500/30 text-[var(--text-secondary)]'
            }`}
          >
            <span className={`font-semibold mr-1.5 ${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {isCorrect ? '回答正确！' : '思路提示：'}
            </span>
            <RichText text={check.explanation} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
