import React, { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { FlaskConical, BookOpen, Lock } from 'lucide-react';
import { useCourseBundle } from '../hooks/useCourseBundle';
import { useStudy } from '../context/StudyContext';
import { AnyLabId } from '../types/course';
import { LabRenderer } from '../components/LabRenderer';
import { AnalogLockCard } from '../components/AnalogLockGate';

const ANALOG_LAB_IDS = new Set(['analog-amplifier', 'diff-pair', 'frequency-opamp']);

export const LabsGalleryPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = useCourseBundle(courseId);
  const { isAnalogUnlocked } = useStudy();
  const [searchParams, setSearchParams] = useSearchParams();
  const [partFilter, setPartFilter] = useState<string>('all');

  const paramLab = searchParams.get('lab') as AnyLabId | null;
  const defaultLab = bundle?.labs[0]?.id;
  const [selectedLab, setSelectedLab] = useState<AnyLabId | undefined>(
    paramLab && bundle?.labs.some((l) => l.id === paramLab) ? paramLab : defaultLab,
  );

  useEffect(() => {
    if (bundle) {
      if (paramLab && bundle.labs.some((l) => l.id === paramLab)) {
        setSelectedLab(paramLab);
      } else if (!selectedLab || !bundle.labs.some((l) => l.id === selectedLab)) {
        setSelectedLab(bundle.labs[0]?.id);
      }
    }
  }, [courseId, paramLab, bundle, selectedLab]);

  useEffect(() => {
    setPartFilter('all');
  }, [courseId]);

  if (!bundle || !selectedLab) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const isAnalogLockedView =
    cid === 'vlsi' &&
    !isAnalogUnlocked &&
    (partFilter === 'analog' || (!!paramLab && ANALOG_LAB_IDS.has(paramLab)));
  const filtered = bundle.labs.filter((l) => (partFilter === 'all' ? true : l.part === partFilter));
  const currentMeta = filtered.find((l) => l.id === selectedLab) || filtered[0] || bundle.labs[0];

  const handleSelect = (id: AnyLabId) => {
    setSelectedLab(id);
    setSearchParams({ lab: id });
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono-tech uppercase tracking-widest text-[var(--accent-copper)] font-semibold flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5" />
            {cid.toUpperCase()} · INTERACTIVE SIMULATION ARCADE · {bundle.labs.length} LABS
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1 m-0">
            {bundle.meta.titleZh} · 交互仿真与动画实验室
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setPartFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              partFilter === 'all'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            全部 ({bundle.labs.length})
          </button>
          {bundle.parts.map((p) => {
            const cnt = bundle.labs.filter((l) => l.part === p.id).length;
            const lockedTab = cid === 'vlsi' && p.id === 'analog' && !isAnalogUnlocked;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPartFilter(p.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  partFilter === p.id
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {p.id === 'digital' ? 'Digital' : p.id === 'analog' ? 'Analog' : p.id === 'part1' ? 'Part I' : 'Part II'}
                {lockedTab ? <Lock className="w-3 h-3 text-[var(--accent-indigo)]" /> : ` (${cnt})`}
              </button>
            );
          })}
        </div>
      </div>

      {isAnalogLockedView ? (
        <AnalogLockCard
          title="VLSI Analog 交互仿真实验室（3 个）已加密锁定"
          subtitle="包含六大单级放大器/Cascode 实验室、差分对转向与半电路法、密勒波特图与 Op-Amp 矩阵。输入密码即可立即解密加载。"
        />
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lab Selector List */}
        <div className="lg:col-span-4 space-y-2">
          {filtered.map((lab, idx) => {
            const active = lab.id === selectedLab;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => handleSelect(lab.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono-tech text-[10.5px] font-bold text-[var(--text-muted)]">
                    LAB {String(idx + 1).padStart(2, '0')} · {lab.part.toUpperCase()}
                  </span>
                  <div className="flex gap-1">
                    {lab.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                  {lab.titleZh}
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                  {lab.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Lab Stage */}
        <div className="lg:col-span-8 space-y-3">
          <div className="studio-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-lg text-[var(--text-primary)] m-0">
                {currentMeta.titleZh}
              </h2>
              <div className="text-xs font-mono-tech text-[var(--text-muted)] mt-0.5">
                {currentMeta.titleEn}
              </div>
            </div>
            <Link
              to={`/${cid}/chapter/${currentMeta.chapterId}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-primary)]"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              查看对应章节讲义
            </Link>
          </div>

          <LabRenderer labId={currentMeta.id} caption={currentMeta.subtitle} />
        </div>
      </div>
      )}
    </div>
  );
};
