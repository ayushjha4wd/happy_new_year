import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

interface StarfieldCanvasProps {
  shootingStarsEnabled: boolean;
  animationsEnabled: boolean;
  triggerSignal: number;
  spawnOrigin?: { x: number; y: number } | null;
}

const STAR_COLORS = ['#F6F0E6', '#F3D9A4', '#E6C792', '#C2B8D8', '#D9B1B6'];

export function StarfieldCanvas({
  shootingStarsEnabled,
  animationsEnabled,
  triggerSignal,
  spawnOrigin,
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shootingRef = useRef<ShootingStar[]>([]);

  const spawnMeteor = (originX?: number, originY?: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const startX =
      typeof originX === 'number' ? originX : w * (0.08 + Math.random() * 0.45);
    const startY =
      typeof originY === 'number' ? originY : h * (0.06 + Math.random() * 0.28);
    const angle = Math.PI * (0.14 + Math.random() * 0.08);
    const speed = 11 + Math.random() * 6;
    shootingRef.current.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 130 + Math.random() * 85,
      life: 0,
      maxLife: 58 + Math.floor(Math.random() * 24),
      color: Math.random() < 0.72 ? '#F3D9A4' : '#F6F0E6',
    });
  };

  useEffect(() => {
    if (!shootingStarsEnabled || !animationsEnabled || triggerSignal === 0) return;
    if (spawnOrigin) {
      spawnMeteor(spawnOrigin.x, spawnOrigin.y);
    } else {
      spawnMeteor();
    }
  }, [triggerSignal, spawnOrigin, shootingStarsEnabled, animationsEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = animationsEnabled && !prefersReduced;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];

    const initStars = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.max(55, Math.floor((width * height) / 14000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.45 + Math.random() * 1.45,
        alpha: 0.25 + Math.random() * 0.65,
        speed: 0.008 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));
    };

    initStars();
    window.addEventListener('resize', initStars);

    let frameId = 0;
    let tick = 0;

    // One single opening shooting star crosses smoothly after load
    const introTimer = window.setTimeout(() => {
      if (shootingStarsEnabled && animate) {
        spawnMeteor(width * 0.14, height * 0.18);
      }
    }, 900);

    const periodicTimer = window.setInterval(() => {
      if (shootingStarsEnabled && animate && document.visibilityState === 'visible') {
        if (Math.random() < 0.62) spawnMeteor();
      }
    }, 7800);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      // Ambient stars
      for (const s of stars) {
        const twinkle = animate
          ? 0.55 + 0.45 * Math.sin(tick * s.speed + s.phase)
          : 1;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting stars
      for (let i = shootingRef.current.length - 1; i >= 0; i -= 1) {
        const m = shootingRef.current[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const progress = m.life / m.maxLife;
        const opacity =
          progress < 0.15
            ? progress / 0.15
            : Math.max(0, 1 - (progress - 0.15) / 0.85);

        if (m.life >= m.maxLife || m.x > width + 180 || m.y > height + 180) {
          shootingRef.current.splice(i, 1);
          continue;
        }

        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.length;
        const tailY = m.y - (m.vy / mag) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 248, 232, ${opacity})`);
        grad.addColorStop(0.22, `rgba(230, 199, 146, ${opacity * 0.72})`);
        grad.addColorStop(1, 'rgba(230, 199, 146, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = m.color;
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (animate) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', initStars);
      window.clearTimeout(introTimer);
      window.clearInterval(periodicTimer);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [shootingStarsEnabled, animationsEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
