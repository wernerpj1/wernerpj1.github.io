'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
  onProgress,
}: {
  children: React.ReactNode;
  onProgress?: (p: number) => void;
}) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleNativeProgress = () => {
      if (!onProgress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      onProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    if (reduceMotion) {
      window.addEventListener('scroll', handleNativeProgress, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeProgress);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      handleNativeProgress();
    });

    const tickerFn = (time: number) => {
      if (document.hidden) return;
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshTimeout);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, [onProgress]);

  return <>{children}</>;
}
