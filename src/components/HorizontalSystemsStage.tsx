'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { PortfolioCopy, SystemCard } from '@/data/portfolioContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  copy: PortfolioCopy['systemsSection'];
  onPinStateChange?: (isPinned: boolean) => void;
  onActiveCardChange?: (card: SystemCard, index: number) => void;
}

export default function HorizontalSystemsStage({
  copy,
  onPinStateChange,
  onActiveCardChange,
}: Props) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const lastIdxRef = useRef<number>(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const rail = railRef.current;
      const viewport = viewportRef.current;
      const stage = stageRef.current;
      if (!rail || !viewport || !stage || reduceMotion) return;

      const panels = gsap.utils.toArray<HTMLElement>('.system-panel', rail);
      if (panels.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 720px)', () => {
        // Cards 2..N start hidden/tucked and unfold progressively as horizontal scroll advances
        panels.forEach((panel, idx) => {
          if (idx === 0) {
            gsap.set(panel, { opacity: 1, scale: 1, y: 0 });
          } else {
            gsap.set(panel, { opacity: 0.08, scale: 0.9, y: 44 });
          }
        });

        const getScrollDistance = () => {
          const dist = rail.scrollWidth - viewport.clientWidth;
          return Math.max(0, dist + 48);
        };

        // Master horizontal tween — MUST use ease: "none" per official GSAP ScrollTrigger spec
        const horizontalTween = gsap.to(rail, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance() * 1.15, window.innerHeight * 2.4)}`,
            onToggle: (self) => {
              setIsPinned(self.isActive);
              onPinStateChange?.(self.isActive);
            },
            onUpdate: (self) => {
              if (progressFillRef.current) {
                const p = Math.max(0.08, self.progress);
                progressFillRef.current.style.transform = `scaleX(${p})`;
              }
              const idx = Math.min(
                panels.length - 1,
                Math.max(0, Math.round(self.progress * (panels.length - 1)))
              );
              if (idx !== lastIdxRef.current) {
                lastIdxRef.current = idx;
                setActiveIdx(idx);
                if (copy.cards[idx]) {
                  onActiveCardChange?.(copy.cards[idx], idx);
                }
              }
            },
          },
        });

        // Progressive card unfold synced to horizontal containerAnimation
        panels.forEach((panel, idx) => {
          if (idx === 0) return;
          gsap.to(panel, {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: 'power3.out',
            scrollTrigger: {
              containerAnimation: horizontalTween,
              trigger: panel,
              start: 'left 92%',
              end: 'left 56%',
              scrub: true,
            },
          });
        });
      });

      // Mobile graceful fallback: vertical staggered reveal without trapping touch scroll
      mm.add('(max-width: 719px)', () => {
        gsap.set(rail, { clearProps: 'transform' });
        rail.style.flexDirection = 'column';
        panels.forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 86%',
              },
            }
          );
        });
        return () => {
          rail.style.flexDirection = '';
        };
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [copy.cards.length] }
  );

  return (
    <section
      id="sistemas"
      ref={wrapperRef}
      className="horizontal-pin-wrapper"
      data-theme-section="dark"
    >
      <div ref={stageRef} className="horizontal-stage">
        <div className="stage-top-bar">
          <div>
            <p className="chapter-eyebrow">{copy.chapter}</p>
            <h2 className="stage-headline">{copy.headline}</h2>
            <p className="section-sub" style={{ marginTop: '0.45rem' }}>
              {copy.sub}
            </p>
          </div>

          <div className="stage-meta-right">
            {isPinned && <span className="stage-lock-badge">{copy.scrollLockHint}</span>}
            <div className="stage-counter-track">
              <span>{String(activeIdx + 1).padStart(2, '0')}</span>
              <div className="stage-mini-progress" aria-hidden="true">
                <div ref={progressFillRef} className="stage-mini-progress-fill" />
              </div>
              <span style={{ color: 'var(--ink-muted)' }}>
                {String(copy.cards.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        <div ref={viewportRef} className="horizontal-cards-viewport">
          <div ref={railRef} className="horizontal-cards-rail">
            {copy.cards.map((card) => (
              <article
                key={card.id}
                className="system-panel"
                style={
                  {
                    '--panel-accent': card.accent,
                    boxShadow: `inset 0 0 80px ${card.surfaceTint}`,
                  } as React.CSSProperties
                }
              >
                <div className="panel-left">
                  <div>
                    <div className="panel-header-row">
                      <span className="panel-index">{card.index}</span>
                      <span className="panel-category">{card.category}</span>
                    </div>
                    <h3 className="panel-title">{card.title}</h3>
                  </div>

                  <p className="panel-summary">{card.summary}</p>

                  <div className="panel-arch-tags">
                    {card.architecture.map((tag) => (
                      <span key={tag} className="arch-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="panel-right">
                  <div className="panel-metric-hero">
                    <div className="panel-metric-big">{card.metricBig}</div>
                    <p className="panel-metric-label">{card.metricLabel}</p>
                  </div>

                  <div className="panel-telemetry-grid">
                    {card.telemetry.map((t) => (
                      <div key={t.label} className="telemetry-cell">
                        <span className="telemetry-k">{t.label}</span>
                        <span className="telemetry-v">{t.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="panel-terminal" aria-label={`Terminal ${card.title}`}>
                    {card.terminalLines.map((line, i) => (
                      <div key={i} className="panel-terminal-line">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
