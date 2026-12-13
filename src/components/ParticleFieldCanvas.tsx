'use client';

import { useEffect, useRef } from 'react';

interface Props {
  onHoldChange?: (holding: boolean) => void;
}

interface Particle {
  theta: number;
  phi: number;
  baseR: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

export default function ParticleFieldCanvas({ onHoldChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (finePointer) {
      document.documentElement.classList.add('has-custom-cursor');
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvas && ctx) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();

    // Build 3D spherical swarm inspired by niceunderground.xyz
    const palette = [
      '#d5d1c7',
      '#d5d1c7',
      '#fffaeb',
      '#d5d1c7',
      '#ffd900',
      '#39ff70',
      '#38bdf8',
    ];
    const count = reduceMotion ? 130 : 380;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      theta: Math.random() * Math.PI * 2,
      phi: Math.acos(2 * Math.random() - 1),
      baseR: 70 + Math.pow(Math.random(), 0.72) * 320,
      speed: (0.0012 + Math.random() * 0.0026) * (i % 2 === 0 ? 1 : -1),
      size: 0.8 + Math.random() * 1.55,
      color: palette[i % palette.length],
      alpha: 0.22 + Math.random() * 0.62,
    }));

    let mouseX = width * 0.5;
    let mouseY = height * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let rotX = 0;
    let rotY = 0;
    let isHolding = false;
    let breatheScale = 1;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor="hover"]');
      if (ringRef.current) {
        ringRef.current.classList.toggle('is-hover', Boolean(interactive));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, aside, dialog')) return;
      isHolding = true;
      onHoldChange?.(true);
    };

    const onPointerUp = () => {
      if (isHolding) {
        isHolding = false;
        onHoldChange?.(false);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    let rafId = 0;
    const render = () => {
      if (!document.hidden) {
        // Smooth magnetic ring lag
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
        }

        if (ctx) {
          ctx.clearRect(0, 0, width, height);

          // Fade particle intensity slightly deep down the page so white paper sections stay crisp
          const scrollFade = Math.max(0.18, 1 - window.scrollY / (height * 1.4));

          const targetBreathe = isHolding ? 1.85 : 1;
          breatheScale += (targetBreathe - breatheScale) * 0.065;

          const targetRotY = ((mouseX / Math.max(1, width)) - 0.5) * 0.85;
          const targetRotX = ((mouseY / Math.max(1, height)) - 0.5) * 0.65;
          rotY += (targetRotY - rotY) * 0.04;
          rotX += (targetRotX - rotX) * 0.04;

          const cx = width * 0.5;
          const cy = height * 0.48;
          const fov = 560;

          const cosY = Math.cos(rotY);
          const sinY = Math.sin(rotY);
          const cosX = Math.cos(rotX);
          const sinX = Math.sin(rotX);

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (!reduceMotion) {
              p.theta += p.speed * (isHolding ? 2.4 : 1);
            }

            const r = p.baseR * breatheScale;
            const sinPhi = Math.sin(p.phi);
            const x0 = r * sinPhi * Math.cos(p.theta);
            const y0 = r * Math.cos(p.phi);
            const z0 = r * sinPhi * Math.sin(p.theta);

            // Rotate Y then X
            const x1 = x0 * cosY - z0 * sinY;
            const z1 = z0 * cosY + x0 * sinY;
            const y2 = y0 * cosX - z1 * sinX;
            const z2 = z1 * cosX + y0 * sinX;

            const perspective = fov / Math.max(120, fov + z2 + 240);
            const sx = cx + x1 * perspective;
            const sy = cy + y2 * perspective;

            if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) continue;

            ctx.globalAlpha = Math.min(1, p.alpha * perspective * scrollFade);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(sx, sy, Math.max(0.55, p.size * perspective), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.cancelAnimationFrame(rafId);
    };
  }, [onHoldChange]);

  return (
    <>
      <canvas ref={canvasRef} className="particle-field-canvas" aria-hidden="true" />
      <div className="nu-cursor-layer" aria-hidden="true">
        <div ref={dotRef} className="nu-cursor-dot">
          <span />
        </div>
        <div ref={ringRef} className="nu-cursor-ring">
          <span />
        </div>
      </div>
    </>
  );
}
