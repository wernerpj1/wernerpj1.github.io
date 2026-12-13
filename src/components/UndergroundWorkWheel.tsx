'use client';

import { useEffect, useRef, useState } from 'react';
import type { PortfolioCopy } from '@/data/portfolioContent';

interface Props {
  copy: PortfolioCopy['wheelSection'];
  onFocusDomain?: (thought: string) => void;
}

export default function UndergroundWorkWheel({ copy, onFocusDomain }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [focusedIdx, setFocusedIdx] = useState(0);
  const isHoveringListRef = useRef(false);

  // Scroll-scrubbed optical wheel focus when pointer is not overriding on hover
  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (isHoveringListRef.current) return;
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const raw = (vh * 0.55 - rect.top) / Math.max(1, vh * 0.72);
        const p = Math.max(0, Math.min(1, raw));
        const idx = Math.min(
          copy.items.length - 1,
          Math.max(0, Math.round(p * (copy.items.length - 1)))
        );
        setFocusedIdx(idx);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [copy.items.length]);

  const activeItem = copy.items[focusedIdx] || copy.items[0];

  return (
    <section id="arsenal" ref={sectionRef} className="nu-wheel-section">
      <div className="nu-wheel-header">
        <span className="mag-kicker" style={{ marginBottom: 0 }}>
          {copy.kicker}
        </span>
        <span className="nu-wheel-hint">{copy.hint}</span>
      </div>

      {/* NICEUNDERGROUND.XYZ/WORK OPTICAL BARREL DRUM */}
      <div className="nu-optical-stage">
        <ul
          className="nu-wheel-list"
          aria-label="Production Mastery Wheel"
          onPointerEnter={() => {
            isHoveringListRef.current = true;
          }}
          onPointerLeave={() => {
            isHoveringListRef.current = false;
          }}
        >
          {copy.items.map((item, idx) => {
            const dist = idx - focusedIdx;
            const absDist = Math.abs(dist);
            const isFocused = absDist === 0;

            // Barrel perspective + optical depth blur + peripheral dim
            const rotateX = Math.max(-44, Math.min(44, dist * -11.5));
            const scale = Math.max(0.76, 1 - absDist * 0.055);
            const blurPx = isFocused ? 0 : Math.min(8.5, absDist * 2.35);
            const opacity = isFocused ? 1 : Math.max(0.18, 0.54 - absDist * 0.11);

            return (
              <li
                key={item.id}
                className={`nu-wheel-item ${isFocused ? 'is-focused' : 'is-peripheral'}`}
                style={{
                  transform: `perspective(950px) rotateX(${rotateX}deg) scale(${scale})`,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                  opacity,
                }}
              >
                <button
                  type="button"
                  className="nu-wheel-btn"
                  data-cursor="hover"
                  data-robot-avoid={isFocused ? 'true' : undefined}
                  data-robot-topic={isFocused ? `wheel-${item.id}` : undefined}
                  data-robot-read={isFocused ? item.robotRead : undefined}
                  onPointerEnter={() => {
                    setFocusedIdx(idx);
                    onFocusDomain?.(item.robotRead);
                  }}
                  onFocus={() => {
                    setFocusedIdx(idx);
                    onFocusDomain?.(item.robotRead);
                  }}
                  onClick={() => {
                    setFocusedIdx(idx);
                    onFocusDomain?.(item.robotRead);
                  }}
                >
                  {item.wheelTitle}
                </button>
                {isFocused && (
                  <span className="nu-yellow-label nu-wheel-focus-badge">
                    {item.yellowLabel}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Tilted Floating Preview Card directly inspired by niceunderground.xyz/work */}
        {activeItem && (
          <div
            className="nu-floating-preview"
            data-robot-avoid="true"
            style={{
              transform: `rotate(${activeItem.tiltDeg}deg)`,
            }}
          >
            <div className="nu-preview-top">
              <span className="nu-preview-metric">{activeItem.previewMetric}</span>
              <span className="nu-yellow-label">{activeItem.yellowLabel}</span>
            </div>
            <p className="nu-preview-sub">{activeItem.previewSub}</p>
            <p className="nu-preview-summary">{activeItem.summary}</p>
            <div className="nu-preview-pills">
              {activeItem.pills.map((pill) => (
                <span key={pill} className="nu-preview-pill">
                  {pill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* VERIFIED CAREER TIMELINE */}
      <div className="nu-career-log">
        <p className="mag-kicker">{copy.timelineHeading}</p>
        <div>
          {copy.timeline.map((t, idx) => (
            <div
              key={t.period + t.role}
              className="nu-timeline-row"
              data-robot-topic={`timeline-${idx}`}
              data-robot-read={t.robotRead}
            >
              <span className="nu-timeline-period">{t.period}</span>
              <div>
                <span className="nu-timeline-role">{t.role}</span>
                <span className="nu-timeline-org">{t.org}</span>
              </div>
              <p className="nu-timeline-detail">{t.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
