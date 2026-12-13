'use client';

import { useEffect, useRef } from 'react';
import type { PortfolioCopy } from '@/data/portfolioContent';

interface Props {
  copy: PortfolioCopy['portalSection'];
}

export default function ZoomPortalSection({ copy }: Props) {
  const trackRef = useRef<HTMLElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const strikePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 960px)').matches;

    const applyFinalState = () => {
      const win = windowRef.current;
      if (!win) return;
      win.style.setProperty('--portal-w', '98vw');
      win.style.setProperty('--portal-h', '96svh');
      win.style.setProperty('--portal-shift-left', '0px');
      win.style.setProperty('--portal-shift-right', '0px');
      win.style.setProperty('--portal-hand-clip', '0%');
      win.style.setProperty('--portal-stories-alpha', '1');
      win.style.setProperty('--portal-stories-y', '0px');
      if (strikePathRef.current) {
        strikePathRef.current.style.strokeDashoffset = '0';
      }
    };

    if (reduce || isMobile) {
      applyFinalState();
      return;
    }

    let rafId = 0;

    const updatePortal = () => {
      const track = trackRef.current;
      const win = windowRef.current;
      if (!track || !win) return;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const scrollable = Math.max(1, rect.height - vh);
      // progress 0 when sticky starts at top=0, 1 when reaching end of track
      const rawP = -rect.top / scrollable;
      const p = Math.max(0, Math.min(1, rawP));

      // Phase 1 (0..0.46): Portal window zooms from 38vw x 42svh -> 97.5vw x 95svh while split text converges
      const zoomP = Math.min(1, p / 0.46);
      const easedZoom = 1 - Math.pow(1 - zoomP, 3);
      const w = 38 + easedZoom * 59.5;
      const h = 42 + easedZoom * 53;
      const shift = (1 - easedZoom) * 110;

      // Phase 2 (0.38..0.66): Red SVG strikethrough + handwritten Caveat correction wipe
      const strikeP = Math.max(0, Math.min(1, (p - 0.36) / 0.24));
      const handP = Math.max(0, Math.min(1, (p - 0.44) / 0.26));

      // Phase 3 (0.52..0.82): 3 Executive Multiplication stories fade & slide into the opened portal
      const storiesP = Math.max(0, Math.min(1, (p - 0.48) / 0.32));

      win.style.setProperty('--portal-w', `${w.toFixed(2)}vw`);
      win.style.setProperty('--portal-h', `${h.toFixed(2)}svh`);
      win.style.setProperty('--portal-shift-left', `${(-shift).toFixed(1)}px`);
      win.style.setProperty('--portal-shift-right', `${shift.toFixed(1)}px`);
      win.style.setProperty('--portal-hand-clip', `${((1 - handP) * 100).toFixed(1)}%`);
      win.style.setProperty('--portal-stories-alpha', storiesP.toFixed(3));
      win.style.setProperty('--portal-stories-y', `${((1 - storiesP) * 28).toFixed(1)}px`);

      if (strikePathRef.current) {
        strikePathRef.current.style.strokeDashoffset = `${(1 - strikeP).toFixed(3)}`;
      }
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updatePortal);
    };

    updatePortal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="portal" ref={trackRef} className="zoom-portal-track">
      <div className="zoom-portal-sticky">
        <div ref={windowRef} className="zoom-portal-window">
          <div className="portal-inner-content">
            <p className="portal-kicker">{copy.kicker}</p>

            <h2 className="portal-headline-wrap" data-robot-avoid="true">
              <span className="portal-line-top">
                <span>{copy.splitLeft}</span>
                <span className="portal-strike-box">
                  <span>{copy.strikeWord}</span>
                  <svg
                    className="portal-strike-svg"
                    viewBox="0 0 220 20"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      ref={strikePathRef}
                      d="M 4 13 Q 112 5 216 11"
                      fill="none"
                      stroke="#d72b32"
                      strokeWidth="5"
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1}
                    />
                  </svg>
                </span>
                <span className="portal-handwriting">{copy.handwrittenNote}</span>
              </span>
              <span className="portal-line-bottom">{copy.splitRight}</span>
            </h2>

            <div className="portal-stories-grid">
              {copy.stories.map((st) => (
                <article
                  key={st.index}
                  className="portal-story-card"
                  data-robot-topic={`story-${st.index}`}
                  data-robot-read={st.robotRead}
                >
                  <span className="portal-story-tag">
                    /{st.index} · {st.tag}
                  </span>
                  <h3 className="portal-story-title">{st.headline}</h3>
                  <span className="portal-story-pill">{st.highlight}</span>
                  <p className="portal-story-body">{st.body}</p>
                </article>
              ))}
            </div>

            <div className="portal-signature">
              <span>{copy.lead}</span>
              <strong style={{ color: '#060606' }}>{copy.authorRole}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
