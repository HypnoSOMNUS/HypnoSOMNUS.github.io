import React from 'react';
import { Link } from 'react-router-dom';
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
} from 'lucide-react';
import {
  DIGITAL_VLSI_CHAPTERS,
  ANALOG_VLSI_CHAPTERS,
  VLSI_FORMULAS,
  VLSI_FLASHCARDS,
  VLSI_EXAM_QUESTIONS,
  VLSI_LAB_META,
} from '../data/vlsi';
import { useStudy } from '../context/StudyContext';
import { RichText } from '../components/MathBlock';

export const CourseOverviewPage: React.FC = () => {
  const { isChapterComplete, solvedQuestions, flashcardMastery } = useStudy();
  const masteredCount = Object.values(flashcardMastery).filter((v) => v === 'mastered').length;

  const quickTools = [
    {
      to: '/vlsi/labs',
      title: '交互仿真实验室',
      count: `${VLSI_LAB_META.length} 个实时动画`,
      desc: '直接动手调参数：掩膜、MOSFET、棒图、VTC、逻辑努力、功耗、Cascode、差分对、波特图',
      icon: FlaskConical,
      accent: 'text-[var(--accent-copper)] bg-[var(--accent-copper-soft)]',
    },
    {
      to: '/vlsi/formulas',
      title: '考前公式速查墙',
      count: `${VLSI_FORMULAS.length} 条核心公式`,
      desc: '支持一键开启「背诵遮罩 (Blur-to-Recall)」，悬停或点击检验推导记忆',
      icon: Sigma,
      accent: 'text-[var(--accent-primary)] bg-[var(--accent-primary-soft)]',
    },
    {
      to: '/vlsi/flashcards',
      title: '3D 主动回忆闪卡',
      count: `${masteredCount}/${VLSI_FLASHCARDS.length} 已掌握`,
      desc: '翻转卡片攻克高频概念问答、易错陷阱与速记口诀，支持键盘快捷键刷卡',
      icon: Layers,
      accent: 'text-[var(--accent-indigo)] bg-[var(--accent-indigo-soft)]',
    },
    {
      to: '/vlsi/exam',
      title: '期末真题逐步演练',
      count: `${solvedQuestions.length}/${VLSI_EXAM_QUESTIONS.length} 已演练`,
      desc: '收录 Review Q1-1~Q2-4、作业重点与 Analog 计算大题，逐步骤提示展开',
      icon: FileCheck2,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
    },
  ];

  const renderPart = (
    title: string,
    subtitle: string,
    chapters: typeof DIGITAL_VLSI_CHAPTERS,
    badgeColor: string,
    IconComp: React.ElementType,
  ) => (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${badgeColor}`}>
            <IconComp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] m-0">{title}</h2>
            <div className="text-xs text-[var(--text-muted)]">{subtitle}</div>
          </div>
        </div>
        <span className="text-xs font-mono-tech text-[var(--text-muted)]">
          已完成 {chapters.filter((c) => isChapterComplete(c.id)).length} / {chapters.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chapters.map((ch, idx) => {
          const done = isChapterComplete(ch.id);
          return (
            <motion.div
              key={ch.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                to={`/vlsi/chapter/${ch.id}`}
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
    </section>
  );

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="studio-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            UESTC · GLASGOW COLLEGE · 2026–2027 FINAL EXAM
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] m-0">
            CMOS VLSI Design · 期末互动复习地图
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
            完整覆盖 <strong>Digital Part（Weste &amp; Harris 4th Ed. · Lect 1–8 + Review + HW）</strong> 与{' '}
            <strong>Analog Part（Dr. Xicong Li / Razavi · Lect 11–20）</strong>。建议先按模块配合交互仿真吃透原理，再刷「公式遮罩墙」与「真题逐步演练」。
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            to="/vlsi/chapter/d1-fabrication-cmos"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white text-sm font-semibold hover:opacity-92"
          >
            从 D1 开始系统复习
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/vlsi/exam"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-copper)]"
          >
            直接刷期末真题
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

      {/* Part I: Digital CMOS */}
      {renderPart(
        'Part I · 数字 CMOS VLSI 设计',
        'Weste & Harris · Lectures 1–8 · 期末数字大题与概念题全覆盖',
        DIGITAL_VLSI_CHAPTERS,
        'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
        Cpu,
      )}

      {/* Part II: Analog CMOS */}
      {renderPart(
        'Part II · 模拟 CMOS 集成电路设计',
        'Dr. Xicong Li / Behzad Razavi · Lectures 11–20 · 放大器、电流镜、差分对与运放',
        ANALOG_VLSI_CHAPTERS,
        'bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]',
        Radio,
      )}
    </div>
  );
};
