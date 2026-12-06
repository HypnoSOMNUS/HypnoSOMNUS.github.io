import React, { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { FlaskConical, BookOpen } from 'lucide-react';
import { getCourseBundle } from '../data/registry';
import { AnyLabId } from '../types/course';
import { LabRenderer } from '../components/LabRenderer';

export const LabsGalleryPage: React.FC = () => {
  const { courseId } = useParams();
  const bundle = getCourseBundle(courseId);
  const [searchParams, setSearchParams] = useSearchParams();
  const [partFilter, setPartFilter] = useState<string>('all');

  const paramLab = searchParams.get('lab') as AnyLabId | null;
  const defaultLab = bundle?.labs[0]?.id;
  const [selectedLab, setSelectedLab] = useState<AnyLabId | undefined>(
    paramLab && bundle?.labs.some((l) => l.id === paramLab) ? paramLab : defaultLab,
  );

  useEffect(() => {
    setPartFilter('all');
    if (bundle) {
      if (paramLab && bundle.labs.some((l) => l.id === paramLab)) {
        setSelectedLab(paramLab);
      } else {
        setSelectedLab(bundle.labs[0]?.id);
      }
    }
  }, [courseId, paramLab, bundle]);

  if (!bundle || !selectedLab) {
    return <Navigate to="/" replace />;
  }

  const cid = bundle.meta.id;
  const filtered = bundle.labs.filter((l) => (partFilter === 'all' ? true : l.part === partFilter));
  const currentMeta = bundle.labs.find((l) => l.id === selectedLab) || bundle.labs[0];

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
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPartFilter(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  partFilter === p.id
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {p.id === 'digital' ? 'Digital' : p.id === 'analog' ? 'Analog' : p.id === 'part1' ? 'Part I' : 'Part II'} ({cnt})
              </button>
            );
          })}
        </div>
      </div>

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
    </div>
  );
};
