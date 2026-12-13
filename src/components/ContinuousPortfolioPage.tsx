'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_CONTENT,
  type Lang,
  type SystemCard,
} from '@/data/portfolioContent';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import HorizontalSystemsStage from '@/components/HorizontalSystemsStage';
import AgentRobotCompanion from '@/components/AgentRobotCompanion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTACT_EMAIL = 'wernerpj1@gmail.com';
const WHATSAPP_URL =
  'https://wa.me/5541988360982?text=Ol%C3%A1%20Werner%2C%20vi%20seu%20portf%C3%B3lio%20ag%C3%AAntico%20e%20gostaria%20de%20conversar!';
const LINKEDIN_URL = 'https://www.linkedin.com/in/werner-pj/';
const GITHUB_URL = 'https://github.com/wernerpj1';

export default function ContinuousPortfolioPage() {
  const [lang, setLang] = useState<Lang>('pt');
  const [bootDone, setBootDone] = useState(false);
  const [bootPct, setBootPct] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openStackIdx, setOpenStackIdx] = useState<number>(0);
  const [emailCopied, setEmailCopied] = useState(false);

  // Robot W-01 reactive environment state
  const [isScanningCards, setIsScanningCards] = useState(false);
  const [lightSurfaceCount, setLightSurfaceCount] = useState(0);
  const [robotBubble, setRobotBubble] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const impactRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const headerProgressRef = useRef<HTMLDivElement | null>(null);
  const scrolledFlagRef = useRef(false);

  const copy = PORTFOLIO_CONTENT[lang];
  const onLightSurface = lightSurfaceCount > 0;

  // Fast, skippable boot preloader (~0.95s, once per session)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadyBooted = false;
    try {
      alreadyBooted = window.sessionStorage.getItem('werner_os_booted') === '1';
    } catch {
      alreadyBooted = false;
    }

    if (reduce || alreadyBooted) {
      setBootPct(100);
      setBootDone(true);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 960;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Out-quart easing curve
      const eased = 1 - Math.pow(1 - t, 4);
      setBootPct(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        try {
          window.sessionStorage.setItem('werner_os_booted', '1');
        } catch {
          // ignore storage quota/privacy mode
        }
        setBootDone(true);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const skipPreloader = () => {
    try {
      window.sessionStorage.setItem('werner_os_booted', '1');
    } catch {
      // ignore
    }
    setBootPct(100);
    setBootDone(true);
  };

  // Sync <html lang> and document title on language switch
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.metaTitle;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [lang, copy.metaTitle]);

  // Direct DOM progress bar update — ZERO React re-renders per scroll frame
  const handleScrollProgress = useCallback((p: number) => {
    if (headerProgressRef.current) {
      headerProgressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    }
    const nextScrolled = p > 0.012;
    if (nextScrolled !== scrolledFlagRef.current) {
      scrolledFlagRef.current = nextScrolled;
      setIsScrolled(nextScrolled);
    }
  }, []);

  // Hero entrance choreography once preloader clears
  useGSAP(
    () => {
      if (!bootDone) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 112 },
          { yPercent: 0, duration: 0.92, stagger: 0.085 },
          '-=0.32'
        )
        .fromTo(
          '.hero-lower-reveal',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 },
          '-=0.52'
        );
    },
    { scope: heroRef, dependencies: [bootDone] }
  );

  // Editorial scroll triggers for light Magnesium chapters & timeline rows
  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const impactEl = impactRef.current;
      const contactEl = contactRef.current;

      const triggers: ScrollTrigger[] = [];

      if (impactEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: impactEl,
            start: 'top 88%',
            end: 'bottom 88%',
            onEnter: () => {
              setLightSurfaceCount((c) => c + 1);
              setRobotBubble(copy.robot.thoughts.impact);
            },
            onEnterBack: () => setLightSurfaceCount((c) => c + 1),
            onLeave: () => setLightSurfaceCount((c) => Math.max(0, c - 1)),
            onLeaveBack: () => setLightSurfaceCount((c) => Math.max(0, c - 1)),
          })
        );
      }

      if (contactEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: contactEl,
            start: 'top 88%',
            end: 'bottom 10%',
            onEnter: () => {
              setLightSurfaceCount((c) => c + 1);
              setRobotBubble(copy.robot.thoughts.contact);
            },
            onEnterBack: () => setLightSurfaceCount((c) => c + 1),
            onLeave: () => setLightSurfaceCount((c) => Math.max(0, c - 1)),
            onLeaveBack: () => setLightSurfaceCount((c) => Math.max(0, c - 1)),
          })
        );
      }

      if (!reduce) {
        gsap.utils.toArray<HTMLElement>('.impact-story-row').forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
              },
            }
          );
        });
      }

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: rootRef, dependencies: [lang] }
  );

  const handleActiveCardChange = useCallback((card: SystemCard) => {
    setRobotBubble(card.robotComment);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2600);
  };

  // Duplicate marquee arrays 4x (two identical halves of 2x items) so -50% loops seamlessly on 4K displays
  const marquee1Loop = useMemo(
    () => [...copy.marquee1, ...copy.marquee1, ...copy.marquee1, ...copy.marquee1],
    [copy.marquee1]
  );
  const marquee2Loop = useMemo(
    () => [...copy.marquee2, ...copy.marquee2, ...copy.marquee2, ...copy.marquee2],
    [copy.marquee2]
  );

  return (
    <SmoothScrollProvider onProgress={handleScrollProgress}>
      <div ref={rootRef} id="top">
        {/* Skippable Fast Editorial Boot Preloader */}
        <AnimatePresence>
          {!bootDone && (
            <motion.div
              className="preloader-overlay"
              initial={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="preloader-top">
                <span>{copy.preloaderTag}</span>
                <button
                  type="button"
                  className="preloader-skip"
                  onClick={skipPreloader}
                >
                  {copy.skipLabel} →
                </button>
              </div>

              <div className="preloader-center">
                <div className="preloader-counter">
                  {String(bootPct).padStart(2, '0')}
                  <span>%</span>
                </div>
                <p className="preloader-line">{copy.preloaderLine}</p>
              </div>

              <div className="preloader-bar-track">
                <div
                  className="preloader-bar-fill"
                  style={{ transform: `scaleX(${bootPct / 100})` }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fixed Top Header with Live Status, Section Anchors, PT/EN Switch & Scroll Progress */}
        <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
          <div className="header-brand">
            <a
              href="#top"
              className="brand-mark"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
            >
              WERNER JACOB<span>.</span>
            </a>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{copy.nav.status}</span>
            </div>
          </div>

          <nav className="header-nav" aria-label="Navegação principal">
            <a
              href="#sistemas"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('sistemas');
              }}
            >
              {copy.nav.systems}
            </a>
            <a
              href="#impacto"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('impacto');
              }}
            >
              {copy.nav.impact}
            </a>
            <a
              href="#trajetoria"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('trajetoria');
              }}
            >
              {copy.nav.stack.trim()}
            </a>
            <a
              href="#contato"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contato');
              }}
            >
              {copy.nav.contact}
            </a>

            <div className="lang-switch" role="group" aria-label="Idioma / Language">
              <button
                type="button"
                className={`lang-btn ${lang === 'pt' ? 'active' : ''}`}
                onClick={() => {
                  setLang('pt');
                  setRobotBubble(null);
                }}
                aria-pressed={lang === 'pt'}
              >
                PT
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => {
                  setLang('en');
                  setRobotBubble(null);
                }}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
          </nav>

          <div className="header-progress-line" aria-hidden="true">
            <div ref={headerProgressRef} className="header-progress-fill" />
          </div>
        </header>

        <main>
          {/* OPENING — FULL-BLEED OBSIDIAN HERO */}
          <section
            ref={heroRef}
            className="hero-chapter"
            data-theme-section="dark"
          >
            <div className="hero-arch-lines" aria-hidden="true" />

            <div className="hero-headline-wrap">
              <p className="hero-eyebrow">{copy.hero.eyebrow}</p>
              <h1 className="hero-display">
                <span className="hero-line-mask">
                  <span className="hero-line-inner">{copy.hero.line1}</span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-line-inner">{copy.hero.line2}</span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-line-inner hero-accent">
                    {copy.hero.line3Accent}
                  </span>
                </span>
              </h1>
            </div>

            <div className="hero-lower-grid">
              <div className="hero-lower-reveal">
                <p className="hero-lead">{copy.hero.lead}</p>
                <div className="hero-actions">
                  <a
                    href="#sistemas"
                    className="btn-signal"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('sistemas');
                    }}
                  >
                    <span>{copy.hero.ctaPrimary}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hairline"
                  >
                    <span>{copy.hero.ctaSecondary}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="hero-stats-strip hero-lower-reveal">
                {copy.hero.stats.map((st) => (
                  <div key={st.label} className="hero-stat-item">
                    <div className="hero-stat-value">{st.value}</div>
                    <div className="hero-stat-label">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTINUOUS KINETIC MARQUEE RIBBON #1 */}
          <div className="marquee-ribbon" aria-hidden="true">
            <div className="marquee-track">
              {marquee1Loop.map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  <span>{item}</span>
                  <span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          </div>

          {/* CHAPTER 01 — PINNED HORIZONTAL SYSTEMS UNFOLD STAGE */}
          <HorizontalSystemsStage
            copy={copy.systemsSection}
            onPinStateChange={setIsScanningCards}
            onActiveCardChange={handleActiveCardChange}
          />

          {/* CHAPTER 02 — FULL-BLEED MAGNESIUM PAPER: EXECUTIVE MULTIPLICATION */}
          <section
            id="impacto"
            ref={impactRef}
            className="paper-chapter"
            data-theme-section="light"
          >
            <p className="chapter-eyebrow">{copy.impactSection.chapter}</p>

            <div className="impact-split">
              <div className="impact-sticky-col">
                <h2 className="impact-headline">
                  {copy.impactSection.headline1}
                  <span>{copy.impactSection.headline2}</span>
                </h2>
                <p className="impact-intro">{copy.impactSection.intro}</p>
              </div>

              <div className="impact-stories-flow">
                {copy.impactSection.stories.map((story) => (
                  <article key={story.index} className="impact-story-row">
                    <div className="story-meta">
                      <span>/{story.index}</span>
                      <span>•</span>
                      <span>{story.tag}</span>
                    </div>
                    <h3 className="story-title">{story.headline}</h3>
                    <span className="story-highlight-pill">
                      {story.highlight}
                    </span>
                    <p className="story-body">{story.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* CONTINUOUS GRAPHITE MARQUEE RIBBON #2 */}
          <div className="marquee-ribbon is-dark" aria-hidden="true">
            <div className="marquee-track">
              {marquee2Loop.map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  <span>{item}</span>
                  <span className="marquee-star" style={{ color: 'var(--signal)' }}>
                    ◆
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* CHAPTER 03 — OBSIDIAN TECHNICAL MASTERY & VERIFIED TIMELINE */}
          <section
            id="trajetoria"
            className="dark-chapter"
            data-theme-section="dark"
          >
            <div className="section-header-wide">
              <div>
                <p className="chapter-eyebrow">{copy.stackSection.chapter}</p>
                <h2 className="section-display">{copy.stackSection.headline}</h2>
              </div>
              <p className="section-sub">{copy.stackSection.sub}</p>
            </div>

            <div className="stack-accordion-list">
              {copy.stackSection.items.map((item, idx) => {
                const isOpen = openStackIdx === idx;
                return (
                  <div
                    key={item.index}
                    className={`stack-row ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="stack-trigger"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setOpenStackIdx(isOpen ? -1 : idx);
                        window.setTimeout(() => ScrollTrigger.refresh(), 280);
                      }}
                    >
                      <span className="stack-row-num">/{item.index}</span>
                      <span className="stack-row-title">
                        {item.title}
                        <span className="stack-row-sub">{item.subtitle}</span>
                      </span>
                      <span className="stack-toggle-icon" aria-hidden="true">
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="stack-drawer">
                            <p className="stack-drawer-copy">{item.summary}</p>
                            <div className="stack-pills-wrap">
                              {item.pills.map((pill) => (
                                <span key={pill} className="stack-pill">
                                  {pill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="timeline-block">
              <h3 className="timeline-heading">
                {copy.stackSection.timelineTitle}
              </h3>
              <div>
                {copy.stackSection.timeline.map((entry) => (
                  <div key={entry.period + entry.role} className="timeline-row">
                    <div className="timeline-period">{entry.period}</div>
                    <div>
                      <div className="timeline-role">{entry.role}</div>
                      <span className="timeline-org">{entry.org}</span>
                    </div>
                    <p className="timeline-detail">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CHAPTER 04 — DECISIVE CONTACT FINALE */}
          <section
            id="contato"
            ref={contactRef}
            className="contact-chapter"
            data-theme-section="light"
          >
            <p className="chapter-eyebrow" style={{ color: '#c93b0b' }}>
              {copy.contactSection.chapter}
            </p>
            <h2 className="contact-display">
              {copy.contactSection.headline1}{' '}
              <span>{copy.contactSection.headline2}</span>
            </h2>
            <p className="contact-lead">{copy.contactSection.lead}</p>

            <button
              type="button"
              className="contact-giant-email"
              onClick={handleCopyEmail}
              aria-label={`${copy.contactSection.copyEmailLabel}: ${CONTACT_EMAIL}`}
            >
              <span className="giant-email-text">{CONTACT_EMAIL}</span>
              <span className={`copy-badge ${emailCopied ? 'is-copied' : ''}`}>
                {emailCopied
                  ? `✓ ${copy.contactSection.copiedLabel}`
                  : copy.contactSection.copyEmailLabel}
              </span>
            </button>

            <div className="contact-links-bar">
              <div className="contact-cta-group">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-solid"
                >
                  <span>{copy.contactSection.whatsappLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-outline"
                >
                  <span>LinkedIn</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-outline"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <p className="availability-line">
                {copy.contactSection.availability}
              </p>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} WERNER JACOB ·{' '}
            {lang === 'pt' ? 'CURITIBA, BRASIL' : 'CURITIBA, BRAZIL'}
          </span>
          <span>
            NEXT.JS STATIC EXPORT · GSAP SCROLLTRIGGER · LENIS · W-01 AGENT
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
          >
            ↑ TOP
          </a>
        </footer>

        {/* LIVING ROBOT COMPANION W-01 */}
        <AgentRobotCompanion
          copy={copy.robot}
          isScanningCards={isScanningCards}
          onLightSurface={onLightSurface}
          externalBubbleText={robotBubble}
          onJumpToContact={() => scrollToSection('contato')}
        />
      </div>
    </SmoothScrollProvider>
  );
}
