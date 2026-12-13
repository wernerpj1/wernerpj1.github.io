'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { PortfolioCopy, SystemDossier } from '@/data/portfolioContent';

interface Props {
  copy: PortfolioCopy['dossiersSection'];
  onActiveDossier?: (dossier: SystemDossier) => void;
  onModalToggle?: (open: boolean) => void;
}

export default function MagServiceStack({
  copy,
  onActiveDossier,
  onModalToggle,
}: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const code1Ref = useRef<HTMLDivElement | null>(null);
  const code2Ref = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLHeadingElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const lastFocusedRef = useRef<number>(-1);

  const [selectedCard, setSelectedCard] = useState<SystemDossier | null>(null);

  const openModal = (card: SystemDossier) => {
    setSelectedCard(card);
    onModalToggle?.(true);
  };

  const closeModal = () => {
    setSelectedCard(null);
    onModalToggle?.(false);
  };

  // Close dossier modal on ESC
  useEffect(() => {
    if (!selectedCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCard]);

  // Direct DOM scroll-driven physics replicating mag28.com's .service-stack (--file-blur, --file-opacity, --file-incoming-blur, .work-scroll-code)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;

    const updateStackPhysics = () => {
      const vh = window.innerHeight || 900;
      const section = sectionRef.current;

      if (section) {
        const sRect = section.getBoundingClientRect();
        // Scrub code ribbons horizontally across viewport as user scrolls
        const progress = Math.max(-0.5, Math.min(1.5, (vh - sRect.top) / (sRect.height + vh)));
        const shift1 = (0.5 - progress) * 42;
        const shift2 = (progress - 0.5) * 46;
        if (code1Ref.current) {
          code1Ref.current.style.transform = `translate3d(${shift1.toFixed(2)}vw, 0, 0)`;
        }
        if (code2Ref.current) {
          code2Ref.current.style.transform = `translate3d(${shift2.toFixed(2)}vw, 0, 0)`;
        }
        if (headRef.current) {
          const headRect = headRef.current.getBoundingClientRect();
          const headP = Math.max(0, Math.min(1, (vh - headRect.top) / (vh * 0.65)));
          headRef.current.style.transform = `translate3d(${((1 - headP) * -58).toFixed(1)}px, 0, 0)`;
        }
      }

      const cards = cardRefs.current;
      let activeIndex = -1;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();
        const pinTop = 68 + i * 76;

        // Incoming blur as folder sheet rises from bottom of viewport
        const entryProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.48)));
        const incomingBlur = (1 - entryProgress) * 3.2;

        // Receding depth blur & fade driven by the NEXT folder sheet sliding up over this one!
        let depthBlur = 0;
        let fileOpacity = 1;
        const nextCard = cards[i + 1];
        if (nextCard) {
          const nextRect = nextCard.getBoundingClientRect();
          const nextPinTop = 68 + (i + 1) * 76;
          // Overlap starts when nextCard enters below this card's bottom and finishes when nextCard hits nextPinTop
          const overlapRange = Math.max(180, vh * 0.52);
          const distToPin = Math.max(0, nextRect.top - nextPinTop);
          const coverRatio = 1 - Math.min(1, distToPin / overlapRange);
          depthBlur = coverRatio * 2.15;
          fileOpacity = 1 - coverRatio * 0.7;
        }

        card.style.setProperty('--file-incoming-blur', `${incomingBlur.toFixed(3)}px`);
        card.style.setProperty('--file-blur', `${depthBlur.toFixed(3)}px`);
        card.style.setProperty('--file-opacity', fileOpacity.toFixed(3));

        if (rect.top <= pinTop + 140 && rect.bottom > 180) {
          activeIndex = i;
        }
      }

      if (activeIndex >= 0 && activeIndex !== lastFocusedRef.current) {
        lastFocusedRef.current = activeIndex;
        if (copy.cards[activeIndex]) {
          onActiveDossier?.(copy.cards[activeIndex]);
        }
      }
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateStackPhysics);
    };

    updateStackPhysics();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [copy.cards, onActiveDossier]);

  // Colorize selected letters in solidWord like mag28 (#39ff70, #ffd900, #ff59bf)
  const renderAccentedWord = (word: string) => {
    const chars = word.split('');
    return chars.map((ch, idx) => {
      if (idx === 0) {
        return (
          <span key={idx} className="mag-letter-green">
            {ch}
          </span>
        );
      }
      if (idx === Math.floor(chars.length / 2)) {
        return (
          <span key={idx} className="mag-letter-yellow">
            {ch}
          </span>
        );
      }
      if (idx === chars.length - 1) {
        return (
          <span key={idx} className="mag-letter-pink">
            {ch}
          </span>
        );
      }
      return <span key={idx}>{ch}</span>;
    });
  };

  return (
    <>
      <section
        id="dossies"
        ref={sectionRef}
        className="mag-dossiers-section"
      >
        <div className="work-scroll-code-wrap" aria-hidden="true">
          <div ref={code1Ref} className="work-scroll-code">
            {copy.codeRibbon1} &nbsp;//&nbsp; {copy.codeRibbon1}
          </div>
        </div>

        <div className="mag-work-head">
          <p className="mag-kicker">{copy.kicker}</p>
          <h2 ref={headRef} className="mag-stroked-headline" data-robot-avoid="true">
            <span className="mag-word-stroke">{copy.strokedWord}</span>
            <span className="mag-word-solid">
              {renderAccentedWord(copy.solidWord)}
            </span>
          </h2>
        </div>

        {/* EXACT MAG28.COM .service-stack STRUCTURE */}
        <div className="service-stack">
          {copy.cards.map((card, idx) => {
            const pinTop = 68 + idx * 76;
            return (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`service-card ${card.inverse ? 'inverse' : ''}`}
                style={
                  {
                    '--file-index': idx,
                    '--card-pin-top': `${pinTop}px`,
                    '--tab-bg': card.tabColor,
                    '--tab-ink': card.tabTextColor,
                  } as React.CSSProperties
                }
              >
                <div className="service-no">{card.no}</div>

                <div>
                  <div className="service-top-meta">
                    <span>{card.category}</span>
                    <span className="service-metric-chip">{card.metricBadge}</span>
                  </div>

                  <h3 className="scroll-soften" data-robot-avoid="true">
                    {card.title}
                  </h3>
                  <p className="scroll-soften">{card.summary}</p>
                </div>

                <div className="service-bottom-row">
                  <button
                    type="button"
                    className="service-open"
                    data-cursor="hover"
                    aria-label={`${card.title} — ${card.diveLabel}${card.diveExtra}`}
                    aria-haspopup="dialog"
                    onClick={() => openModal(card)}
                  >
                    <span className="dive-label">
                      <span className="dive-arrow" aria-hidden="true">
                        →
                      </span>
                      <span>
                        {card.diveLabel}
                        <span className="dive-extra" aria-hidden="true">
                          {card.diveExtra}
                        </span>
                      </span>
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="work-scroll-code-wrap"
          style={{ marginTop: '3rem' }}
          aria-hidden="true"
        >
          <div ref={code2Ref} className="work-scroll-code">
            {copy.codeRibbon2} &nbsp;//&nbsp; {copy.codeRibbon2}
          </div>
        </div>
      </section>

      {/* NICEUNDERGROUND-STYLE [ESC] CLOSE FULL-BLEED SYSTEM DOSSIER OVERLAY */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="nu-dossier-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCard.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <div className="nu-modal-top">
                <span className="nu-yellow-label">
                  {selectedCard.no} // {selectedCard.category}
                </span>

                <button
                  type="button"
                  className="nu-btn"
                  data-cursor="hover"
                  onClick={closeModal}
                >
                  <span>
                    {copy.closeModalLabel}
                    <span className="nu-caret">_</span>
                  </span>
                  <span aria-hidden="true">×</span>
                </button>
              </div>

              <h3 className="nu-modal-title">{selectedCard.title}</h3>
              <p className="nu-modal-summary">{selectedCard.summary}</p>
            </div>

            <div className="nu-modal-grid">
              <div>
                <h4 className="nu-modal-subhead">{copy.telemetryHeading}</h4>
                <div className="nu-dashed-facts">
                  {selectedCard.telemetry.map((t) => (
                    <div key={t.label} className="nu-fact-row">
                      <span>{t.label}</span>
                      <span className="nu-fact-dots" aria-hidden="true" />
                      <span className="nu-fact-val">{t.value}</span>
                    </div>
                  ))}
                </div>

                <h4
                  className="nu-modal-subhead"
                  style={{ marginTop: '1.8rem' }}
                >
                  {copy.archHeading}
                </h4>
                <div className="nu-arch-list">
                  {selectedCard.architecture.map((arch) => (
                    <span key={arch} className="nu-arch-chip">
                      {arch}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="nu-modal-subhead">{copy.terminalHeading}</h4>
                <div className="nu-terminal-box">
                  {selectedCard.terminalLines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
