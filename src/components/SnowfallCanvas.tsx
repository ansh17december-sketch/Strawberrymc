import { useEffect, useRef } from 'react';

interface SnowfallCanvasProps {
  enabled: boolean;
  intensity?: 'light' | 'medium' | 'blizzard';
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  phase: number;
}

export default function SnowfallCanvas({
  enabled,
  intensity = 'medium',
}: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize);

    const baseCount =
      intensity === 'light' ? 28 : intensity === 'blizzard' ? 86 : 52;
    const flakeCount = width < 768 ? Math.round(baseCount * 0.55) : baseCount;
    const speedMult = intensity === 'light' ? 0.75 : intensity === 'blizzard' ? 1.45 : 1;

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.5 + (i % 3) * 0.8,
      speedY: (0.7 + Math.random() * 1.1) * speedMult,
      speedX: (Math.random() - 0.5) * 0.4 * speedMult,
      opacity: 0.3 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    let tick = 0;
    let lastTime = 0;
    const render = (now: number) => {
      animationId = window.requestAnimationFrame(render);
      if (now - lastTime < 32) return; // ~30fps smooth lightweight snow
      lastTime = now;
      tick += 0.025;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(tick + flake.phase) * 0.35;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 250, 252, ${flake.opacity})`;
        ctx.fill();
      }
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [enabled, intensity]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="snowfall-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
