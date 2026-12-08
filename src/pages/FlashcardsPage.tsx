import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layers,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  AlertCircle,
  Shuffle,
  Lock,
} from 'lucide-react';
import { useCourseBundle } from '../hooks/useCourseBundle';
import { useStudy, CardMastery } from '../context/StudyContext';
import { MathFormula, RichText } from '../components/MathBlock';
import { AnalogLockCard } from '../components/AnalogLockGate';

export const FlashcardsPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = useCourseBundle(courseId);
  const { flashcardMastery, rateFlashcard, isAnalogUnlocked } = useStudy();
  const [filter, setFilter] = useState<string>('all');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFilter('all');
    setIndex(0);
    setFlipped(false);
  }, [courseId]);

  const cards = bundle?.flashcards ?? [];

  const deck = useMemo(() => {
    let list = cards.filter((c) => {
      if (filter === 'unmastered') return flashcardMastery[c.id] !== 'mastered';
      if (filter !== 'all') return c.part === filter;
      return true;
    });
    if (seed > 0) {
      list = [...list].sort((a, b) => {
        const ha = (a.id.charCodeAt(a.id.length - 1) * 31 + seed * 17) % 97;
        const hb = (b.id.charCodeAt(b.id.length - 1) * 31 + seed * 17) % 97;
        return ha - hb;
      });
    }
    return list;
  }, [cards, filter, flashcardMastery, seed]);

  const safeIdx = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const card = deck[safeIdx];

  const goNext = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
  }, [deck.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
  }, [deck.length]);

  const handleRate = useCallback(
    (rating: CardMastery) => {
      if (!card) return;
      rateFlashcard(card.id, rating);
      setTimeout(() => {
        setFlipped(false);
        setIndex((i) => (deck.length > 1 ? (i + 1) % deck.length : 0));
      }, 150);
    },
    [card, rateFlashcard, deck.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === '1' && flipped) {
        handleRate('again');
      } else if (e.key === '2' && flipped) {
        handleRate('good');
      } else if (e.key === '3' && flipped) {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, handleRate, flipped]);

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  const masteredTotal = cards.filter((c) => flashcardMastery[c.id] === 'mastered').length;
  const masteryPct = Math.round((masteredTotal / Math.max(1, cards.length)) * 100);

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-indigo)] font-semibold flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            {bundle.meta.id.toUpperCase()} · ACTIVE RECALL 3D FLASHCARD DECK
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1 m-0">
            {bundle.meta.titleZh} · 核心概念 3D 记忆卡片
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-xs px-3 py-1.5 rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold">
            已掌握 {masteredTotal} / {cards.length} ({masteryPct}%)
          </span>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            乱序洗牌
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => { setFilter('all'); setIndex(0); setFlipped(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              filter === 'all' ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            全部 ({cards.length})
          </button>
          {bundle.parts.map((p) => {
            const lockedTab = bundle.meta.id === 'vlsi' && p.id === 'analog' && !isAnalogUnlocked;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => { setFilter(p.id); setIndex(0); setFlipped(false); }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  filter === p.id ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
                }`}
              >
                {p.id === 'digital' ? 'Digital' : p.id === 'analog' ? 'Analog' : p.id === 'part1' ? 'Part I' : 'Part II'}
                {lockedTab && <Lock className="w-3 h-3 text-[var(--accent-indigo)]" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => { setFilter('unmastered'); setIndex(0); setFlipped(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              filter === 'unmastered' ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            只刷未掌握
          </button>
        </div>

        <div className="text-xs font-mono-tech text-[var(--text-muted)]">
          快捷键：Space 翻面 · ←/→ 切卡 · 1/2/3 评级
        </div>
      </div>

      {bundle.meta.id === 'vlsi' && filter === 'analog' && !isAnalogUnlocked ? (
        <AnalogLockCard
          title="VLSI Analog 3D 记忆卡片已加密锁定"
          subtitle="输入解锁密码即可在本地解密加载全部模拟 CMOS 概念与易错陷阱闪卡。"
        />
      ) : card ? (
        <div className="space-y-5">
          <div className="perspective-1200">
            <motion.div
              onClick={() => setFlipped((f) => !f)}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full min-h-[320px] sm:min-h-[350px] preserve-3d cursor-pointer select-none"
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden studio-card rounded-3xl p-6 sm:p-9 flex flex-col justify-between border-t-4 border-t-[var(--accent-primary)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono-tech font-semibold bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      {card.topic}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-mono-tech font-semibold ${
                        card.difficulty === 'Trap'
                          ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                          : card.difficulty === 'Calc'
                            ? 'bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {card.difficulty === 'Trap' ? '易错陷阱' : card.difficulty === 'Calc' ? '核心计算' : '高频概念'}
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {safeIdx + 1} / {deck.length}
                  </span>
                </div>

                <div className="my-auto py-4 text-center space-y-3">
                  <div className="text-lg sm:text-2xl font-display font-bold text-[var(--text-primary)] leading-snug">
                    <RichText text={card.front} />
                  </div>
                  {card.frontLatex && (
                    <div className="overflow-x-auto">
                      <MathFormula latex={card.frontLatex} display />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-mono-tech text-[var(--text-muted)]">
                  <RotateCw className="w-3.5 h-3.5" />
                  点击卡片或按 Space 查看解析
                </div>
              </div>

              {/* Back */}
              <div
                style={{ transform: 'rotateY(180deg)' }}
                className="absolute inset-0 backface-hidden studio-card rounded-3xl p-6 sm:p-9 flex flex-col justify-between border-t-4 border-t-[var(--accent-copper)] bg-[var(--bg-elevated)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono-tech font-bold text-[var(--accent-copper)] uppercase">
                    ANSWER · 核心解析
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">{card.topic}</span>
                </div>

                <div className="my-auto py-3 space-y-3">
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed m-0">
                    <RichText text={card.back} />
                  </p>
                  {card.backLatex && (
                    <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-x-auto">
                      <MathFormula latex={card.backLatex} display />
                    </div>
                  )}
                  {card.mnemonic && (
                    <div className="p-3 rounded-xl bg-[var(--accent-copper-soft)] border border-[var(--accent-copper)]/30 text-xs sm:text-sm text-[var(--accent-copper)] font-medium">
                      速记口诀：{card.mnemonic}
                    </div>
                  )}
                </div>

                <div className="text-center text-[11px] font-mono-tech text-[var(--text-muted)]">
                  请在下方评估掌握程度（按 1 / 2 / 3 快捷键）
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> 上一张
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-500/20 cursor-pointer"
              >
                <AlertCircle className="w-3.5 h-3.5" /> 1 · 没记住
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold hover:bg-amber-500/20 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" /> 2 · 模糊
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/22 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> 3 · 已掌握
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              下一张 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="studio-card rounded-3xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <div className="font-display text-xl font-bold text-[var(--text-primary)]">
            太强了！当前筛选的记忆卡片已全部掌握！
          </div>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold cursor-pointer"
          >
            切回全部卡片再巩固一遍
          </button>
        </div>
      )}
    </div>
  );
};
