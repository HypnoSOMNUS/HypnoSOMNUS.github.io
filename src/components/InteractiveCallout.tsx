import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, AlertTriangle, Lightbulb, ChevronDown, Sigma } from 'lucide-react';
import { CalloutBlock } from '../types/course';
import { MathFormula, RichText } from './MathBlock';

const CONFIG = {
  exam: {
    icon: Flame,
    badge: '高频考点',
    border: 'border-l-[var(--accent-copper)]',
    bg: 'bg-[var(--accent-copper-soft)]',
    text: 'text-[var(--accent-copper)]',
  },
  pitfall: {
    icon: AlertTriangle,
    badge: '易错避坑',
    border: 'border-l-[var(--accent-rose)]',
    bg: 'bg-rose-500/10',
    text: 'text-[var(--accent-rose)]',
  },
  intuition: {
    icon: Lightbulb,
    badge: '物理直觉',
    border: 'border-l-[var(--accent-primary)]',
    bg: 'bg-[var(--accent-primary-soft)]',
    text: 'text-[var(--accent-primary)]',
  },
  derivation: {
    icon: Sigma,
    badge: '推导展开',
    border: 'border-l-[var(--accent-indigo)]',
    bg: 'bg-[var(--accent-indigo-soft)]',
    text: 'text-[var(--accent-indigo)]',
  },
} as const;

export const InteractiveCallout: React.FC<{ callout: CalloutBlock }> = ({ callout }) => {
  const [open, setOpen] = useState(!callout.collapsible);
  const cfg = CONFIG[callout.variant];
  const Icon = cfg.icon;

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] border-l-4 ${cfg.border} bg-[var(--bg-surface)] overflow-hidden transition-colors`}
    >
      <button
        type="button"
        onClick={() => callout.collapsible && setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left ${
          callout.collapsible ? 'cursor-pointer hover:bg-[var(--bg-subtle)]/50' : 'cursor-default'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
            <Icon className="w-3.5 h-3.5" />
            {cfg.badge}
          </span>
          <span className="font-semibold text-sm text-[var(--text-primary)] truncate">
            <RichText text={callout.title} />
          </span>
        </div>
        {callout.collapsible && (
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
          </motion.span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3.5 pt-1 text-sm leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border-subtle)]/60">
              <p className="m-0">
                <RichText text={callout.body} />
              </p>
              {callout.formula && (
                <div className="mt-2.5 p-2.5 rounded-lg bg-[var(--bg-subtle)] overflow-x-auto">
                  <MathFormula latex={callout.formula} display />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
