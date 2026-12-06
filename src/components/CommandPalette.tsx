import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, BookOpen, Sigma, FlaskConical, FileCheck2, Layers, X, ArrowRight } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { VLSI_CHAPTERS, VLSI_FORMULAS, VLSI_FLASHCARDS, VLSI_EXAM_QUESTIONS, VLSI_LAB_META } from '../data/vlsi';

interface SearchEntry {
  id: string;
  kind: 'chapter' | 'lab' | 'formula' | 'exam' | 'flashcard';
  title: string;
  subtitle: string;
  keywords: string;
  path: string;
}

const KIND_META = {
  chapter: { label: '章节', icon: BookOpen, color: 'text-[var(--accent-primary)]' },
  lab: { label: '交互仿真', icon: FlaskConical, color: 'text-[var(--accent-copper)]' },
  formula: { label: '公式', icon: Sigma, color: 'text-[var(--accent-indigo)]' },
  exam: { label: '真题', icon: FileCheck2, color: 'text-emerald-600 dark:text-emerald-400' },
  flashcard: { label: '记忆卡', icon: Layers, color: 'text-amber-600 dark:text-amber-400' },
};

export const CommandPalette: React.FC = () => {
  const { searchOpen, setSearchOpen } = useStudy();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];
    VLSI_CHAPTERS.forEach((ch) => {
      list.push({
        id: `ch-${ch.id}`,
        kind: 'chapter',
        title: `${ch.number} ${ch.titleZh}`,
        subtitle: `${ch.titleEn} · ${ch.lectures}`,
        keywords: `${ch.titleZh} ${ch.titleEn} ${ch.summary} ${ch.sections.map((s) => s.title).join(' ')}`,
        path: `/vlsi/chapter/${ch.id}`,
      });
    });
    VLSI_LAB_META.forEach((lab) => {
      list.push({
        id: `lab-${lab.id}`,
        kind: 'lab',
        title: lab.titleZh,
        subtitle: lab.subtitle,
        keywords: `${lab.titleZh} ${lab.titleEn} ${lab.subtitle} ${lab.tags.join(' ')}`,
        path: `/vlsi/labs?lab=${lab.id}`,
      });
    });
    VLSI_FORMULAS.forEach((f) => {
      list.push({
        id: `f-${f.id}`,
        kind: 'formula',
        title: f.name,
        subtitle: `${f.category} · ${f.memoryTip}`,
        keywords: `${f.name} ${f.category} ${f.memoryTip} ${f.lhs} ${f.rhs}`,
        path: `/vlsi/formulas`,
      });
    });
    VLSI_EXAM_QUESTIONS.forEach((q) => {
      list.push({
        id: `q-${q.id}`,
        kind: 'exam',
        title: q.title,
        subtitle: `${q.source} · ${q.topic}`,
        keywords: `${q.title} ${q.source} ${q.topic} ${q.prompt}`,
        path: `/vlsi/exam?q=${q.id}`,
      });
    });
    VLSI_FLASHCARDS.slice(0, 20).forEach((c) => {
      list.push({
        id: `fc-${c.id}`,
        kind: 'flashcard',
        title: c.front,
        subtitle: `${c.topic} · 记忆卡片`,
        keywords: `${c.front} ${c.back} ${c.topic}`,
        path: `/vlsi/flashcards`,
      });
    });
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    const terms = q.split(/\s+/);
    return entries
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 16);
  }, [entries, query]);

  const handleSelect = (path: string) => {
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl studio-card rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4.5 h-4.5 text-[var(--accent-primary)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="输入关键词检索：如 Logical Effort、Miller、Body Effect、Stick、Cascode、VTC..."
                className="flex-1 bg-transparent outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  未找到与 “{query}” 匹配的内容，试试英文术语如 `Elmore`、`CMRR`、`VTC` 或 `Euler`。
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((item) => {
                    const meta = KIND_META[item.kind];
                    const Icon = meta.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.path)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[var(--bg-subtle)] transition-colors group cursor-pointer"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-[var(--bg-subtle)] group-hover:bg-[var(--bg-surface)] flex items-center justify-center shrink-0 ${meta.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] shrink-0">
                          {meta.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 flex items-center justify-between text-[11px] text-[var(--text-muted)] font-mono-tech">
              <span>ESC 关闭 · 支持中英文术语混搜</span>
              <span>VLSI Module Ready · 10 Labs</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
