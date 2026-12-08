import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FlaskConical,
  Sigma,
  Layers,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Radio,
  Lock,
} from 'lucide-react';
import { useCourseBundle } from '../hooks/useCourseBundle';
import { useStudy } from '../context/StudyContext';
import { RichText } from '../components/MathBlock';
import { AnalogLockCard } from '../components/AnalogLockGate';

export const CourseOverviewPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = useCourseBundle(courseId);
  const { isChapterComplete, solvedQuestions, flashcardMastery, isAnalogUnlocked } = useStudy();

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const masteredCount = bundle.flashcards.filter((c) => flashcardMastery[c.id] === 'mastered').length;
  const solvedCount = bundle.examQuestions.filter((q) => solvedQuestions.includes(q.id)).length;
  const firstChapter = bundle.chapters[0];

  const quickTools = [
    {
      to: `/${cid}/labs`,
      title: '交互仿真实验室',
      count: `${bundle.labs.length} 个实时动画`,
      desc: '直接动手调参数、看波形/曲线/矩阵实时响应，彻底吃透核心机制',
      icon: FlaskConical,
      accent: 'text-[var(--accent-copper)] bg-[var(--accent-copper-soft)]',
    },
    {
      to: `/${cid}/formulas`,
      title: '考前公式速查墙',
      count: `${bundle.formulas.length} 条核心公式`,
      desc: '支持一键开启「背诵遮罩 (Blur-to-Recall)」，悬停或点击检验推导记忆',
      icon: Sigma,
      accent: 'text-[var(--accent-primary)] bg-[var(--accent-primary-soft)]',
    },
    {
      to: `/${cid}/flashcards`,
      title: '3D 主动回忆闪卡',
      count: `${masteredCount}/${bundle.flashcards.length} 已掌握`,
      desc: '翻转卡片攻克高频概念问答、易错陷阱与速记口诀，支持键盘快捷键刷卡',
      icon: Layers,
      accent: 'text-[var(--accent-indigo)] bg-[var(--accent-indigo-soft)]',
    },
    {
      to: `/${cid}/exam`,
      title: '真题与作业逐步演练',
      count: `${solvedCount}/${bundle.examQuestions.length} 已演练`,
      desc: '覆盖高频计算大题与完整课后作业解析，逐步骤提示展开核对',
      icon: FileCheck2,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
    },
  ];

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="studio-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            {bundle.meta.code} · {bundle.meta.term}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] m-0">
            {bundle.meta.titleEn} · 期末互动复习地图
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
            {bundle.meta.overviewSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {firstChapter && (
            <Link
              to={`/${cid}/chapter/${firstChapter.id}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white text-sm font-semibold hover:opacity-92"
            >
              从 {firstChapter.number} 开始系统复习
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <Link
            to={`/${cid}/exam`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-copper)]"
          >
            直接刷真题与作业
          </Link>
        </div>
      </div>

      {/* 4 Active Study Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickTools.map((t) => {
          const Icon = t.icon;
          return (
            <Link
              key={t.to}
              to={t.to}
              className="studio-card rounded-2xl p-4 hover:border-[var(--accent-primary)] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${t.accent}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="font-mono-tech text-[11px] font-semibold text-[var(--text-muted)]">
                    {t.count}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors m-0">
                  {t.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed mb-0">
                  {t.desc}
                </p>
              </div>
              <div className="mt-3 text-xs font-semibold text-[var(--accent-primary)] flex items-center gap-1">
                立即打开 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Grouped Parts */}
      {bundle.parts.map((partCfg, pIdx) => {
        const partChapters = bundle.chapters.filter((c) => c.part === partCfg.id);
        const badgeStyle =
          partCfg.accent === 'copper'
            ? 'bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
            : partCfg.accent === 'indigo'
              ? 'bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]'
              : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]';
        const IconComp = pIdx === 0 ? Cpu : Radio;

        return (
          <section key={partCfg.id} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${badgeStyle}`}>
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)] m-0">
                    {partCfg.titleZh}
                  </h2>
                  <div className="text-xs text-[var(--text-muted)]">{partCfg.subtitle}</div>
                </div>
              </div>
              <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                {cid === 'vlsi' && partCfg.id === 'analog' && !isAnalogUnlocked ? (
                  <span className="inline-flex items-center gap-1 text-[var(--accent-indigo)] font-semibold">
                    <Lock className="w-3.5 h-3.5" /> AES-256-GCM 已锁定
                  </span>
                ) : (
                  `已完成 ${partChapters.filter((c) => isChapterComplete(c.id)).length} / ${partChapters.length}`
                )}
              </span>
            </div>

            {cid === 'vlsi' && partCfg.id === 'analog' && !isAnalogUnlocked ? (
              <AnalogLockCard />
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {partChapters.map((ch, idx) => {
                const done = isChapterComplete(ch.id);
                return (
                  <motion.div
                    key={ch.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      to={`/${cid}/chapter/${ch.id}`}
                      className={`block h-full studio-card rounded-2xl p-5 transition-all hover:border-[var(--accent-primary)] group ${
                        done ? 'border-emerald-500/45' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--accent-primary)]">
                            {ch.number}
                          </span>
                          <span
                            className={`text-[11px] font-mono-tech px-2 py-0.5 rounded-md font-semibold ${
                              ch.examWeight === 'Core'
                                ? 'bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                                : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                            }`}
                          >
                            {ch.examWeight === 'Core' ? '核心大题' : '高频必考'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1 font-mono-tech">
                            <Clock className="w-3 h-3" />
                            {ch.estimatedMinutes}m
                          </span>
                          {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                        </div>
                      </div>

                      <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors m-0">
                        {ch.titleZh}
                      </h3>
                      <div className="text-xs font-mono-tech text-[var(--text-muted)] mt-0.5">
                        {ch.titleEn}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2.5 leading-relaxed line-clamp-2 mb-0">
                        <RichText text={ch.summary} />
                      </p>

                      <div className="mt-3.5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                        <span className="text-[var(--text-muted)] font-mono-tech truncate">{ch.lectures}</span>
                        <span className="inline-flex items-center gap-1 text-[var(--accent-primary)] font-semibold shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform">
                          进入学习
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
