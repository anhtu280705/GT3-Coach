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

/**
 * Renders strings containing $$display$$ and $inline$ LaTeX via KaTeX synchronously.
 * Extracts math into placeholders FIRST so markdown (**bold**, `code`, \n) works
 * seamlessly even when spanning across inline math expressions.
 */
export function renderMathToHtml(input: string): string {
  if (!input) return '';

  const mathTokens: string[] = [];
  let tokenized = '';
  let i = 0;
  const len = input.length;

  while (i < len) {
    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        const expr = input.slice(i + 2, end).trim();
        let rendered: string;
        try {
          rendered = katex.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
        } catch {
          rendered = `<code>${escapeHtml(expr)}</code>`;
        }
        const idx = mathTokens.length;
        mathTokens.push(rendered);
        tokenized += `\u0000MATH_${idx}\u0000`;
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
          let rendered: string;
          try {
            rendered = katex.renderToString(expr, {
              displayMode: false,
              throwOnError: false,
              strict: false,
            });
          } catch {
            rendered = `<code>${escapeHtml(expr)}</code>`;
          }
          const idx = mathTokens.length;
          mathTokens.push(rendered);
          tokenized += `\u0000MATH_${idx}\u0000`;
          i = end + 1;
          continue;
        }
      }
    }

    tokenized += input[i];
    i++;
  }

  // Format escaped plain text (bold spans cleanly across math placeholders)
  let html = escapeHtml(tokenized)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium text-[var(--text-primary)]">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[var(--bg-raised)] font-mono text-[0.9em]">$1</code>')
    .replace(/\n/g, '<br/>');

  // Restore rendered KaTeX HTML
  html = html.replace(/\u0000MATH_(\d+)\u0000/g, (_, n: string) => mathTokens[Number(n)] ?? '');

  return html;
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className }) => {
  const html = useMemo(() => renderMathToHtml(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});

MathText.displayName = 'MathText';
