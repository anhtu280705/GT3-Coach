import React, { useEffect, useRef } from 'react';

const CELEBRATE_EVENT = 'gt3:celebrate';

export function triggerCelebration(): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  window.dispatchEvent(new CustomEvent(CELEBRATE_EVENT));
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
}

const LIGHT_COLORS = ['#1d4ed8', '#15803d', '#f59e0b', '#0ea5e9'];
const DARK_COLORS = ['#6094fa', '#4cc38a', '#f5b942', '#38bdf8'];

export const CelebrationBurst: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const startLoop = () => {
      if (rafRef.current !== null) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const tick = () => {
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;
        if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        ctx.clearRect(0, 0, width, height);
        const next: Particle[] = [];

        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;

          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.24;
          p.vx *= 0.985;
          p.rot += p.vrot;

          const alpha = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 1.8));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
          next.push(p);
        }

        particlesRef.current = next;
        if (next.length > 0) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, width, height);
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const handleCelebrate = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const originX = window.innerWidth * 0.5;
      const originY = Math.min(window.innerHeight * 0.26, 220);

      for (let i = 0; i < 30; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.55;
        const speed = 5 + Math.random() * 6.5;
        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 120,
          y: originY + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          w: 6 + Math.random() * 4,
          h: 3.5 + Math.random() * 3,
          color: palette[i % palette.length],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.26,
          life: 0,
          maxLife: 58 + Math.floor(Math.random() * 20),
        });
      }

      startLoop();
    };

    window.addEventListener(CELEBRATE_EVENT, handleCelebrate);
    return () => {
      window.removeEventListener(CELEBRATE_EVENT, handleCelebrate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[60]"
    />
  );
};
