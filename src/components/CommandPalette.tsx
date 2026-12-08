import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, BookOpen, Sigma, FlaskConical, FileCheck2, Layers, X, ArrowRight } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { useActiveCourseBundles } from '../hooks/useCourseBundle';

interface SearchEntry {
  id: string;
  courseId: string;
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
  const { searchOpen, setSearchOpen, isAnalogUnlocked } = useStudy();
  const activeBundles = useActiveCourseBundles();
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
    activeBundles.forEach((bundle) => {
      const cid = bundle.meta.id;
      bundle.chapters.forEach((ch) => {
        list.push({
          id: `${cid}-ch-${ch.id}`,
          courseId: cid,
          kind: 'chapter',
          title: `${ch.number} ${ch.titleZh}`,
          subtitle: `${ch.titleEn} · ${ch.lectures}`,
          keywords: `${cid} ${ch.titleZh} ${ch.titleEn} ${ch.summary} ${ch.sections.map((s) => s.title).join(' ')}`,
          path: `/${cid}/chapter/${ch.id}`,
        });
      });
      bundle.labs.forEach((lab) => {
        list.push({
          id: `${cid}-lab-${lab.id}`,
          courseId: cid,
          kind: 'lab',
          title: lab.titleZh,
          subtitle: lab.subtitle,
          keywords: `${cid} ${lab.titleZh} ${lab.titleEn} ${lab.subtitle} ${lab.tags.join(' ')}`,
          path: `/${cid}/labs?lab=${lab.id}`,
        });
      });
      bundle.formulas.forEach((f) => {
        list.push({
          id: `${cid}-f-${f.id}`,
          courseId: cid,
          kind: 'formula',
          title: f.name,
          subtitle: `${f.category} · ${f.memoryTip}`,
          keywords: `${cid} ${f.name} ${f.category} ${f.memoryTip} ${f.lhs} ${f.rhs}`,
          path: `/${cid}/formulas`,
        });
      });
      bundle.examQuestions.forEach((q) => {
        list.push({
          id: `${cid}-q-${q.id}`,
          courseId: cid,
          kind: 'exam',
          title: q.title,
          subtitle: `${q.source} · ${q.topic}`,
          keywords: `${cid} ${q.title} ${q.source} ${q.topic} ${q.prompt}`,
          path: `/${cid}/exam?q=${q.id}`,
        });
      });
      bundle.flashcards.forEach((c) => {
        list.push({
          id: `${cid}-fc-${c.id}`,
          courseId: cid,
          kind: 'flashcard',
          title: c.front,
          subtitle: `${c.topic} · 记忆卡片`,
          keywords: `${cid} ${c.front} ${c.back} ${c.topic}`,
          path: `/${cid}/flashcards`,
        });
      });
    });
    return list;
  }, [activeBundles]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.filter((e) => e.kind === 'chapter' || e.kind === 'lab').slice(0, 14);
    const terms = q.split(/\s+/);
    return entries
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 18);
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
                placeholder="全局检索 VLSI & DIP：如 Logical Effort、Miller、Hough、Otsu、Huffman、Wiener..."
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
                  未找到与 “{query}” 匹配的内容，试试 `Canny`、`Otsu`、`Huffman`、`Wiener`、`VTC` 或 `Cascode`。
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
                        <span className="text-[10px] font-mono-tech font-bold uppercase px-1.5 py-0.5 rounded bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] shrink-0">
                          {item.courseId}
                        </span>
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
              <span>ESC 关闭 · 支持 VLSI + DIP 跨课程混搜</span>
              <span>{isAnalogUnlocked ? 'All Labs Unlocked' : 'VLSI Analog Encrypted 🔒'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
