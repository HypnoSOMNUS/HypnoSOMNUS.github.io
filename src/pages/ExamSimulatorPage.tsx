import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCheck2,
  Lightbulb,
  ChevronRight,
  ChevronDown,
  Eye,
  CheckCircle2,
  BookOpen,
  FlaskConical,
  RotateCcw,
  BarChart3,
  AlertTriangle,
  Repeat2,
  Calendar,
  Lock,
} from 'lucide-react';
import { useCourseBundle } from '../hooks/useCourseBundle';
import { useStudy } from '../context/StudyContext';
import { MathFormula, RichText } from '../components/MathBlock';
import { AnalogLockCard } from '../components/AnalogLockGate';
import { SectionDiagram } from '../components/SectionDiagram';

export const ExamSimulatorPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = useCourseBundle(courseId);
  const [searchParams] = useSearchParams();
  const { solvedQuestions, markQuestionSolved, isAnalogUnlocked, setUnlockModalOpen } = useStudy();

  const [part, setPart] = useState<string>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [analyticsOpen, setAnalyticsOpen] = useState<boolean>(true);
  const [showHintMap, setShowHintMap] = useState<Record<string, boolean>>({});
  const [revealedStepsMap, setRevealedStepsMap] = useState<Record<string, number>>({});

  useEffect(() => {
    setPart('all');
    setYearFilter('all');
  }, [courseId]);

  useEffect(() => {
    if (!isAnalogUnlocked) {
      setShowHintMap({});
      setRevealedStepsMap({});
    }
  }, [isAnalogUnlocked]);

  const targetId = searchParams.get('q');
  useEffect(() => {
    if (targetId) {
      setPart('all');
      setYearFilter('all');
      setTimeout(() => {
        document.getElementById(`exam-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [targetId]);

  const availableYears = useMemo(() => {
    if (!bundle) return [];
    const seen: string[] = [];
    bundle.examQuestions.forEach((q) => {
      if (q.year && !seen.includes(q.year)) seen.push(q.year);
    });
    return seen;
  }, [bundle]);

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const questions = bundle.examQuestions;
  const analytics = bundle.examAnalytics;

  const filtered = questions.filter((q) => {
    const matchPart = part === 'all' ? true : q.part === part;
    const matchYear = yearFilter === 'all' ? true : q.year === yearFilter;
    return matchPart && matchYear;
  });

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

  const jumpToYear = (yr: string, targetPart?: string) => {
    setYearFilter(yr);
    if (targetPart) setPart(targetPart);
    setTimeout(() => {
      document.getElementById('exam-question-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Part Filters */}
      <div className="studio-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tech uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
              <FileCheck2 className="w-3.5 h-3.5" />
              {cid.toUpperCase()} · FINAL EXAM &amp; PAST PAPERS STEP-BY-STEP SIMULATOR
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1 m-0">
              {bundle.meta.titleZh} · 历年真题与精讲演练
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
                const lockedTab = cid === 'vlsi' && p.id === 'analog' && !isAnalogUnlocked;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPart(p.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                      part === p.id ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {p.id === 'digital' ? 'Digital' : p.id === 'analog' ? 'Analog' : p.id === 'part1' ? 'Part I' : 'Part II'}
                    {lockedTab ? <Lock className="w-3 h-3 text-[var(--accent-indigo)]" /> : ` (${cnt})`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Year Filter Pills */}
        {availableYears.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
            <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--text-muted)] mr-1">
              <Calendar className="w-3.5 h-3.5" /> 按卷面年份筛选：
            </span>
            <button
              type="button"
              onClick={() => setYearFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech font-semibold border cursor-pointer transition-all ${
                yearFilter === 'all'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              全部 ({questions.length})
            </button>
            {availableYears.map((yr) => {
              const cnt = questions.filter((q) => q.year === yr).length;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech font-semibold border cursor-pointer transition-all ${
                    yearFilter === yr
                      ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {yr === 'Review' ? '作业/Review' : `${yr}-12 真题`} ({cnt})
                </button>
              );
            })}
          </div>
        )}
        {/* Locked-Solutions Status Banner */}
        {!isAnalogUnlocked && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[var(--border-subtle)] text-xs">
            <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
              <Lock className="w-3.5 h-3.5 text-[var(--accent-indigo)] shrink-0" />
              <span>
                <strong>答案与详细解析已 AES-256-GCM 加密：</strong>
                未解锁状态下可先浏览题干独立演练，输入密码后即可在本地实时解密全部思路提示、逐步推导与最终答案
                {cid === 'vlsi' ? '（含 VLSI Analog 专区）' : ''}。
              </span>
            </span>
            <button
              type="button"
              onClick={() => setUnlockModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--accent-indigo)] text-white font-semibold cursor-pointer hover:opacity-92 shrink-0"
            >
              <Lock className="w-3.5 h-3.5" />
              输入密码解锁全部答案与解析
            </button>
          </div>
        )}
      </div>
      {analytics && (
        <div className="studio-card rounded-3xl overflow-hidden border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setAnalyticsOpen((o) => !o)}
            className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[var(--bg-elevated)]/70 hover:bg-[var(--bg-elevated)] cursor-pointer text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]">
                <BarChart3 className="w-4 h-4" />
              </span>
              <div>
                <div className="text-sm sm:text-base font-display font-bold text-[var(--text-primary)]">
                  近 5 届真题考情蓝图与高频考点矩阵 ({analytics.yearsCovered.slice().reverse().join(' · ')})
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  统计全部 5 套 UESTC4007 真实期末试卷 · 点击任意年份徽章直接定位对应真题解析
                </div>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[var(--text-muted)] transition-transform shrink-0 ${analyticsOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {analyticsOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-5 sm:p-6 space-y-4 border-t border-[var(--border-subtle)]">
                  {/* Format & Attachment Formula Sheet Callouts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                      <div className="font-mono-tech font-bold text-[var(--accent-primary)] mb-1">
                        卷面结构规律（100 分 / 2 小时）
                      </div>
                      {analytics.formatSummary}
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-500/8 border border-amber-500/30 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <div className="font-mono-tech font-bold text-amber-700 dark:text-amber-300 mb-1 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" /> 考场附表边界提醒（极重要！）
                      </div>
                      {analytics.attachmentNote}
                    </div>
                  </div>

                  {/* Topic Frequency Table */}
                  <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[var(--bg-subtle)] text-[var(--text-muted)] font-mono-tech">
                          <th className="py-2.5 px-3 font-semibold">板块</th>
                          <th className="py-2.5 px-3 font-semibold">高频考点</th>
                          <th className="py-2.5 px-3 font-semibold text-center whitespace-nowrap">出现频次</th>
                          <th className="py-2.5 px-3 font-semibold whitespace-nowrap">考过年份（点击直达）</th>
                          <th className="py-2.5 px-3 font-semibold whitespace-nowrap">常见分值</th>
                          <th className="py-2.5 px-3 font-semibold">出题规律与易错点</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {analytics.topics.map((t) => {
                          const freq = t.years.length;
                          const total = analytics.yearsCovered.length;
                          const isDigital = t.part === bundle.parts[0]?.id;
                          return (
                            <tr key={t.id} className="hover:bg-[var(--bg-elevated)]/60 transition-colors">
                              <td className="py-2.5 px-3 align-top">
                                <span
                                  className={`inline-block px-2 py-0.5 rounded-md font-mono-tech text-[10px] font-bold uppercase ${
                                    isDigital
                                      ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                                      : 'bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]'
                                  }`}
                                >
                                  {t.part}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 align-top font-semibold text-[var(--text-primary)] min-w-[180px]">
                                <Link
                                  to={`/${cid}/chapter/${t.relatedChapterId}`}
                                  className="hover:text-[var(--accent-primary)] transition-colors"
                                >
                                  {t.topic}
                                </Link>
                              </td>
                              <td className="py-2.5 px-3 align-top text-center whitespace-nowrap">
                                <span
                                  className={`font-mono-tech font-bold px-2 py-0.5 rounded-md ${
                                    freq >= 4
                                      ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                                      : freq === 3
                                        ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                                  }`}
                                >
                                  {freq}/{total}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 align-top whitespace-nowrap">
                                <div className="flex flex-wrap gap-1">
                                  {analytics.yearsCovered.map((yr) => {
                                    const hit = t.years.includes(yr);
                                    return hit ? (
                                      <button
                                        key={yr}
                                        type="button"
                                        onClick={() => jumpToYear(yr, t.part)}
                                        className="px-1.5 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/28 cursor-pointer transition-colors"
                                        title={`筛选 ${yr}-12 ${t.part} 真题`}
                                      >
                                        {yr}
                                      </button>
                                    ) : (
                                      <span
                                        key={yr}
                                        className="px-1.5 py-0.5 rounded text-[10px] font-mono-tech bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-40"
                                      >
                                        {yr}
                                      </span>
                                    );
                                  })}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 align-top font-mono-tech font-bold text-[var(--accent-copper)] whitespace-nowrap">
                                {t.avgMarks}
                              </td>
                              <td className="py-2.5 px-3 align-top text-[var(--text-secondary)] leading-relaxed min-w-[260px]">
                                {t.keyPattern}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {cid === 'vlsi' && !isAnalogUnlocked && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[var(--accent-indigo-soft)]/50 border border-[var(--accent-indigo)]/30 text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[var(--accent-indigo)] shrink-0" />
                        <span>Analog（Q3–Q4，50 分）历年高频考点行与完整真题解析已 AES-256-GCM 加密隐藏。</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setUnlockModalOpen(true)}
                        className="px-3 py-1 rounded-lg bg-[var(--accent-indigo)] text-white font-semibold cursor-pointer hover:opacity-90"
                      >
                        输入密码解锁 Analog
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Question Cards List */}
      <div id="exam-question-list" className="space-y-5 scroll-mt-20">
        {cid === 'vlsi' &&
        !isAnalogUnlocked &&
        (part === 'analog' || (!!targetId && !questions.some((q) => q.id === targetId))) ? (
          <AnalogLockCard
            title="VLSI Analog 历年真题与逐步精讲已加密锁定"
            subtitle="包含 2018–2025 全部 Q3–Q4 模拟真题及讲义经典大题。输入密码解锁后将在本地实时解密展开。"
          />
        ) : filtered.length === 0 ? (
          <div className="studio-card rounded-3xl p-8 text-center space-y-3">
            <p className="text-sm text-[var(--text-secondary)] m-0">
              当前筛选条件下暂无题目（年份：{yearFilter} · 板块：{part}）。
            </p>
            <button
              type="button"
              onClick={() => {
                setPart('all');
                setYearFilter('all');
              }}
              className="px-4 py-1.5 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold cursor-pointer"
            >
              重置筛选查看全部题目
            </button>
          </div>
        ) : (
          filtered.map((q, idx) => {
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
                    {q.marks && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech font-bold bg-rose-500/12 text-rose-600 dark:text-rose-400">
                        {q.marks} 分
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-[var(--accent-copper-soft)] text-[var(--accent-copper)] font-bold">
                      Priority {q.priority}
                    </span>
                    {q.alsoAppeared && q.alsoAppeared.length > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                        <Repeat2 className="w-3 h-3" /> 历年重现：{q.alsoAppeared.join(' / ')}
                      </span>
                    )}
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
                    <RichText text={q.title} />
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0 whitespace-pre-line">
                    <RichText text={q.prompt} />
                  </p>
                  {q.promptLatex && (
                    <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-x-auto">
                      <MathFormula latex={q.promptLatex} display />
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {q.steps.length === 0 ? (
                    <div className="w-full flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 rounded-2xl border border-dashed border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo-soft)]/35">
                      <span className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <Lock className="w-3.5 h-3.5 text-[var(--accent-indigo)] shrink-0" />
                        <span>本题的思路提示、完整逐步推导与最终答案已 AES-256-GCM 密文锁定</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setUnlockModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-indigo)] text-white text-xs font-semibold cursor-pointer hover:opacity-92"
                      >
                        <Lock className="w-3 h-3" />
                        输入密码解锁答案与解析
                      </button>
                    </div>
                  ) : (
                    <>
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
                    </>
                  )}
                </div>

                <AnimatePresence>
                  {q.hint && hintVisible && (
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

                {q.steps.length > 0 && revealed > 0 && (
                  <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                    {q.steps.slice(0, revealed).map((st, sIdx) => (
                      <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5"
                      >
                        <div className="text-xs font-mono-tech font-bold text-[var(--accent-primary)]">
                          STEP {sIdx + 1} · <RichText text={st.title} />
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0 whitespace-pre-line">
                          <RichText text={st.detail} />
                        </p>
                        {st.latex && (
                          <div className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto">
                            <MathFormula latex={st.latex} display />
                          </div>
                        )}
                        {st.diagrams?.map((diag, dIdx) => (
                          <SectionDiagram key={dIdx} diagram={diag} />
                        ))}
                      </motion.div>
                    ))}

                    {allShown && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 text-xs sm:text-sm font-mono-tech font-bold text-emerald-700 dark:text-emerald-300"
                      >
                        最终答案：<RichText text={q.finalAnswer} />
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
