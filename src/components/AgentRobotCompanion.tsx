'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'motion/react';
import type { PortfolioCopy } from '@/data/portfolioContent';

interface Props {
  copy: PortfolioCopy['robot'];
  isScanningCards: boolean;
  onLightSurface: boolean;
  externalBubbleText?: string | null;
  onJumpToContact?: () => void;
}

export default function AgentRobotCompanion({
  copy,
  isScanningCards,
  onLightSurface,
  externalBubbleText,
  onJumpToContact,
}: Props) {
  // Emil Kowalski Gestures rule: 1:1 pointer tracking via MotionValues (ZERO React state per pointermove)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tilt = useMotionValue(0);

  const pupilsRef = useRef<SVGGElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastTime: number;
    vx: number;
    vy: number;
    moved: boolean;
  } | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [bubble, setBubble] = useState<string | null>(copy.thoughts.welcome);
  const [consoleText, setConsoleText] = useState<string>(copy.thoughts.welcome);
  const [meters, setMeters] = useState({ focus: 92, synergy: 88, fps: 98 });
  const [memories, setMemories] = useState<string[]>([
    'boot // w-01 online (6.000-char root budget)',
  ]);

  const bubbleTimerRef = useRef<number | null>(null);

  const showBubble = useCallback((msg: string, durationMs = 5200) => {
    setBubble(msg);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubble(null);
    }, durationMs);
  }, []);

  // React to external scrollytelling / horizontal card triggers
  useEffect(() => {
    if (externalBubbleText && !isOpen) {
      showBubble(externalBubbleText, 4800);
      setConsoleText(externalBubbleText);
    }
  }, [externalBubbleText, isOpen, showBubble]);

  // Update welcome text when language switches
  useEffect(() => {
    setConsoleText(copy.thoughts.welcome);
    showBubble(copy.thoughts.welcome, 4200);
  }, [copy.thoughts.welcome, showBubble]);

  // Gentle autonomous roaming drift when idle (respecting reduced motion & document.hidden)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const interval = window.setInterval(() => {
      if (document.hidden || dragStateRef.current?.active || isOpen) return;
      const curX = x.get();
      const curY = y.get();
      const jitterX = (Math.random() - 0.5) * 18;
      const jitterY = (Math.random() - 0.5) * 14;
      const nextX = Math.max(-220, Math.min(12, curX + jitterX));
      const nextY = Math.max(-180, Math.min(12, curY + jitterY));
      animate(x, nextX, { duration: 2.2, ease: [0.22, 1, 0.36, 1] });
      animate(y, nextY, { duration: 2.2, ease: [0.22, 1, 0.36, 1] });
    }, 5200);

    return () => window.clearInterval(interval);
  }, [x, y, isOpen]);

  // Real-time cursor-tracking eyes via direct SVG transform (zero React re-renders!)
  useEffect(() => {
    let rafId = 0;
    let targetPX = 0;
    let targetPY = 0;
    let curPX = 0;
    let curPY = 0;

    const onMove = (e: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const nx = (e.clientX / vw - 0.82) * 2;
      const ny = (e.clientY / vh - 0.82) * 2;
      targetPX = Math.max(-6.5, Math.min(6.5, nx * 6));
      targetPY = Math.max(-5, Math.min(5, ny * 5));
    };

    const tick = () => {
      if (!document.hidden && pupilsRef.current) {
        curPX += (targetPX - curPX) * 0.16;
        curPY += (targetPY - curPY) * 0.16;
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
  }, []);

  // Escape key closes console panel
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // 1:1 Track Phase -> Spring Release Phase
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    x.stop();
    y.stop();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: x.get(),
      originY: y.get(),
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragStateRef.current;
    if (!st || !st.active || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startClientX;
    const dy = e.clientY - st.startClientY;

    if (!st.moved && Math.hypot(dx, dy) > 6) {
      st.moved = true;
      setIsDragging(true);
    }

    if (st.moved) {
      // Rubber-band resistance near viewport edges
      const rawX = st.originX + dx;
      const rawY = st.originY + dy;
      const minX = -(window.innerWidth - 120);
      const minY = -(window.innerHeight - 130);
      const boundedX =
        rawX < minX ? minX + (rawX - minX) * 0.22 : rawX > 24 ? 24 + (rawX - 24) * 0.22 : rawX;
      const boundedY =
        rawY < minY ? minY + (rawY - minY) * 0.22 : rawY > 20 ? 20 + (rawY - 20) * 0.22 : rawY;

      // Direct 1:1 write — NO spring during tracking!
      x.set(boundedX);
      y.set(boundedY);

      const now = performance.now();
      const dt = Math.max(8, now - st.lastTime);
      const instVx = ((e.clientX - st.lastX) / dt) * 1000;
      st.vx = instVx;
      st.lastX = e.clientX;
      st.lastTime = now;
      tilt.set(Math.max(-16, Math.min(16, instVx * 0.015)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    st.active = false;

    if (st.moved) {
      setIsDragging(false);
      // Release phase: spring physics settles within safe bounds
      const minX = -(window.innerWidth - 120);
      const minY = -(window.innerHeight - 130);
      const targetX = Math.max(minX, Math.min(12, x.get()));
      const targetY = Math.max(minY, Math.min(12, y.get()));
      animate(x, targetX, { type: 'spring', stiffness: 380, damping: 28, velocity: st.vx });
      animate(y, targetY, { type: 'spring', stiffness: 380, damping: 28 });
      animate(tilt, 0, { type: 'spring', stiffness: 400, damping: 22 });
      showBubble(copy.thoughts.dragged, 3800);
    } else {
      // Clean click -> toggle interactive console
      setBubble(null);
      setIsOpen((prev) => !prev);
    }
    dragStateRef.current = null;
  };

  const triggerAction = (kind: 'pitch' | 'stack' | 'boost' | 'hire') => {
    if (kind === 'pitch') {
      setConsoleText(copy.thoughts.pitch);
      setMeters((m) => ({ ...m, synergy: Math.min(100, m.synergy + 4) }));
      setMemories((prev) => ['pitch // resumo 15s exibido', ...prev.slice(0, 4)]);
    } else if (kind === 'stack') {
      setConsoleText(copy.thoughts.stack);
      setMeters((m) => ({ ...m, focus: Math.min(100, m.focus + 3) }));
      setMemories((prev) => ['inspect // stack Next+GSAP+Lenis auditada', ...prev.slice(0, 4)]);
    } else if (kind === 'boost') {
      setConsoleText(copy.thoughts.boost);
      setIsHappy(true);
      window.setTimeout(() => setIsHappy(false), 2200);
      setMeters({ focus: 100, synergy: 98, fps: 100 });
      setMemories((prev) => ['tokens // +6.000 tokens limpos injetados!', ...prev.slice(0, 4)]);
    } else if (kind === 'hire') {
      setConsoleText(copy.thoughts.contact);
      setIsOpen(false);
      onJumpToContact?.();
    }
  };

  const statusText = isDragging
    ? copy.states.dragging
    : isScanningCards
      ? copy.states.scanning
      : onLightSurface
        ? copy.states.mentor
        : copy.states.idle;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="robot-console-panel"
            role="dialog"
            aria-label={copy.panelTitle}
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="console-header">
              <div>
                <div className="console-title">{copy.panelTitle}</div>
                <div className="console-sub">{copy.panelSubtitle}</div>
              </div>
              <button
                type="button"
                className="console-close"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar console"
              >
                ×
              </button>
            </div>

            <div className="console-screen">{consoleText}</div>

            <div className="console-meters">
              <div className="meter-row">
                <span>{copy.meters.focus}</span>
                <div className="meter-bar">
                  <div
                    className="meter-fill"
                    style={{ transform: `scaleX(${meters.focus / 100})` }}
                  />
                </div>
                <span>{meters.focus}%</span>
              </div>
              <div className="meter-row">
                <span>{copy.meters.synergy}</span>
                <div className="meter-bar">
                  <div
                    className="meter-fill mint"
                    style={{ transform: `scaleX(${meters.synergy / 100})` }}
                  />
                </div>
                <span>{meters.synergy}%</span>
              </div>
              <div className="meter-row">
                <span>{copy.meters.fps}</span>
                <div className="meter-bar">
                  <div
                    className="meter-fill"
                    style={{ transform: `scaleX(${meters.fps / 100})` }}
                  />
                </div>
                <span>{meters.fps}%</span>
              </div>
            </div>

            <div className="console-actions-grid">
              <button
                type="button"
                className="console-action-btn"
                onClick={() => triggerAction('pitch')}
              >
                {copy.actions.pitch}
              </button>
              <button
                type="button"
                className="console-action-btn"
                onClick={() => triggerAction('stack')}
              >
                {copy.actions.stack}
              </button>
              <button
                type="button"
                className="console-action-btn"
                onClick={() => triggerAction('boost')}
              >
                {copy.actions.boost}
              </button>
              <button
                type="button"
                className="console-action-btn"
                onClick={() => triggerAction('hire')}
              >
                {copy.actions.hire}
              </button>
            </div>

            <div className="console-log">
              {memories.map((m, idx) => (
                <div key={idx}>&gt; {m}</div>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <motion.aside
        className={`robot-companion-root ${onLightSurface ? 'on-light' : ''}`}
        style={{ x, y, rotate: tilt }}
        aria-label={copy.role}
      >
        <AnimatePresence>
          {bubble && !isOpen && (
            <motion.div
              className="robot-thought-bubble"
              initial={{ opacity: 0, scale: 0.92, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="robot-avatar-btn"
          title={copy.dragHint}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="robot-svg-wrap">
            <svg viewBox="0 0 136 136" width="84" height="84" aria-hidden="true">
              {/* Hover magnetic ground shadow */}
              <ellipse
                cx="68"
                cy="122"
                rx="28"
                ry="5.5"
                fill={onLightSurface ? 'rgba(17,19,21,0.22)' : 'rgba(255,85,26,0.28)'}
              />

              {/* Articulated Signal Antenna */}
              <line
                x1="68"
                y1="26"
                x2="68"
                y2="13"
                stroke={onLightSurface ? '#111315' : '#F5F3EE'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle
                cx="68"
                cy="10"
                r="5.5"
                fill={isScanningCards ? '#2EE59D' : '#FF551A'}
              />

              {/* Side Acoustic Ears / Nodes */}
              <rect
                x="17"
                y="54"
                width="9"
                height="22"
                rx="4.5"
                fill="#FF551A"
              />
              <rect
                x="110"
                y="54"
                width="9"
                height="22"
                rx="4.5"
                fill="#FF551A"
              />

              {/* Organic-Geometric Droid Chassis */}
              <rect
                x="24"
                y="26"
                width="88"
                height="74"
                rx="28"
                fill="#14171C"
                stroke={onLightSurface ? '#111315' : 'rgba(245,243,238,0.45)'}
                strokeWidth="2.8"
              />

              {/* Inner Visor Glass */}
              <rect
                x="34"
                y="40"
                width="68"
                height="42"
                rx="16"
                fill="#090B0E"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1.5"
              />

              {/* Scanner laser bar when Horizontal Stage is Pinned */}
              {isScanningCards && (
                <line
                  x1="38"
                  y1="61"
                  x2="98"
                  y2="61"
                  stroke="rgba(46, 229, 157, 0.35)"
                  strokeWidth="2"
                />
              )}

              {/* Expressive LED Eyes tracking pointer */}
              <g ref={pupilsRef}>
                {isHappy ? (
                  <>
                    <path
                      d="M 47 62 Q 54 53 61 62"
                      fill="none"
                      stroke="#2EE59D"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 75 62 Q 82 53 89 62"
                      fill="none"
                      stroke="#2EE59D"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    <ellipse
                      cx="54"
                      cy="59"
                      rx={isDragging ? 6.5 : 5.5}
                      ry={isDragging ? 8.5 : 7.5}
                      fill={isScanningCards ? '#2EE59D' : '#F5F3EE'}
                    />
                    <ellipse
                      cx="82"
                      cy="59"
                      rx={isDragging ? 6.5 : 5.5}
                      ry={isDragging ? 8.5 : 7.5}
                      fill={isScanningCards ? '#2EE59D' : '#F5F3EE'}
                    />
                    <circle cx="56" cy="56.5" r="1.8" fill="#FF551A" />
                    <circle cx="84" cy="56.5" r="1.8" fill="#FF551A" />
                  </>
                )}
              </g>

              {/* Subtle Core Chest Telemetry Indicator */}
              <rect
                x="56"
                y="88"
                width="24"
                height="4"
                rx="2"
                fill={isScanningCards ? '#2EE59D' : '#FF551A'}
              />

              {/* Hover Thruster Flame */}
              <path
                d="M 58 101 Q 68 114 78 101 Z"
                fill="rgba(255, 85, 26, 0.65)"
              />
            </svg>
          </div>

          <span className="robot-status-tag">{statusText}</span>
        </button>
      </motion.aside>
    </>
  );
}
