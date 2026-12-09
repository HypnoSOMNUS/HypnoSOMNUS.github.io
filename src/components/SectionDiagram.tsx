import React, { useState, useEffect } from 'react';
import { Maximize2, X, CircuitBoard } from 'lucide-react';
import { ChapterDiagram } from '../types/course';
import { RichText } from './MathBlock';

export const SectionDiagram: React.FC<{ diagram: ChapterDiagram }> = ({ diagram }) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  return (
    <>
      <figure className="my-5 studio-card rounded-2xl overflow-hidden border border-[var(--border-subtle)] m-0">
        <figcaption className="px-4 py-2.5 bg-[var(--bg-subtle)]/75 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-mono-tech font-semibold bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] shrink-0">
              <CircuitBoard className="w-3 h-3" />
              图示
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] truncate">
              {diagram.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono-tech text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shrink-0"
            title="点击放大查看高清矢量图"
          >
            <Maximize2 className="w-3 h-3" />
            <span className="hidden sm:inline">放大</span>
          </button>
        </figcaption>

        <div
          onClick={() => setZoomed(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setZoomed(true);
            }
          }}
          aria-label={`放大查看图示：${diagram.title}`}
          className="p-3 sm:p-4 bg-[var(--bg-elevated)]/65 overflow-x-auto cursor-zoom-in group"
        >
          <div
            className="w-full min-w-[540px] max-w-[840px] mx-auto [&_svg]:w-full [&_svg]:h-auto [&_svg]:block select-none"
            dangerouslySetInnerHTML={{ __html: diagram.svg }}
          />
        </div>

        {diagram.caption && (
          <div className="px-4 py-2.5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]/70 text-xs text-[var(--text-secondary)] leading-relaxed">
            <RichText text={diagram.caption} />
          </div>
        )}
      </figure>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setZoomed(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] studio-card rounded-3xl overflow-hidden flex flex-col border border-[var(--border-strong)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[var(--bg-subtle)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <CircuitBoard className="w-4 h-4 text-[var(--accent-indigo)] shrink-0" />
                <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                  {diagram.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                aria-label="关闭大图"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[var(--bg-elevated)] overflow-auto flex-1">
              <div
                className="w-full max-w-[960px] mx-auto [&_svg]:w-full [&_svg]:h-auto [&_svg]:block"
                dangerouslySetInnerHTML={{ __html: diagram.svg }}
              />
            </div>
            {diagram.caption && (
              <div className="px-5 py-3 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                <RichText text={diagram.caption} />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
