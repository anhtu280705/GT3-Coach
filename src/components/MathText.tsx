import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTextSegment(raw: string): string {
  const escaped = escapeHtml(raw);
  // Support **bold** and `code` and line breaks
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium text-[var(--text-primary)]">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[var(--bg-raised)] font-mono text-[0.9em]">$1</code>')
    .replace(/\n/g, '<br/>');
}

/**
 * Renders strings containing $$display$$ and $inline$ LaTeX via KaTeX synchronously.
 * Zero flash, zero DOM race conditions, safe against XSS for plain text segments.
 */
export function renderMathToHtml(input: string): string {
  if (!input) return '';
  const parts: string[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        const expr = input.slice(i + 2, end).trim();
        try {
          parts.push(
            katex.renderToString(expr, {
              displayMode: true,
              throwOnError: false,
              strict: false,
            })
          );
        } catch {
          parts.push(`<code>${escapeHtml(expr)}</code>`);
        }
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let end = i + 1;
      while (end < len) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') {
          break;
        }
        end++;
      }
      if (end < len && input[end] === '$') {
        const expr = input.slice(i + 1, end);
        if (expr.length > 0 && !expr.startsWith(' ') && !expr.endsWith(' ')) {
          try {
            parts.push(
              katex.renderToString(expr, {
                displayMode: false,
                throwOnError: false,
                strict: false,
              })
            );
          } catch {
            parts.push(`<code>${escapeHtml(expr)}</code>`);
          }
          i = end + 1;
          continue;
        }
      }
    }

    // Plain text until next $
    const nextDollar = input.indexOf('$', i);
    if (nextDollar === -1) {
      parts.push(formatTextSegment(input.slice(i)));
      break;
    } else if (nextDollar === i) {
      parts.push('$');
      i++;
    } else {
      parts.push(formatTextSegment(input.slice(i, nextDollar)));
      i = nextDollar;
    }
  }

  return parts.join('');
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className }) => {
  const html = useMemo(() => renderMathToHtml(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});

MathText.displayName = 'MathText';
