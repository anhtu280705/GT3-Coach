import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EXAMS } from '../data/examsData';
import { TOPICS } from '../data/topicsData';

const TOTAL_EXERCISES = TOPICS.reduce((sum, t) => sum + t.exercises.length, 0);

interface SplashIntroProps {
  doneTopicsCount: number;
  totalTopics: number;
  xp: number;
  onLeaving?: () => void;
  onDone: () => void;
}

const FLOATING_SYMBOLS = [
  { sym: '∑', pos: 'top-[14%] left-[12%] text-4xl sm:text-5xl', dur: '3.6s', delay: '0s' },
  { sym: '∂', pos: 'top-[22%] right-[14%] text-4xl sm:text-5xl', dur: '4.1s', delay: '0.4s' },
  { sym: 'ℒ', pos: 'bottom-[26%] left-[16%] text-5xl sm:text-6xl', dur: '3.8s', delay: '0.8s' },
  { sym: '∞', pos: 'bottom-[18%] right-[15%] text-4xl sm:text-5xl', dur: '4.3s', delay: '0.2s' },
  { sym: 'π', pos: 'top-[48%] left-[7%] text-3xl sm:text-4xl', dur: '3.4s', delay: '0.6s' },
  { sym: 'dx', pos: 'top-[54%] right-[8%] text-2xl sm:text-3xl font-mono', dur: '3.9s', delay: '1.0s' },
];

export const SplashIntro: React.FC<SplashIntroProps> = ({
  doneTopicsCount,
  totalTopics,
  xp,
  onLeaving,
  onDone,
}) => {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>('visible');
  const triggeredRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const onLeavingRef = useRef(onLeaving);
  onLeavingRef.current = onLeaving;
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const startLeaving = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setPhase('leaving');
    onLeavingRef.current?.();
    exitTimerRef.current = window.setTimeout(() => {
      setPhase('gone');
      onDoneRef.current();
    }, 360);
  }, []);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPhase('gone');
      onDoneRef.current();
      return;
    }

    const autoTimer = window.setTimeout(() => {
      startLeaving();
    }, 1050);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startLeaving();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(autoTimer);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [startLeaving]);

  if (phase === 'gone') return null;

  const hasProgress = xp > 0 || doneTopicsCount > 0;

  return (
    <div
      role="dialog"
      aria-label="Màn hình mở đầu GT3 Coach"
      onClick={startLeaving}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[var(--bg-page)] text-[var(--text-primary)] select-none cursor-pointer overflow-hidden ${
        phase === 'leaving'
          ? 'opacity-0 -translate-y-3 scale-[1.015] pointer-events-none transition-[opacity,transform] duration-[360ms] ease-[var(--ease-out)]'
          : 'opacity-100 translate-y-0 scale-100'
      }`}
    >
      {/* Subtle floating math symbols */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {FLOATING_SYMBOLS.map((item) => (
          <span
            key={item.sym}
            className={`absolute font-serif text-[var(--text-primary)] opacity-[0.07] ui-splash-float ${item.pos}`}
            style={{
              animationDuration: item.dur,
              animationDelay: item.delay,
            }}
          >
            {item.sym}
          </span>
        ))}
      </div>

      {/* Main centered content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Badge with subtle SVG ring */}
        <div className="relative flex items-center justify-center mb-5 ui-splash-badge">
          <svg
            className="w-24 h-24 text-[var(--accent)] opacity-25"
            viewBox="0 0 96 96"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="48"
              cy="48"
              r="42"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle
              cx="48"
              cy="48"
              r="36"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
            />
          </svg>
          <div
            className="absolute w-16 h-16 rounded-2xl bg-[var(--accent)] text-[var(--accent-text)] font-serif text-3xl flex items-center justify-center"
            style={{ boxShadow: 'var(--shadow-float)' }}
          >
            ∫
          </div>
        </div>

        <h1
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] ui-stagger"
          style={{ '--stagger-delay': '80ms' } as React.CSSProperties}
        >
          GT3 Coach
        </h1>

        <p
          className="mt-1.5 text-sm text-[var(--text-secondary)] ui-stagger"
          style={{ '--stagger-delay': '160ms' } as React.CSSProperties}
        >
          Giải tích 3 · HUST MI1131 · Mục tiêu 7.0+
        </p>

        <div
          className="mt-4 inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-raised)] border border-[var(--border-hairline)] text-[var(--text-secondary)] ui-stagger"
          style={{ '--stagger-delay': '240ms' } as React.CSSProperties}
        >
          {hasProgress
            ? `Tiến độ: ${doneTopicsCount}/${totalTopics} dạng · ${xp} XP`
            : `${TOPICS.length} dạng cốt lõi · ${TOTAL_EXERCISES} bài luyện · ${EXAMS.length} đề thi`}
        </div>

        {/* Sweep progress bar */}
        <div
          className="mt-6 w-36 h-1 rounded-full bg-[var(--bg-raised)] overflow-hidden"
          aria-hidden="true"
        >
          <div className="h-full w-full rounded-full bg-[var(--accent)] ui-splash-bar" />
        </div>

        <span
          className="mt-4 text-[11px] text-[var(--text-muted)] ui-stagger"
          style={{ '--stagger-delay': '300ms' } as React.CSSProperties}
        >
          Nhấn bất kỳ để vào ngay
        </span>
      </div>
    </div>
  );
};
