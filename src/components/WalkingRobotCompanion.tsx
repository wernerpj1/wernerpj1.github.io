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

const WIDGET_W = 96;
const WIDGET_H = 114;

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
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right'>('left');
  const [consoleText, setConsoleText] = useState(copy.thoughts.welcome);
  const [meters, setMeters] = useState({ energy: 94, context: 96, curiosity: 91 });

  const bubbleTimerRef = useRef<number | null>(null);

  const resetLegPose = useCallback(() => {
    legLeftRef.current?.setAttribute('transform', 'translate(0, 0)');
    legRightRef.current?.setAttribute('transform', 'translate(0, 0)');
    chassisRef.current?.setAttribute('transform', 'translate(0, 0) rotate(0 68 62)');
    shadowRef.current?.setAttribute('rx', '25');
  }, []);

  const stopCurrentWalk = useCallback(() => {
    if (walkAnimRef.current !== null) {
      window.cancelAnimationFrame(walkAnimRef.current);
      walkAnimRef.current = null;
    }
    walkFlagRef.current = false;
    setIsWalking(false);
    resetLegPose();
  }, [resetLegPose]);

  const showThought = useCallback(
    (msg: string, duration = 5200) => {
      if (walkFlagRef.current || dragRef.current?.active || isOpen || isBlocked) return;
      const vw = window.innerWidth || 1280;
      setBubbleSide(posX.get() > vw * 0.48 ? 'left' : 'right');
      setBubble(msg);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => {
        setBubble(null);
      }, duration);
    },
    [isBlocked, isOpen, posX]
  );

  // Initial placement on client mount
  useEffect(() => {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const initX = Math.max(24, vw - 148);
    const initY = Math.max(70, vh - 178);
    posX.set(initX);
    posY.set(initY);
    recentSpotsRef.current = [{ x: initX, y: initY }];
    mountedRef.current = true;
    setMounted(true);

    const welcomeTimer = window.setTimeout(() => {
      showThought(copy.thoughts.welcome, 4800);
    }, 1500);

    return () => window.clearTimeout(welcomeTimer);
  }, [copy.thoughts.welcome, posX, posY, showThought]);

  // Sync language change
  useEffect(() => {
    setConsoleText(copy.thoughts.welcome);
  }, [copy.thoughts.welcome]);

  // External section thoughts when paused
  useEffect(() => {
    if (!externalThought || !mountedRef.current) return;
    setConsoleText(externalThought);
    if (!walkFlagRef.current && !isOpen) {
      showThought(externalThought, 4600);
    }
  }, [externalThought, isOpen, showThought]);

  // Obstacle-aware whitespace waypoint selector (inspired by Lucas Vaz's "Nó" roamer)
  const pickWhitespaceWaypoint = useCallback((): Point | null => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 360 || vh < 360) return null;

    const minX = 28;
    const maxX = Math.max(minX + 20, vw - WIDGET_W - 28);
    const minY = 66;
    const maxY = Math.max(minY + 20, vh - WIDGET_H - 44);

    // Collect visible obstacle bounding boxes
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

    for (let i = 0; i < 44; i++) {
      const cx = minX + Math.random() * (maxX - minX);
      const cy = minY + Math.random() * (maxY - minY);
      const dist = Math.hypot(cx - curX, cy - curY);

      // Must be a real noticeable walk across the screen (not a tiny twitch!)
      if (dist < 135 || dist > 620) continue;

      let overlaps = 0;
      const pad = 16;
      for (let j = 0; j < obstacles.length; j++) {
        const ob = obstacles[j];
        const hit =
          cx + WIDGET_W + pad > ob.left &&
          cx - pad < ob.right &&
          cy + WIDGET_H + pad > ob.top &&
          cy - pad < ob.bottom;
        if (hit) overlaps++;
      }

      // Score open whitespace + novelty + scroll curiosity bias
      let score = overlaps === 0 ? 85 : -overlaps * 45;

      // Prefer breathing room away from extreme screen center text
      const edgeAffinity = Math.abs(cx - vw * 0.5) / (vw * 0.5);
      score += edgeAffinity * 18;

      // Penalize recently visited spots so W-01 explores the whole viewport
      for (const prev of recentSpotsRef.current) {
        const dPrev = Math.hypot(cx - prev.x, cy - prev.y);
        if (dPrev < 160) score -= 28;
      }

      // Bias toward scroll direction
      if (scrollBiasYRef.current !== 0) {
        const dy = cy - curY;
        if (Math.sign(dy) === Math.sign(scrollBiasYRef.current)) {
          score += 14;
        }
      }

      score += Math.random() * 16;

      if (score > bestScore) {
        bestScore = score;
        bestPoint = { x: cx, y: cy };
      }
    }

    return bestPoint;
  }, [posX, posY]);

  // Execute smoothstep walk with articulated SVG leg cycle & chassis bob
  const startWalkTo = useCallback(
    (target: Point) => {
      stopCurrentWalk();
      setBubble(null);

      const startX = posX.get();
      const startY = posY.get();
      const dx = target.x - startX;
      const dy = target.y - startY;
      const dist = Math.hypot(dx, dy);
      if (dist < 24) return;

      // Duration ~118 px/s clamped to [1.65s .. 4.1s]
      const duration = Math.max(1650, Math.min(4100, (dist / 118) * 1000));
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
        // Smoothstep trajectory (exact Lucas Vaz "Nó" curve: t*t*(3 - 2*t))
        const smoothT = rawT * rawT * (3 - 2 * rawT);

        posX.set(startX + dx * smoothT);
        posY.set(startY + dy * smoothT);

        // Articulated mechanical walk cycle (2.6 steps per second)
        const stride = Math.sin(((now - startTime) / 1000) * Math.PI * 5.4);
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

          // Occasional ambient thought upon arriving at a new spot
          if (Math.random() < 0.34) {
            const pool = [copy.thoughts.walking1, copy.thoughts.walking2];
            showThought(pool[Math.floor(Math.random() * pool.length)], 4300);
          }
        }
      };

      walkAnimRef.current = window.requestAnimationFrame(stepFrame);
    },
    [
      copy.thoughts.walking1,
      copy.thoughts.walking2,
      isBlocked,
      isOpen,
      posX,
      posY,
      showThought,
      stopCurrentWalk,
    ]
  );

  // Autonomous roaming scheduler + scroll curiosity response
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const cur = window.scrollY;
      scrollBiasYRef.current = cur - lastScrollY;
      lastScrollY = cur;
    };

    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      posX.set(Math.max(20, Math.min(vw - WIDGET_W - 20, posX.get())));
      posY.set(Math.max(60, Math.min(vh - WIDGET_H - 36, posY.get())));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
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

      const next = pickWhitespaceWaypoint();
      if (next) {
        startWalkTo(next);
      }
    }, 4300);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.clearInterval(scheduler);
      stopCurrentWalk();
    };
  }, [isBlocked, isOpen, pickWhitespaceWaypoint, posX, posY, startWalkTo, stopCurrentWalk]);

  // Real-time eye tracking (looks ahead while walking, follows pointer when idle!)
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
          const dx = pointerX - rx;
          const dy = pointerY - ry;
          const d = Math.max(1, Math.hypot(dx, dy));
          const factor = Math.min(1, d / 180);
          tx = (dx / d) * 5.8 * factor;
          ty = (dy / d) * 4.4 * factor;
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
      const clampedX = Math.max(12, Math.min(vw - WIDGET_W - 12, st.originX + dx));
      const clampedY = Math.max(44, Math.min(vh - WIDGET_H - 20, st.originY + dy));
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
      // Hold position for 10s where user parked W-01 (exact "Nó" UX rule!)
      cooldownUntilRef.current = performance.now() + 10000;
      recentSpotsRef.current = [
        { x: posX.get(), y: posY.get() },
        ...recentSpotsRef.current.slice(0, 5),
      ];
      dragRef.current = null;
      showThought(copy.thoughts.dragged, 4000);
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
                  stroke="#ffd900"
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
                  stroke="#ffd900"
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
                  fill={isWalking ? '#39ff70' : '#ffd900'}
                />

                {/* Side Acoustic Nodes */}
                <rect x="19" y="53" width="8" height="20" rx="4" fill="#ffd900" />
                <rect x="109" y="53" width="8" height="20" rx="4" fill="#ffd900" />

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
                        fill={isWalking ? '#39ff70' : '#fffaeb'}
                      />
                      <ellipse
                        cx="82"
                        cy="59"
                        rx={isDragging ? 6.5 : 5.4}
                        ry={isDragging ? 8.5 : 7.4}
                        fill={isWalking ? '#39ff70' : '#fffaeb'}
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
                  fill={isWalking ? '#39ff70' : '#ffd900'}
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
