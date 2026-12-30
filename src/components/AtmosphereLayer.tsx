import { useEffect, useMemo, useRef } from 'react';

interface AtmosphereLayerProps {
  petalsEnabled: boolean;
  goldParticlesEnabled: boolean;
  burstSignal: number;
}

interface GoldParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  burst?: boolean;
  life?: number;
  maxLife?: number;
}

export function AtmosphereLayer({
  petalsEnabled,
  goldParticlesEnabled,
  burstSignal,
}: AtmosphereLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<GoldParticle[]>([]);

  const petals = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const fills = ['#8F2444', '#A63053', '#5C142D', '#C97B8E', '#D69AA9'];
      return {
        id: i,
        left: `${(i * 7.3 + (i % 3) * 1.9) % 98}%`,
        size: 13 + (i % 4) * 4,
        duration: `${13 + (i % 5) * 3.1}s`,
        delay: `${(i * 1.4) % 12}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (45 + (i % 4) * 28)}px`,
        fill: fills[i % fills.length],
        opacity: 0.42 + (i % 3) * 0.14,
      };
    });
  }, []);

  // Golden dust burst when opening rose blooms
  useEffect(() => {
    if (!goldParticlesEnabled || burstSignal === 0) return;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.36;
    for (let i = 0; i < 42; i += 1) {
      const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.25;
      const speed = 1.4 + Math.random() * 3.6;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        r: 1.2 + Math.random() * 2.2,
        alpha: 0.95,
        phase: Math.random() * Math.PI * 2,
        speed: 0.04,
        burst: true,
        life: 0,
        maxLife: 65 + Math.floor(Math.random() * 35),
      });
    }
  }, [burstSignal, goldParticlesEnabled]);

  useEffect(() => {
    if (!goldParticlesEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 22000)));
      const base: GoldParticle[] = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -(0.14 + Math.random() * 0.3),
        r: 0.75 + Math.random() * 1.9,
        alpha: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.014 + Math.random() * 0.025,
      }));
      particlesRef.current = base;
    };

    init();
    window.addEventListener('resize', init);

    let frameId = 0;
    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const p = particlesRef.current[i];

        if (p.burst) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.03;
          p.vx *= 0.985;
          p.life = (p.life ?? 0) + 1;
          const fade = Math.max(0, 1 - p.life / (p.maxLife ?? 70));
          if (fade <= 0) {
            particlesRef.current.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = fade;
          ctx.fillStyle = '#F5E4BE';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (!reduced) {
          p.x += p.vx + Math.sin(tick * 0.008 + p.phase) * 0.14;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const shimmer = reduced
          ? 0.85
          : 0.55 + 0.45 * Math.sin(tick * p.speed + p.phase);
        const a = p.alpha * shimmer;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        grad.addColorStop(0, `rgba(245, 228, 190, ${a})`);
        grad.addColorStop(0.45, `rgba(216, 183, 121, ${a * 0.45})`);
        grad.addColorStop(1, 'rgba(216, 183, 121, 0)');

        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', init);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [goldParticlesEnabled]);

  return (
    <>
      {goldParticlesEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[1]"
        />
      )}

      {petalsEnabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none overflow-hidden z-[2]"
        >
          {petals.map((p) => (
            <svg
              key={p.id}
              viewBox="0 0 28 36"
              className="falling-petal"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 1.28)}px`,
                animationDuration: p.duration,
                animationDelay: p.delay,
                opacity: p.opacity,
                ['--drift-x' as string]: p.driftX,
              }}
            >
              <path
                d="M14 2 C24 6, 27 20, 16 33 C11 29, 3 20, 5 10 C6 5, 10 3, 14 2 Z"
                fill={p.fill}
              />
              <path
                d="M14 6 C18 11, 19 20, 15 29"
                stroke="#F0C9D1"
                strokeOpacity="0.32"
                strokeWidth="0.7"
                fill="none"
              />
            </svg>
          ))}
        </div>
      )}
    </>
  );
}
