'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, animate } from 'motion/react';
import type { PortfolioCopy } from '@/data/portfolioContent';

interface Props {
  copy: PortfolioCopy['robot'];
  isBlocked?: boolean;
  externalThought?: string | null;
  onJumpToContact?: () => void;
}

interface Point {
  x: number;
  y: number;
}

const WIDGET_W = 92;
const WIDGET_H = 110;

export default function WalkingRobotCompanion({
  copy,
  isBlocked = false,
  externalThought,
  onJumpToContact,
}: Props) {
  const posX = useMotionValue(980);
  const posY = useMotionValue(560);
  const dragTilt = useMotionValue(0);

  const pupilsRef = useRef<SVGGElement | null>(null);
  const chassisRef = useRef<SVGGElement | null>(null);
  const legLeftRef = useRef<SVGGElement | null>(null);
  const legRightRef = useRef<SVGGElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);

  const mountedRef = useRef(false);
  const walkAnimRef = useRef<number | null>(null);
  const walkFlagRef = useRef(false);
  const hoveredRef = useRef(false);
  const cooldownUntilRef = useRef<number>(0);
  const recentSpotsRef = useRef<Point[]>([]);
  const scrollBiasYRef = useRef<number>(0);
  const lookDirRef = useRef<Point>({ x: 0, y: 0 });

  // Live screen-reading state: what element on screen W-01 is looking at & reading
  const lastReadTopicRef = useRef<string>('');
  const readingTargetPointRef = useRef<Point | null>(null);
  const readingEyesUntilRef = useRef<number>(0);
  const pendingThoughtRef = useRef<string | null>(null);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastTime: number;
    vx: number;
    moved: boolean;
  } | null>(null);

  const [mounted, setMounted] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right'>('left');
  const [consoleText, setConsoleText] = useState(copy.thoughts.welcome);
  const [meters, setMeters] = useState({ energy: 94, context: 96, curiosity: 92 });

  const bubbleTimerRef = useRef<number | null>(null);
  const readingBadgeTimerRef = useRef<number | null>(null);

  const resetLegPose = useCallback(() => {
    legLeftRef.current?.setAttribute('transform', 'translate(0, 0)');
    legRightRef.current?.setAttribute('transform', 'translate(0, 0)');
    chassisRef.current?.setAttribute('transform', 'translate(0, 0) rotate(0 68 62)');
    shadowRef.current?.setAttribute('rx', '25');
  }, []);

  const showThought = useCallback(
    (msg: string, duration = 5600, markAsReading = false) => {
      if (isOpen || isBlocked) return;
      if (walkFlagRef.current || dragRef.current?.active) {
        pendingThoughtRef.current = msg;
        return;
      }
      const vw = window.innerWidth || 1280;
      setBubbleSide(posX.get() > vw * 0.46 ? 'left' : 'right');
      setBubble(msg);
      setConsoleText(msg);

      if (markAsReading) {
        setIsReading(true);
        if (readingBadgeTimerRef.current) {
          window.clearTimeout(readingBadgeTimerRef.current);
        }
        readingBadgeTimerRef.current = window.setTimeout(() => {
          setIsReading(false);
        }, duration);
      }

      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => {
        setBubble(null);
      }, duration);
    },
    [isBlocked, isOpen, posX]
  );

  const stopCurrentWalk = useCallback(() => {
    if (walkAnimRef.current !== null) {
      window.cancelAnimationFrame(walkAnimRef.current);
      walkAnimRef.current = null;
    }
    walkFlagRef.current = false;
    setIsWalking(false);
    resetLegPose();

    if (pendingThoughtRef.current) {
      const queued = pendingThoughtRef.current;
      pendingThoughtRef.current = null;
      window.setTimeout(() => {
        showThought(queued, 5400, true);
      }, 80);
    }
  }, [resetLegPose, showThought]);

  // Initial placement on client mount
  useEffect(() => {
    const vw = document.documentElement.clientWidth || window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const initX = Math.max(16, vw - (vw <= 680 ? 104 : 142));
    const initY = Math.max(70, vh - (vw <= 680 ? 138 : 174));
    posX.set(initX);
    posY.set(initY);
    recentSpotsRef.current = [{ x: initX, y: initY }];
    mountedRef.current = true;
    setMounted(true);

    const welcomeTimer = window.setTimeout(() => {
      showThought(copy.thoughts.welcome, 4800, false);
    }, 1500);

    return () => window.clearTimeout(welcomeTimer);
  }, [copy.thoughts.welcome, posX, posY, showThought]);

  // Sync language change
  useEffect(() => {
    setConsoleText(copy.thoughts.welcome);
    lastReadTopicRef.current = '';
  }, [copy.thoughts.welcome]);

  // External hover/section thoughts (e.g. hovering optical wheel items!)
  useEffect(() => {
    if (!externalThought || !mountedRef.current) return;
    showThought(externalThought, 5200, true);
  }, [externalThought, showThought]);

  // Obstacle-aware whitespace waypoint selector (optionally biased near an element being read!)
  const pickWhitespaceWaypoint = useCallback(
    (nearRect?: DOMRect | null): Point | null => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 300 || vh < 360) return null;

      const isMobile = vw <= 680;
      const minX = isMobile ? 16 : 28;
      const maxX = Math.max(minX + 16, vw - WIDGET_W - (isMobile ? 16 : 28));
      const minY = 64;
      const maxY = Math.max(minY + 20, vh - WIDGET_H - 44);

      const obstacleEls = document.querySelectorAll(
        '[data-robot-avoid="true"], .nu-btn, .service-open, .nu-floating-preview'
      );
      const obstacles: DOMRect[] = [];
      obstacleEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh && r.width > 10 && r.height > 10) {
          obstacles.push(r);
        }
      });

      const curX = posX.get();
      const curY = posY.get();

      let bestPoint: Point | null = null;
      let bestScore = -Infinity;

      for (let i = 0; i < 42; i++) {
        // On narrow mobile screens, favor side gutters & bottom/top breathing room so text stays clean
        const cx = isMobile
          ? i % 2 === 0
            ? maxX - Math.random() * 28
            : minX + Math.random() * 28
          : minX + Math.random() * (maxX - minX);
        const cy = minY + Math.random() * (maxY - minY);
        const dist = Math.hypot(cx - curX, cy - curY);

        if (dist < (isMobile ? 70 : 125) || dist > 600) continue;

        let overlaps = 0;
        const pad = isMobile ? 8 : 16;
        for (let j = 0; j < obstacles.length; j++) {
          const ob = obstacles[j];
          const hit =
            cx + WIDGET_W + pad > ob.left &&
            cx - pad < ob.right &&
            cy + WIDGET_H + pad > ob.top &&
            cy - pad < ob.bottom;
          if (hit) overlaps++;
        }

        let score = overlaps === 0 ? 85 : -overlaps * 45;

        // If W-01 is walking to read a specific block on screen, bias vertical alignment near that block!
        if (nearRect) {
          const targetY = Math.max(minY, Math.min(maxY, nearRect.top + nearRect.height * 0.45));
          const vertDiff = Math.abs(cy - targetY);
          score += Math.max(0, 38 - vertDiff * 0.14);
        }

        const edgeAffinity = Math.abs(cx - vw * 0.5) / (vw * 0.5);
        score += edgeAffinity * 20;

        for (const prev of recentSpotsRef.current) {
          const dPrev = Math.hypot(cx - prev.x, cy - prev.y);
          if (dPrev < 140) score -= 24;
        }

        if (scrollBiasYRef.current !== 0) {
          const dy = cy - curY;
          if (Math.sign(dy) === Math.sign(scrollBiasYRef.current)) {
            score += 12;
          }
        }

        score += Math.random() * 14;

        if (score > bestScore) {
          bestScore = score;
          bestPoint = { x: cx, y: cy };
        }
      }

      return bestPoint;
    },
    [posX, posY]
  );

  // Execute smoothstep walk with articulated SVG leg cycle & chassis bob
  const startWalkTo = useCallback(
    (target: Point, arrivalThought?: string | null) => {
      if (walkAnimRef.current !== null) {
        window.cancelAnimationFrame(walkAnimRef.current);
        walkAnimRef.current = null;
      }
      setBubble(null);
      if (arrivalThought) {
        pendingThoughtRef.current = arrivalThought;
      }

      const startX = posX.get();
      const startY = posY.get();
      const dx = target.x - startX;
      const dy = target.y - startY;
      const dist = Math.hypot(dx, dy);
      if (dist < 22) {
        if (pendingThoughtRef.current) {
          const q = pendingThoughtRef.current;
          pendingThoughtRef.current = null;
          showThought(q, 5400, true);
        }
        return;
      }

      const duration = Math.max(1450, Math.min(3700, (dist / 128) * 1000));
      const startTime = performance.now();
      const dirSign = dx >= 0 ? 1 : -1;

      lookDirRef.current = {
        x: (dx / dist) * 5.5,
        y: (dy / dist) * 4,
      };

      walkFlagRef.current = true;
      setIsWalking(true);

      const stepFrame = (now: number) => {
        if (
          !walkFlagRef.current ||
          hoveredRef.current ||
          dragRef.current?.active ||
          isOpen ||
          isBlocked ||
          document.hidden
        ) {
          stopCurrentWalk();
          return;
        }

        const rawT = Math.max(0, Math.min(1, (now - startTime) / duration));
        const smoothT = rawT * rawT * (3 - 2 * rawT);

        posX.set(startX + dx * smoothT);
        posY.set(startY + dy * smoothT);

        const stride = Math.sin(((now - startTime) / 1000) * Math.PI * 5.6);
        const legLiftL = Math.max(-5, Math.min(5, stride * 4.6));
        const legLiftR = Math.max(-5, Math.min(5, -stride * 4.6));
        const bobY = -Math.abs(stride) * 3.4;
        const leanDeg = dirSign * 3.2 * Math.sin(rawT * Math.PI);

        legLeftRef.current?.setAttribute(
          'transform',
          `translate(${(stride * 2.2 * dirSign).toFixed(1)}, ${legLiftL.toFixed(1)})`
        );
        legRightRef.current?.setAttribute(
          'transform',
          `translate(${(-stride * 2.2 * dirSign).toFixed(1)}, ${legLiftR.toFixed(1)})`
        );
        chassisRef.current?.setAttribute(
          'transform',
          `translate(0, ${bobY.toFixed(1)}) rotate(${leanDeg.toFixed(1)} 68 62)`
        );
        shadowRef.current?.setAttribute(
          'rx',
          (25 - Math.abs(stride) * 3.2).toFixed(1)
        );

        if (rawT < 1) {
          walkAnimRef.current = window.requestAnimationFrame(stepFrame);
        } else {
          recentSpotsRef.current = [
            target,
            ...recentSpotsRef.current.slice(0, 5),
          ];
          lookDirRef.current = { x: 0, y: 0 };
          stopCurrentWalk();
        }
      };

      walkAnimRef.current = window.requestAnimationFrame(stepFrame);
    },
    [isBlocked, isOpen, posX, posY, showThought, stopCurrentWalk]
  );

  // LIVE SCREEN READER: as user scrolls down the site, W-01 reads whichever [data-robot-read] block is passing on screen!
  useEffect(() => {
    let debounceTimer: number | null = null;
    let lastScrollY = window.scrollY;

    const inspectVisibleScreenContent = () => {
      if (
        document.hidden ||
        isOpen ||
        isBlocked ||
        dragRef.current?.active
      ) {
        return;
      }

      const vh = window.innerHeight || 800;
      const readingFocusY = vh * 0.38;
      const candidates = document.querySelectorAll<HTMLElement>('[data-robot-read]');

      let bestEl: HTMLElement | null = null;
      let bestDist = Infinity;

      candidates.forEach((el) => {
        const text = el.getAttribute('data-robot-read');
        if (!text) return;
        const r = el.getBoundingClientRect();
        // Element must actually be visible inside the viewport
        if (r.bottom < 80 || r.top > vh - 80 || r.height < 16) return;
        // For stacked sticky dossiers, prefer the highest-index visible sheet near reading band
        const center = Math.max(r.top, Math.min(r.bottom, readingFocusY));
        const dist = Math.abs(center - readingFocusY) + Math.abs(r.top - readingFocusY) * 0.35;
        if (dist <= bestDist) {
          bestDist = dist;
          bestEl = el;
        }
      });

      if (!bestEl) return;
      const foundEl = bestEl as HTMLElement;
      const topic = foundEl.getAttribute('data-robot-topic') || '';
      const readComment = foundEl.getAttribute('data-robot-read') || '';
      if (!readComment || topic === lastReadTopicRef.current) return;

      lastReadTopicRef.current = topic;
      const rect = foundEl.getBoundingClientRect();

      // Point W-01's eyes directly toward the text block it is reading for 4.5s!
      readingTargetPointRef.current = {
        x: rect.left + Math.min(260, rect.width * 0.4),
        y: Math.max(80, Math.min(vh - 80, rect.top + Math.min(120, rect.height * 0.35))),
      };
      readingEyesUntilRef.current = performance.now() + 4800;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const canWalk =
        !reduce &&
        !hoveredRef.current &&
        performance.now() >= cooldownUntilRef.current;

      if (canWalk) {
        const curY = posY.get();
        const blockMidY = Math.max(90, Math.min(vh - 140, rect.top + 80));
        // Walk near the newly scrolled block if W-01 isn't already close by
        if (Math.abs(curY - blockMidY) > 150 && !walkFlagRef.current) {
          const spot = pickWhitespaceWaypoint(rect);
          if (spot) {
            startWalkTo(spot, readComment);
            return;
          }
        }
      }

      showThought(readComment, 5600, true);
    };

    const onScroll = () => {
      const cur = window.scrollY;
      scrollBiasYRef.current = cur - lastScrollY;
      lastScrollY = cur;

      if (debounceTimer) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(inspectVisibleScreenContent, 380);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (debounceTimer) window.clearTimeout(debounceTimer);
    };
  }, [isBlocked, isOpen, pickWhitespaceWaypoint, posY, showThought, startWalkTo]);

  // Autonomous idle roaming when user pauses without scrolling
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      posX.set(Math.max(12, Math.min(vw - WIDGET_W - 12, posX.get())));
      posY.set(Math.max(56, Math.min(vh - WIDGET_H - 32, posY.get())));
    };

    window.addEventListener('resize', onResize, { passive: true });

    const scheduler = window.setInterval(() => {
      if (
        document.hidden ||
        walkFlagRef.current ||
        hoveredRef.current ||
        dragRef.current?.active ||
        isOpen ||
        isBlocked ||
        performance.now() < cooldownUntilRef.current
      ) {
        return;
      }

      const next = pickWhitespaceWaypoint(null);
      if (next) {
        startWalkTo(next, null);
      }
    }, 5400);

    return () => {
      window.removeEventListener('resize', onResize);
      window.clearInterval(scheduler);
      stopCurrentWalk();
    };
  }, [isBlocked, isOpen, pickWhitespaceWaypoint, posX, posY, startWalkTo, stopCurrentWalk]);

  // Real-time eye tracking: looks ahead while walking, looks AT the text block when reading, or follows pointer!
  useEffect(() => {
    let rafId = 0;
    let pointerX = 600;
    let pointerY = 400;
    let curPX = 0;
    let curPY = 0;

    const onMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const tick = () => {
      if (!document.hidden && pupilsRef.current) {
        let tx = 0;
        let ty = 0;
        if (walkFlagRef.current) {
          tx = lookDirRef.current.x;
          ty = lookDirRef.current.y;
        } else {
          const rx = posX.get() + WIDGET_W * 0.5;
          const ry = posY.get() + WIDGET_H * 0.45;
          const now = performance.now();
          const lookTarget =
            readingTargetPointRef.current && now < readingEyesUntilRef.current
              ? readingTargetPointRef.current
              : { x: pointerX, y: pointerY };

          const dx = lookTarget.x - rx;
          const dy = lookTarget.y - ry;
          const d = Math.max(1, Math.hypot(dx, dy));
          const factor = Math.min(1, d / 160);
          tx = (dx / d) * 6.0 * factor;
          ty = (dy / d) * 4.5 * factor;
        }
        curPX += (tx - curPX) * 0.16;
        curPY += (ty - curPY) * 0.16;
        pupilsRef.current.setAttribute(
          'transform',
          `translate(${curPX.toFixed(2)}, ${curPY.toFixed(2)})`
        );
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [posX, posY]);

  // Close console on ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // 1:1 Pointer Drag + Spring Touchdown
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pendingThoughtRef.current = null;
    stopCurrentWalk();
    posX.stop();
    posY.stop();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: posX.get(),
      originY: posY.get(),
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || !st.active || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startClientX;
    const dy = e.clientY - st.startClientY;

    if (!st.moved && Math.hypot(dx, dy) > 6) {
      st.moved = true;
      setIsDragging(true);
      setBubble(null);
    }

    if (st.moved) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const clampedX = Math.max(8, Math.min(vw - WIDGET_W - 8, st.originX + dx));
      const clampedY = Math.max(44, Math.min(vh - WIDGET_H - 18, st.originY + dy));
      posX.set(clampedX);
      posY.set(clampedY);

      const now = performance.now();
      const dt = Math.max(8, now - st.lastTime);
      const vx = ((e.clientX - st.lastX) / dt) * 1000;
      st.vx = vx;
      st.lastX = e.clientX;
      st.lastTime = now;
      dragTilt.set(Math.max(-14, Math.min(14, vx * 0.012)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    st.active = false;

    if (st.moved) {
      setIsDragging(false);
      animate(dragTilt, 0, { type: 'spring', stiffness: 360, damping: 20 });
      cooldownUntilRef.current = performance.now() + 10000;
      recentSpotsRef.current = [
        { x: posX.get(), y: posY.get() },
        ...recentSpotsRef.current.slice(0, 5),
      ];
      dragRef.current = null;
      showThought(copy.thoughts.dragged, 4000, false);
    } else {
      dragRef.current = null;
      setBubble(null);
      setIsOpen((prev) => !prev);
    }
  };

  const runAction = (kind: 'pitch' | 'stack' | 'boost' | 'hire') => {
    if (kind === 'pitch') {
      setConsoleText(copy.thoughts.pitch);
      setMeters((m) => ({ ...m, curiosity: Math.min(100, m.curiosity + 5) }));
    } else if (kind === 'stack') {
      setConsoleText(copy.thoughts.stack);
      setMeters((m) => ({ ...m, context: 100 }));
    } else if (kind === 'boost') {
      setConsoleText(copy.thoughts.boost);
      setIsHappy(true);
      window.setTimeout(() => setIsHappy(false), 2400);
      setMeters({ energy: 100, context: 100, curiosity: 100 });
    } else if (kind === 'hire') {
      setIsOpen(false);
      onJumpToContact?.();
    }
  };

  if (!mounted) return null;

  const statusLabel = isDragging
    ? copy.states.dragging
    : isWalking
      ? copy.states.walking
      : isReading
        ? copy.states.reading
        : isOpen
          ? copy.states.resting
          : copy.states.idle;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="walker-console"
            role="dialog"
            aria-label={copy.panelTitle}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="walker-console-head">
              <div>
                <div className="walker-console-title">{copy.panelTitle}</div>
                <div className="walker-console-sub">{copy.panelSubtitle}</div>
              </div>
              <button
                type="button"
                className="walker-console-close"
                data-cursor="hover"
                onClick={() => setIsOpen(false)}
              >
                [ESC]
              </button>
            </div>

            <div className="walker-console-screen">{consoleText}</div>

            <div className="walker-meters">
              <div className="walker-meter-row">
                <span>{copy.meters.energy}</span>
                <div className="walker-meter-track">
                  <div
                    className="walker-meter-fill green"
                    style={{ transform: `scaleX(${meters.energy / 100})` }}
                  />
                </div>
                <span>{meters.energy}%</span>
              </div>
              <div className="walker-meter-row">
                <span>{copy.meters.context}</span>
                <div className="walker-meter-track">
                  <div
                    className="walker-meter-fill"
                    style={{ transform: `scaleX(${meters.context / 100})` }}
                  />
                </div>
                <span>{meters.context}%</span>
              </div>
              <div className="walker-meter-row">
                <span>{copy.meters.curiosity}</span>
                <div className="walker-meter-track">
                  <div
                    className="walker-meter-fill green"
                    style={{ transform: `scaleX(${meters.curiosity / 100})` }}
                  />
                </div>
                <span>{meters.curiosity}%</span>
              </div>
            </div>

            <div className="walker-actions">
              <button
                type="button"
                className="walker-action-btn"
                data-cursor="hover"
                onClick={() => runAction('pitch')}
              >
                {copy.actions.pitch}
              </button>
              <button
                type="button"
                className="walker-action-btn"
                data-cursor="hover"
                onClick={() => runAction('stack')}
              >
                {copy.actions.stack}
              </button>
              <button
                type="button"
                className="walker-action-btn"
                data-cursor="hover"
                onClick={() => runAction('boost')}
              >
                {copy.actions.boost}
              </button>
              <button
                type="button"
                className="walker-action-btn"
                data-cursor="hover"
                onClick={() => runAction('hire')}
              >
                {copy.actions.hire}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <motion.aside
        className="walker-robot-root"
        style={{ x: posX, y: posY, rotate: dragTilt }}
        aria-label={copy.role}
        onPointerEnter={() => {
          hoveredRef.current = true;
          if (walkFlagRef.current) stopCurrentWalk();
        }}
        onPointerLeave={() => {
          hoveredRef.current = false;
          cooldownUntilRef.current = Math.max(
            cooldownUntilRef.current,
            performance.now() + 1200
          );
        }}
      >
        <AnimatePresence>
          {bubble && !isOpen && !isWalking && (
            <motion.div
              className="walker-thought"
              data-side={bubbleSide}
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="walker-btn"
          data-cursor="hover"
          title={copy.dragHint}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="walker-svg-box">
            <svg viewBox="0 0 136 146" width="82" height="90" aria-hidden="true">
              {/* Ground Shadow */}
              <ellipse
                ref={shadowRef}
                cx="68"
                cy="137"
                rx="25"
                ry="4.8"
                fill="rgba(0, 0, 0, 0.38)"
              />

              {/* Articulated Left Mechanical Leg & Boot */}
              <g ref={legLeftRef}>
                <rect x="47" y="96" width="8" height="22" rx="4" fill="#2a2d34" />
                <rect
                  x="41"
                  y="114"
                  width="18"
                  height="9"
                  rx="4.5"
                  fill="#0f1114"
                  stroke="#d4b46a"
                  strokeWidth="1.8"
                />
              </g>

              {/* Articulated Right Mechanical Leg & Boot */}
              <g ref={legRightRef}>
                <rect x="81" y="96" width="8" height="22" rx="4" fill="#2a2d34" />
                <rect
                  x="77"
                  y="114"
                  width="18"
                  height="9"
                  rx="4.5"
                  fill="#0f1114"
                  stroke="#d4b46a"
                  strokeWidth="1.8"
                />
              </g>

              {/* Bobbing Droid Chassis + Head + Antenna */}
              <g ref={chassisRef}>
                {/* Signal Antenna */}
                <line
                  x1="68"
                  y1="26"
                  x2="68"
                  y2="12"
                  stroke="#fffaeb"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle
                  cx="68"
                  cy="9.5"
                  r="5.2"
                  fill={isWalking || isReading ? '#39ff70' : '#d4b46a'}
                />

                {/* Side Acoustic Nodes */}
                <rect x="19" y="53" width="8" height="20" rx="4" fill="#d4b46a" />
                <rect x="109" y="53" width="8" height="20" rx="4" fill="#d4b46a" />

                {/* Head / Body Shell */}
                <rect
                  x="25"
                  y="26"
                  width="86"
                  height="74"
                  rx="26"
                  fill="#111317"
                  stroke="#fffaeb"
                  strokeWidth="2.4"
                />

                {/* Visor Screen */}
                <rect
                  x="35"
                  y="39"
                  width="66"
                  height="42"
                  rx="15"
                  fill="#060708"
                  stroke="rgba(255, 250, 235, 0.14)"
                  strokeWidth="1.4"
                />

                {/* Expressive LED Eyes */}
                <g ref={pupilsRef}>
                  {isHappy ? (
                    <>
                      <path
                        d="M 47 62 Q 54 52 61 62"
                        fill="none"
                        stroke="#39ff70"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 75 62 Q 82 52 89 62"
                        fill="none"
                        stroke="#39ff70"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <ellipse
                        cx="54"
                        cy="59"
                        rx={isDragging ? 6.5 : 5.4}
                        ry={isDragging ? 8.5 : 7.4}
                        fill={isWalking || isReading ? '#39ff70' : '#fffaeb'}
                      />
                      <ellipse
                        cx="82"
                        cy="59"
                        rx={isDragging ? 6.5 : 5.4}
                        ry={isDragging ? 8.5 : 7.4}
                        fill={isWalking || isReading ? '#39ff70' : '#fffaeb'}
                      />
                      <circle cx="56" cy="56.5" r="1.7" fill="#070707" />
                      <circle cx="84" cy="56.5" r="1.7" fill="#070707" />
                    </>
                  )}
                </g>

                {/* Chest Status Bar */}
                <rect
                  x="56"
                  y="88"
                  width="24"
                  height="4"
                  rx="2"
                  fill={isWalking || isReading ? '#39ff70' : '#d4b46a'}
                />
              </g>
            </svg>
          </div>

          <span className="walker-pill">{statusLabel}</span>
        </button>
      </motion.aside>
    </>
  );
}
