import React, { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  ArrowLeft,
  ArrowRight,
  Target,
  Sigma,
  FileCheck2,
  Clock,
  EyeOff,
  Lock,
} from 'lucide-react';
import { useCourseBundle } from '../hooks/useCourseBundle';
import { useStudy } from '../context/StudyContext';
import { MathFormula, RichText } from '../components/MathBlock';
import { InteractiveCallout } from '../components/InteractiveCallout';
import { RecallQuizBlock } from '../components/RecallQuizBlock';
import { LabRenderer } from '../components/LabRenderer';
import { SectionDiagram } from '../components/SectionDiagram';
import { AnalogLockCard } from '../components/AnalogLockGate';

export const ChapterPage: React.FC = () => {
  const { courseId, chapterId } = useParams();
  const bundle = useCourseBundle(courseId);
  const {
    isChapterComplete,
    toggleChapterComplete,
    clozeMode,
    toggleClozeMode,
    isAnalogUnlocked,
    setUnlockModalOpen,
  } = useStudy();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [courseId, chapterId]);

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const isLockedAnalogRoute =
    cid === 'vlsi' && !isAnalogUnlocked && !!chapterId && /^a[1-4]-/i.test(chapterId);

  if (isLockedAnalogRoute) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14 space-y-4">
        <AnalogLockCard
          title="该模拟 CMOS 章节已加密锁定"
          subtitle="输入 VLSI Analog 专区密码解密后，将立即打开您访问的章节讲义与交互仿真。"
        />
        <div className="text-center">
          <Link
            to="/vlsi"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 返回 VLSI 课程总览
          </Link>
        </div>
      </div>
    );
  }

  const chapter = chapterId ? bundle.chapters.find((c) => c.id === chapterId) : bundle.chapters[0];
  if (!chapter) {
    return <Navigate to={`/${cid}`} replace />;
  }

  const idx = bundle.chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = idx > 0 ? bundle.chapters[idx - 1] : null;
  const nextChapter = idx < bundle.chapters.length - 1 ? bundle.chapters[idx + 1] : null;
  const done = isChapterComplete(chapter.id);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[252px_minmax(0,1fr)_224px] gap-6 items-start">
      {/* Left Sidebar Navigation */}
      <aside className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1 space-y-5">
        {bundle.parts.map((partCfg) => {
          const items = bundle.chapters.filter((c) => c.part === partCfg.id);
          return (
            <div key={partCfg.id} className="space-y-1">
              <div className="px-2.5 text-[10.5px] font-mono-tech font-bold tracking-wider text-[var(--text-muted)] uppercase mb-1.5">
                {partCfg.label}
              </div>
              {cid === 'vlsi' && partCfg.id === 'analog' && !isAnalogUnlocked ? (
                <button
                  type="button"
                  onClick={() => setUnlockModalOpen(true)}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-[var(--accent-indigo)]/45 bg-[var(--accent-indigo-soft)]/50 text-xs font-medium text-[var(--accent-indigo)] hover:bg-[var(--accent-indigo-soft)] transition-colors cursor-pointer text-left"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>输入密码解锁 Analog (A1–A4)</span>
                </button>
              ) : (
                items.map((item) => {
                  const active = item.id === chapter.id;
                  const completed = isChapterComplete(item.id);
                  return (
                    <Link
                      key={item.id}
                      to={`/${cid}/chapter/${item.id}`}
                      className={`flex items-start gap-2 px-2.5 py-2 rounded-xl text-xs transition-all ${
                        active
                          ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="font-mono-tech text-[10.5px] mt-0.5 opacity-80 shrink-0">
                        {item.number}
                      </span>
                      <span className="flex-1 leading-snug">{item.titleZh}</span>
                      {completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />}
                    </Link>
                  );
                })
              )}
            </div>
          );
        })}
      </aside>

      {/* Main Content Reading Column */}
      <motion.article
        key={chapter.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-7 min-w-0"
      >
        <header className="studio-card rounded-3xl p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
              <Link to={`/${cid}`} className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] uppercase">
                {cid}
              </Link>
              <span className="text-[var(--text-muted)]">/</span>
              <span className="px-2 py-0.5 rounded bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold">
                {chapter.number} · {chapter.partLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                <Clock className="w-3 h-3" /> 约 {chapter.estimatedMinutes} 分钟
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleChapterComplete(chapter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                done
                  ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              {done ? '已掌握本章' : '标记本章已复习'}
            </button>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight m-0">
              {chapter.titleZh}
            </h1>
            <div className="text-xs sm:text-sm font-mono-tech text-[var(--text-muted)] mt-1">
              {chapter.titleEn} · {chapter.lectures}
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
            <RichText text={chapter.summary} />
          </p>

          <div className="p-4 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
              <Target className="w-3.5 h-3.5" />
              本章期末核心拿分目标
            </div>
            <ul className="m-0 pl-4 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              {chapter.objectives.map((obj, i) => (
                <li key={i} className="leading-relaxed">
                  <RichText text={obj} />
                </li>
              ))}
            </ul>
          </div>
        </header>

        {chapter.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
            <div className="border-b border-[var(--border-subtle)] pb-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] m-0">
                <RichText text={sec.title} />
              </h2>
              {sec.subtitle && (
                <div className="text-xs font-mono-tech text-[var(--text-muted)] mt-1">
                  {sec.subtitle}
                </div>
              )}
            </div>

            {sec.paragraphs?.map((p, i) => (
              <p key={i} className="text-sm sm:text-[15px] leading-[1.82] text-[var(--text-secondary)] m-0">
                <RichText text={p} />
              </p>
            ))}

            {sec.bullets && (
              <ul className="space-y-2.5 pl-5 text-sm sm:text-[15px] leading-[1.78] text-[var(--text-secondary)] my-0">
                {sec.bullets.map((b, i) => (
                  <li key={i}>
                    <RichText text={b} />
                  </li>
                ))}
              </ul>
            )}

            {sec.formulas?.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 shadow-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--accent-primary)]">{f.label}</span>
                  {clozeMode && (
                    <span className="text-[10.5px] font-mono-tech text-[var(--accent-copper)]">
                      悬停或点击揭晓
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto py-1">
                  <MathFormula latex={f.latex} display cloze={clozeMode} />
                </div>
                {f.note && (
                  <div className="text-xs text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]/70">
                    <RichText text={f.note} />
                  </div>
                )}
              </div>
            ))}

            {sec.diagrams?.map((d, i) => (
              <SectionDiagram key={i} diagram={d} />
            ))}

            {sec.table && (
              <div className="studio-card rounded-2xl overflow-hidden">
                {sec.table.caption && (
                  <div className="px-4 py-2.5 bg-[var(--bg-subtle)]/70 border-b border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]">
                    {sec.table.caption}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40">
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-semibold text-[var(--text-primary)] whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]/70">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[var(--bg-subtle)]/35 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0
                                  ? 'font-semibold text-[var(--text-primary)] whitespace-nowrap'
                                  : 'font-mono-tech text-xs text-[var(--text-secondary)]'
                              }`}
                            >
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {sec.labId && <LabRenderer labId={sec.labId} caption={sec.labCaption} />}
            {sec.callouts?.map((c, i) => (
              <InteractiveCallout key={i} callout={c} />
            ))}
            {sec.microCheck && <RecallQuizBlock check={sec.microCheck} />}
          </section>
        ))}

        {/* Bottom Pagination */}
        <footer className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => toggleChapterComplete(chapter.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                done
                  ? 'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white hover:opacity-92'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {done ? '本章已打卡完成（点击取消）' : '完成本章学习并打卡'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevChapter ? (
              <Link
                to={`/${cid}/chapter/${prevChapter.id}`}
                className="studio-card rounded-2xl p-4 hover:border-[var(--accent-primary)] transition-colors flex items-center gap-3"
              >
                <ArrowLeft className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tech text-[var(--text-muted)]">上一章</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {prevChapter.number} · {prevChapter.titleZh}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextChapter && (
              <Link
                to={`/${cid}/chapter/${nextChapter.id}`}
                className="studio-card rounded-2xl p-4 hover:border-[var(--accent-primary)] transition-colors flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tech text-[var(--text-muted)]">下一章</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {nextChapter.number} · {nextChapter.titleZh}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              </Link>
            )}
          </div>
        </footer>
      </motion.article>

      {/* Right Sticky TOC & Study Shortcuts */}
      <aside className="hidden xl:block sticky top-20 space-y-4">
        <div className="studio-card rounded-2xl p-4 space-y-2.5">
          <div className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[var(--text-muted)]">
            本页目录 · ON THIS PAGE
          </div>
          <nav className="space-y-1.5">
            {chapter.sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] leading-snug py-0.5 transition-colors"
              >
                <RichText text={s.title} />
              </a>
            ))}
          </nav>
        </div>

        <div className="studio-subtle rounded-2xl p-4 space-y-2.5">
          <div className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[var(--text-muted)]">
            复习助记工具
          </div>
          <button
            type="button"
            onClick={toggleClozeMode}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
              clozeMode
                ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            {clozeMode ? '关闭公式背诵遮罩' : '开启公式背诵遮罩'}
          </button>
          <Link
            to={`/${cid}/formulas`}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <Sigma className="w-3.5 h-3.5" />
            打开公式速查墙
          </Link>
          <Link
            to={`/${cid}/exam`}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            刷相关真题与作业
          </Link>
        </div>
      </aside>
    </div>
  );
};
