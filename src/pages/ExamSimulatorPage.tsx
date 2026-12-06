import React, { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCheck2,
  Lightbulb,
  ChevronRight,
  Eye,
  CheckCircle2,
  BookOpen,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';
import { getCourseBundle } from '../data/registry';
import { useStudy } from '../context/StudyContext';
import { MathFormula, RichText } from '../components/MathBlock';

export const ExamSimulatorPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = getCourseBundle(courseId);
  const [searchParams] = useSearchParams();
  const { solvedQuestions, markQuestionSolved } = useStudy();

  const [part, setPart] = useState<string>('all');
  const [showHintMap, setShowHintMap] = useState<Record<string, boolean>>({});
  const [revealedStepsMap, setRevealedStepsMap] = useState<Record<string, number>>({});

  useEffect(() => {
    setPart('all');
  }, [courseId]);

  const targetId = searchParams.get('q');
  useEffect(() => {
    if (targetId) {
      setTimeout(() => {
        document.getElementById(`exam-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [targetId]);

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const questions = bundle.examQuestions;
  const filtered = questions.filter((q) => (part === 'all' ? true : q.part === part));
  const solvedInCourse = questions.filter((q) => solvedQuestions.includes(q.id)).length;

  const revealNextStep = (id: string, totalSteps: number) => {
    setRevealedStepsMap((prev) => {
      const curr = prev[id] || 0;
      const next = Math.min(totalSteps, curr + 1);
      if (next === totalSteps) markQuestionSolved(id);
      return { ...prev, [id]: next };
    });
  };

  const revealAllSteps = (id: string, totalSteps: number) => {
    setRevealedStepsMap((prev) => ({ ...prev, [id]: totalSteps }));
    markQuestionSolved(id);
  };

  const resetQuestion = (id: string) => {
    setRevealedStepsMap((prev) => ({ ...prev, [id]: 0 }));
    setShowHintMap((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="studio-card rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono-tech uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
            <FileCheck2 className="w-3.5 h-3.5" />
            {cid.toUpperCase()} · FINAL EXAM &amp; HOMEWORK STEP-BY-STEP SIMULATOR
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1 m-0">
            {bundle.meta.titleZh} · 真题与作业逐步精讲
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 mb-0">
            先自己动笔列出方程，卡壳时点击<strong>「查看思路提示」</strong>，再按<strong>「揭晓下一步」</strong>逐行对照验证！
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="font-mono-tech text-xs px-3 py-1.5 rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-bold">
            已演练 {solvedInCourse} / {questions.length}
          </span>
          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setPart('all')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                part === 'all' ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              全部
            </button>
            {bundle.parts.map((p) => {
              const cnt = questions.filter((q) => q.part === p.id).length;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPart(p.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                    part === p.id ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {p.id === 'digital' ? 'Digital' : p.id === 'analog' ? 'Analog' : p.id === 'part1' ? 'Part I' : 'Part II'} ({cnt})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {filtered.map((q, idx) => {
          const revealed = revealedStepsMap[q.id] || 0;
          const hintVisible = !!showHintMap[q.id];
          const allShown = revealed >= q.steps.length;
          const isSolved = solvedQuestions.includes(q.id);

          return (
            <div
              key={q.id}
              id={`exam-${q.id}`}
              className={`studio-card rounded-3xl p-5 sm:p-6 space-y-4 transition-all ${
                isSolved ? 'border-emerald-500/40' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono-tech font-semibold ${
                      q.part === bundle.parts[0]?.id
                        ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]'
                    }`}
                  >
                    {q.source}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] font-bold">
                    Priority {q.priority}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{q.topic}</span>
                </div>

                <div className="flex items-center gap-2">
                  {isSolved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 已演练
                    </span>
                  )}
                  <Link
                    to={`/${cid}/chapter/${q.relatedChapterId}`}
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> 讲义
                  </Link>
                  {q.relatedLabId && (
                    <Link
                      to={`/${cid}/labs?lab=${q.relatedLabId}`}
                      className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--accent-copper)]"
                    >
                      <FlaskConical className="w-3.5 h-3.5" /> 仿真
                    </Link>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] m-0">
                  {q.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  <RichText text={q.prompt} />
                </p>
                {q.promptLatex && (
                  <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-x-auto">
                    <MathFormula latex={q.promptLatex} display />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowHintMap((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold cursor-pointer hover:bg-amber-500/18"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {hintVisible ? '隐藏思路提示' : '查看思路提示'}
                </button>

                {!allShown && (
                  <button
                    type="button"
                    onClick={() => revealNextStep(q.id, q.steps.length)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold cursor-pointer hover:opacity-92"
                  >
                    揭晓第 {revealed + 1} / {q.steps.length} 步
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {!allShown && (
                  <button
                    type="button"
                    onClick={() => revealAllSteps(q.id, q.steps.length)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> 展开完整解析
                  </button>
                )}

                {revealed > 0 && (
                  <button
                    type="button"
                    onClick={() => resetQuestion(q.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> 收起重练
                  </button>
                )}
              </div>

              <AnimatePresence>
                {hintVisible && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <strong className="text-amber-700 dark:text-amber-300">解题破局提示：</strong>
                      <RichText text={q.hint} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {revealed > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                  {q.steps.slice(0, revealed).map((st, sIdx) => (
                    <motion.div
                      key={sIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5"
                    >
                      <div className="text-xs font-mono-tech font-bold text-[var(--accent-primary)]">
                        STEP {sIdx + 1} · {st.title}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                        <RichText text={st.detail} />
                      </p>
                      {st.latex && (
                        <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto">
                          <MathFormula latex={st.latex} display />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {allShown && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 text-xs sm:text-sm font-mono-tech font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      最终答案：{q.finalAnswer}
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
