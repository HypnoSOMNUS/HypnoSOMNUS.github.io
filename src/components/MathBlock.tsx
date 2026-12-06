import React, { useMemo, useState } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  cloze?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  display = false,
  cloze = false,
  className = '',
}) => {
  const [revealed, setRevealed] = useState(false);

  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  const isBlurred = cloze && !revealed;

  return (
    <span
      onClick={cloze ? () => setRevealed((r) => !r) : undefined}
      title={cloze ? (revealed ? '点击重新遮罩' : '悬停或点击揭晓公式') : undefined}
      className={`${display ? 'block' : 'inline-block'} ${
        isBlurred ? 'cloze-blurred rounded-md px-1.5 py-0.5 bg-[var(--accent-primary-soft)]' : ''
      } ${cloze && revealed ? 'cloze-revealed cursor-pointer' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders bilingual prose with inline `$...$` KaTeX math and `**bold**` / `` `code` `` spans.
 */
export const RichText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    // Tokenize $...$ first, then **...**, then `...`
    const regex = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g;
    return text.split(regex).filter(Boolean);
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathFormula key={idx} latex={part.slice(1, -1)} />;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-[var(--text-primary)]">
              <RichText text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="font-mono-tech text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--accent-primary)]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
