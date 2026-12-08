import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Image as ImageIcon,
  FlaskConical,
  Sigma,
  Layers,
  FileCheck2,
  Sparkles,
  CheckCircle2,
  Clock,
  BookOpen,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { useActiveCourseBundles } from '../hooks/useCourseBundle';
import { useStudy } from '../context/StudyContext';

export const HubPage: React.FC = () => {
  const { completedChapters, flashcardMastery, solvedQuestions, isAnalogUnlocked } = useStudy();
  const activeBundles = useActiveCourseBundles();

  const totalChapters = activeBundles.reduce((a, b) => a + b.chapters.length, 0);
  const doneChapters = activeBundles.reduce(
    (a, b) => a + b.chapters.filter((c) => completedChapters.includes(c.id)).length,
    0,
  );
  const totalLabs = activeBundles.reduce((a, b) => a + b.labs.length, 0);
  const totalCards = activeBundles.reduce((a, b) => a + b.flashcards.length, 0);
  const masteredCards = activeBundles.reduce(
    (a, b) => a + b.flashcards.filter((c) => flashcardMastery[c.id] === 'mastered').length,
    0,
  );
  const totalExams = activeBundles.reduce((a, b) => a + b.examQuestions.length, 0);
  const doneExams = activeBundles.reduce(
    (a, b) => a + b.examQuestions.filter((q) => solvedQuestions.includes(q.id)).length,
    0,
  );

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden studio-card rounded-3xl p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 sm:w-96 sm:h-96 opacity-25 dark:opacity-20">
          <svg viewBox="0 0 300 300" className="w-full h-full">
            <motion.circle
              cx="150" cy="150" r="120"
              fill="none" stroke="var(--accent-primary)" strokeWidth="1.2" strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '150px', originY: '150px' }}
            />
            <motion.circle
              cx="150" cy="150" r="88"
              fill="none" stroke="var(--accent-copper)" strokeWidth="1.2" strokeDasharray="10 8"
              animate={{ rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '150px', originY: '150px' }}
            />
            {[-48, -16, 16, 48].map((dx) =>
              [-48, -16, 16, 48].map((dy) => (
                <rect
                  key={`${dx}-${dy}`}
                  x={150 + dx - 12}
                  y={150 + dy - 12}
                  width="24"
                  height="24"
                  rx="3"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="0.9"
                  strokeOpacity="0.65"
                />
              )),
            )}
            <circle cx="150" cy="150" r="6" fill="var(--accent-copper)" />
          </svg>
        </div>

        <div className="relative max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] text-xs font-mono-tech font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOMNUS · INTERACTIVE FINAL EXAM STUDIO</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] m-0">
            把公式变成可拖动的实验，
            <br />
            <span className="text-[var(--accent-primary)]">用直觉与动画冲刺期末。</span>
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed m-0">
            面向电子工程多课程构建的交互式期末复习平台。现已完整上线 <strong>VLSI（10 个电路仿真实验）</strong> 与{' '}
            <strong>DIP 数字图像处理（8 个图像算法动画实验）</strong>，配套公式背诵遮罩、3D 记忆闪卡与作业/真题逐步精讲。
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/vlsi"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white font-semibold text-sm shadow-sm hover:opacity-92 transition-all"
            >
              <Cpu className="w-4 h-4" />
              进入 VLSI 复习
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/dip"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-copper)] text-white font-semibold text-sm shadow-sm hover:opacity-92 transition-all"
            >
              <ImageIcon className="w-4 h-4" />
              进入 DIP 数字图像处理
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Live aggregated study progress strip */}
        <div className="relative mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: '已复习章节', val: `${doneChapters} / ${totalChapters}`, sub: isAnalogUnlocked ? 'VLSI 10 章 + DIP 8 章' : 'VLSI Digital 6 章 + DIP 8 章 (Analog 🔒)', icon: BookOpen, color: 'text-[var(--accent-primary)]' },
            { label: '交互仿真实验', val: `${totalLabs} Labs`, sub: isAnalogUnlocked ? 'VLSI 10 + DIP 8 实时动画' : 'VLSI Digital 7 + DIP 8 (Analog 🔒)', icon: FlaskConical, color: 'text-[var(--accent-copper)]' },
            { label: '记忆卡已掌握', val: `${masteredCards} / ${totalCards}`, sub: '支持 3D 翻卡与快捷键', icon: Layers, color: 'text-[var(--accent-indigo)]' },
            { label: '真题/作业演练', val: `${doneExams} / ${totalExams}`, sub: '覆盖 5 年真题 + 作业精讲', icon: FileCheck2, color: 'text-emerald-600 dark:text-emerald-400' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{stat.label}</span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="font-display text-xl font-bold text-[var(--text-primary)] mt-1">{stat.val}</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Archive Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
              01 · COURSE MODULES
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1 m-0">
              课程复习矩阵
            </h2>
          </div>
          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
            2 Active (VLSI · DIP) · 1 Planned
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {COURSES.map((course, idx) => {
            const active = course.status === 'active';
            const bundle = activeBundles.find((b) => b.meta.id === course.id);
            const chDone = bundle
              ? bundle.chapters.filter((c) => completedChapters.includes(c.id)).length
              : 0;
            const pct = bundle && bundle.chapters.length > 0 ? Math.round((chDone / bundle.chapters.length) * 100) : 0;
            const accentBtn =
              course.accent === 'copper'
                ? 'bg-[var(--accent-copper)]'
                : 'bg-[var(--accent-primary)]';
            const accentBorder =
              course.accent === 'copper'
                ? 'border-[var(--accent-copper)]/45 hover:border-[var(--accent-copper)]'
                : 'border-[var(--accent-primary)]/45 hover:border-[var(--accent-primary)]';

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`studio-card rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  active ? accentBorder : 'opacity-78 border-dashed'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)] font-medium">
                      {course.code}
                    </span>
                    {active ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-3 h-3" />
                        已上线
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        <Clock className="w-3 h-3" />
                        框架已预留
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] m-0">
                      {course.titleZh}
                    </h3>
                    <div className="text-xs font-mono-tech text-[var(--text-muted)] mt-0.5">
                      {course.titleEn}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    {course.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                  {active && bundle ? (
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[11px] font-mono-tech text-[var(--text-muted)] mb-1">
                          <span>复习进度 ({chDone}/{bundle.chapters.length} 章)</span>
                          <span className="font-semibold text-[var(--accent-primary)]">{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${accentBtn}`}
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          to={`/${course.id}`}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-white text-xs font-semibold hover:opacity-92 transition-opacity ${accentBtn}`}
                        >
                          开始复习
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/${course.id}/labs`}
                          className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent-copper)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-copper)] transition-colors"
                          title="交互仿真实验室"
                        >
                          <FlaskConical className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/${course.id}/formulas`}
                          className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                          title="公式背诵墙"
                        >
                          <Sigma className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-[var(--text-muted)] flex items-center justify-between">
                      <span>已接入统一课程路由与题库接口</span>
                      <span className="font-mono-tech text-[11px]">Next</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: '18 个实时物理与算法仿真实验室',
            desc: 'VLSI 涵盖掩膜/MOSFET/VTC/棒图/逻辑努力/差分对/波特图；DIP 涵盖 RGB↔HSI/直方图均衡/3×3滑窗卷积/振铃滤波/逆谐波与维纳/二值形态学画板/霍夫曼树与 JPEG/霍夫与 Otsu。',
            icon: FlaskConical,
            color: 'text-[var(--accent-copper)]',
          },
          {
            title: '主动回忆 + 公式背诵遮罩模式',
            desc: '顶部一键开启「背诵遮罩」，公式等号右侧全部高斯模糊，脑中先推导再悬停或点击核对；搭配 50 张 3D 记忆卡片和每章内嵌自测题。',
            icon: Sigma,
            color: 'text-[var(--accent-primary)]',
          },
          {
            title: '严格对齐课堂 PPT 与完整作业题解',
            desc: '完整提炼 VLSI Review 69 页核心题、DIP 第 2–5 章完整作业解析及全课程 16 讲高频考点，每题支持提示 → 分步展开推导。',
            icon: FileCheck2,
            color: 'text-[var(--accent-indigo)]',
          },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="studio-subtle rounded-2xl p-5 space-y-2">
              <Icon className={`w-5 h-5 ${f.color}`} />
              <h3 className="font-display font-bold text-base text-[var(--text-primary)] m-0">{f.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">{f.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
