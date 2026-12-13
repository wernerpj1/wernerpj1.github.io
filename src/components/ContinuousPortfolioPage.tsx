'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_CONTENT,
  type Lang,
  type SystemDossier,
} from '@/data/portfolioContent';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import ParticleFieldCanvas from '@/components/ParticleFieldCanvas';
import MagServiceStack from '@/components/MagServiceStack';
import ZoomPortalSection from '@/components/ZoomPortalSection';
import UndergroundWorkWheel from '@/components/UndergroundWorkWheel';
import WalkingRobotCompanion from '@/components/WalkingRobotCompanion';

const CONTACT_EMAIL = 'wernerpj1@gmail.com';
const WHATSAPP_URL =
  'https://wa.me/5541988360982?text=Ol%C3%A1%20Werner%2C%20vi%20sua%20p%C3%A1gina%20interativa%20e%20gostaria%20de%20conversar!';
const LINKEDIN_URL = 'https://www.linkedin.com/in/werner-pj/';
const GITHUB_URL = 'https://github.com/wernerpj1';
const SCRAMBLE_GLYPHS = '░▒▓█<>/\\|_+#';

export default function ContinuousPortfolioPage() {
  const [lang, setLang] = useState<Lang>('pt');
  const [bootDone, setBootDone] = useState(false);
  const [bootPct, setBootPct] = useState(0);
  const [clockStr, setClockStr] = useState('00:00:00.000');
  const [dateStr, setDateStr] = useState('2026.12.13');
  const [isHoldingField, setIsHoldingField] = useState(false);
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [scrambleText, setScrambleText] = useState('');
  const [activeChapter, setActiveChapter] = useState<
    'main' | 'dossiers' | 'portal' | 'wheel' | 'contact'
  >('main');
  const [modalOpen, setModalOpen] = useState(false);
  const [robotThought, setRobotThought] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const activeChapterRef = useRef(activeChapter);

  const copy = PORTFOLIO_CONTENT[lang];

  // Live millisecond clock for niceunderground boot terminal
  useEffect(() => {
    if (bootDone) return;
    const now = new Date();
    setDateStr(
      `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
        now.getDate()
      ).padStart(2, '0')}`
    );
    const id = window.setInterval(() => {
      const d = new Date();
      setClockStr(
        `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(
          2,
          '0'
        )}:${String(d.getSeconds()).padStart(2, '0')}.${String(
          d.getMilliseconds()
        ).padStart(3, '0')}`
      );
    }, 47);
    return () => window.clearInterval(id);
  }, [bootDone]);

  // Fast boot terminal progress (auto-enters smoothly after ~1.25s or on ENTER key / click)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem('werner_nu_boot') === '1';
    } catch {
      seen = false;
    }

    if (reduce || seen) {
      setBootPct(100);
      setBootDone(true);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setBootPct(Math.max(0, Math.min(100, Math.round(eased * 100))));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          try {
            window.sessionStorage.setItem('werner_nu_boot', '1');
          } catch {
            // ignore
          }
          setBootDone(true);
        }, 260);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        try {
          window.sessionStorage.setItem('werner_nu_boot', '1');
        } catch {
          // ignore
        }
        setBootPct(100);
        setBootDone(true);
      }
    };

    window.addEventListener('keydown', onKey);
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const enterNow = () => {
    try {
      window.sessionStorage.setItem('werner_nu_boot', '1');
    } catch {
      // ignore
    }
    setBootPct(100);
    setBootDone(true);
  };

  // Sync <html lang> and page title
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  // Kinetic glyph-scramble manifesto rotator in Hero (inspired by niceunderground Glyphs decode)
  useEffect(() => {
    const notes = copy.hero.scrambleNotes;
    const target = notes[scrambleIdx % notes.length] || '';
    let frame = 0;
    const totalFrames = 18;

    const decodeInterval = window.setInterval(() => {
      frame++;
      const resolvedCount = Math.floor((frame / totalFrames) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (target[i] === ' ' || i < resolvedCount) {
          out += target[i];
        } else {
          out += SCRAMBLE_GLYPHS[(i + frame) % SCRAMBLE_GLYPHS.length];
        }
      }
      setScrambleText(out);
      if (frame >= totalFrames) {
        window.clearInterval(decodeInterval);
      }
    }, 34);

    const nextTimer = window.setTimeout(() => {
      setScrambleIdx((n) => (n + 1) % notes.length);
    }, 4600);

    return () => {
      window.clearInterval(decodeInterval);
      window.clearTimeout(nextTimer);
    };
  }, [copy.hero.scrambleNotes, scrambleIdx]);

  // Scroll telemetry: Left vertical rail progress + Hero scroll-out blur softening + Active chapter tracking
  const handleScrollProgress = useCallback(
    (p: number) => {
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }

      // mag28 Hero scroll-out softening (--hero-soften & --hero-fade)
      if (heroRef.current) {
        const vh = window.innerHeight || 900;
        const y = window.scrollY;
        const heroP = Math.max(0, Math.min(1, y / (vh * 0.85)));
        heroRef.current.style.setProperty(
          '--hero-soften',
          `${(heroP * 3.4).toFixed(2)}px`
        );
        heroRef.current.style.setProperty(
          '--hero-fade',
          `${(1 - heroP * 0.45).toFixed(3)}`
        );
      }

      // Detect active chapter for Perimeter HUD & W-01 thoughts
      const vhMid = (window.innerHeight || 900) * 0.45;
      const checkIn = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= vhMid && r.bottom >= vhMid;
      };

      let nextChap: typeof activeChapter = 'main';
      if (checkIn('contato')) nextChap = 'contact';
      else if (checkIn('arsenal')) nextChap = 'wheel';
      else if (checkIn('portal')) nextChap = 'portal';
      else if (checkIn('dossies')) nextChap = 'dossiers';

      if (nextChap !== activeChapterRef.current) {
        activeChapterRef.current = nextChap;
        setActiveChapter(nextChap);
        if (nextChap === 'portal') setRobotThought(copy.robot.thoughts.portal);
        else if (nextChap === 'wheel') setRobotThought(copy.robot.thoughts.wheel);
        else if (nextChap === 'contact') setRobotThought(copy.robot.thoughts.contact);
      }
    },
    [copy.robot.thoughts.contact, copy.robot.thoughts.portal, copy.robot.thoughts.wheel]
  );

  const handleActiveDossier = useCallback((dossier: SystemDossier) => {
    setRobotThought(dossier.robotComment);
  }, []);

  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2600);
  };

  const railChapterLabel =
    activeChapter === 'dossiers'
      ? copy.hud.railDossiers
      : activeChapter === 'portal'
        ? copy.hud.railPortal
        : activeChapter === 'wheel'
          ? copy.hud.railWheel
          : activeChapter === 'contact'
            ? copy.hud.railContact
            : copy.hud.railCover;

  const filledBars = Math.max(0, Math.min(16, Math.round((bootPct / 100) * 16)));
  const asciiBar =
    '▓'.repeat(filledBars) + '░'.repeat(Math.max(0, 16 - filledBars));

  return (
    <SmoothScrollProvider onProgress={handleScrollProgress}>
      {/* Fixed Generative 3D Particle Swarm + Magnetic Difference Reticle Cursor */}
      <ParticleFieldCanvas onHoldChange={setIsHoldingField} />

      {/* NICEUNDERGROUND BOOT TERMINAL PRELOADER */}
      <AnimatePresence>
        {!bootDone && (
          <motion.div
            className="nu-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="nu-preloader-top">
              <div>
                <span>{copy.preloader.realityLabel}</span>
                <span className="nu-preloader-muted">{dateStr}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {clockStr}
                </span>
                <span className="nu-preloader-muted">UTC-03:00</span>
              </div>
            </div>

            <div className="nu-preloader-center">
              <div className="nu-preloader-wordmark">werner.jacob</div>
              <button
                type="button"
                className="nu-btn"
                data-cursor="hover"
                onClick={enterNow}
              >
                <span>
                  {copy.preloader.enterBtn}
                  <span className="nu-caret">_</span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
              <span className="nu-preloader-hint">{copy.preloader.hint}</span>
            </div>

            <div className="nu-preloader-bottom">
              <div className="nu-preloader-cmd">{copy.preloader.cmdPrompt}</div>
              {copy.preloader.logs.map((line, idx) => (
                <div
                  key={idx}
                  style={{
                    opacity: bootPct >= (idx + 1) * 22 ? 1 : 0.2,
                  }}
                >
                  {line}
                </div>
              ))}
              <div className="nu-preloader-bar">
                [{asciiBar}] {bootPct}%
              </div>
              {bootPct >= 100 && (
                <div style={{ color: '#39ff70', marginTop: '2px' }}>
                  {copy.preloader.readyLine}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EDGE BLUR SCRIMS & 4-CORNER PERIMETER HUD (ZERO NAVBAR BOX) */}
      <div className="hud-scrim-top" aria-hidden="true" />
      <div className="hud-scrim-bottom" aria-hidden="true" />

      <header className="hud-top-bar">
        <a
          href="#top"
          className={`hud-link ${activeChapter === 'main' ? 'is-active' : ''}`}
          data-cursor="hover"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('top');
          }}
        >
          {copy.hud.main}
        </a>

        <a
          href="#dossies"
          className={`hud-link ${activeChapter === 'dossiers' ? 'is-active' : ''}`}
          data-cursor="hover"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('dossies');
          }}
        >
          {copy.hud.dossiers}
        </a>

        <a
          href="#portal"
          className={`hud-link hud-hide-sm ${activeChapter === 'portal' ? 'is-active' : ''}`}
          data-cursor="hover"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('portal');
          }}
        >
          {copy.hud.portal}
        </a>

        <a
          href="#arsenal"
          className={`hud-link hud-hide-sm ${activeChapter === 'wheel' ? 'is-active' : ''}`}
          data-cursor="hover"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('arsenal');
          }}
        >
          {copy.hud.wheel}
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a
            href="#contato"
            className={`hud-link ${activeChapter === 'contact' ? 'is-active' : ''}`}
            data-cursor="hover"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('contato');
            }}
          >
            {copy.hud.contact}
          </a>

          <div className="hud-lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`hud-lang-btn ${lang === 'pt' ? 'is-active' : ''}`}
              data-cursor="hover"
              onClick={() => setLang('pt')}
            >
              PT
            </button>
            <span style={{ opacity: 0.35 }}>/</span>
            <button
              type="button"
              className={`hud-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              data-cursor="hover"
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Left Vertical Progress Telemetry Rail */}
      <aside className="hud-rail-left" aria-hidden="true">
        <div className="hud-rail-track">
          <div ref={railFillRef} className="hud-rail-fill" />
        </div>
        <span className="hud-rail-label">{railChapterLabel}</span>
      </aside>

      {/* Right Vertical Copyright & Pulse Rail */}
      <aside className="hud-rail-right" aria-hidden="true">
        <span className="hud-rail-label">{copy.hud.copyright}</span>
        <svg
          className="hud-wave-svg"
          width="14"
          height="32"
          viewBox="0 0 14 32"
          fill="none"
        >
          <path
            d="M 7 1 Q 13 8 7 16 Q 1 24 7 31"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      </aside>

      {/* Bottom 4-Corner Perimeter Links */}
      <footer className="hud-bottom-bar">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
        >
          GITHUB ↗
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
        >
          LINKEDIN ↗
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
        >
          WHATSAPP ↗
        </a>
        <button
          type="button"
          data-cursor="hover"
          onClick={() => jumpTo('top')}
        >
          ↑ TOP
        </button>
      </footer>

      {/* CONTINUOUS EXPERIMENTAL SCROLL JOURNEY */}
      <main id="top">
        {/* CHAPTER 00 — NICEUNDERGROUND PARTICLE VOID HERO */}
        <section ref={heroRef} className="nu-hero">
          <div className="nu-hero-top-meta">
            <div>
              <div className="nu-aka-name">{copy.hero.akaTop}</div>
              <div className="nu-aka-sub">{copy.hero.akaSub}</div>
              <div className="nu-scramble-readout" aria-live="polite">
                {scrambleText}
              </div>
            </div>
          </div>

          <div
            className="nu-hero-statement"
            data-robot-topic="hero"
            data-robot-read={
              lang === 'pt'
                ? 'Lendo abertura: "Sistemas agênticos que rodam em código, dados e pessoas" — desde 2022 com LLMs locais!'
                : 'Reading opening: "Agentic systems that run on code, data and people" — building with local LLMs since 2022!'
            }
          >
            <h1 className="nu-statement-title" data-robot-avoid="true">
              <span className="nu-statement-line">{copy.hero.line1}</span>
              <span className="nu-statement-line offset-1">
                {copy.hero.line2}
              </span>
              <span className="nu-statement-line offset-2">
                {copy.hero.line3}
              </span>
            </h1>
          </div>

          <div className="nu-hero-bottom-grid">
            <div className="nu-hold-hint">
              <span className="nu-hold-dot" aria-hidden="true" />
              <span>
                {isHoldingField ? copy.hero.holdingHint : copy.hero.holdHint}
              </span>
            </div>

            <p className="nu-hero-bio" data-robot-avoid="true">
              {copy.hero.bio}
            </p>
          </div>
        </section>

        {/* CHAPTER 01 — MAG28 STACKED FOLDER-TAB DOSSIERS (.service-stack) */}
        <MagServiceStack
          copy={copy.dossiersSection}
          onActiveDossier={handleActiveDossier}
          onModalToggle={setModalOpen}
        />

        {/* CHAPTER 02 — MAG28 STICKY GOLD ZOOM-THROUGH PORTAL */}
        <ZoomPortalSection copy={copy.portalSection} />

        {/* CHAPTER 03 — NICEUNDERGROUND/WORK OPTICAL BARREL DRUM */}
        <UndergroundWorkWheel
          copy={copy.wheelSection}
          onFocusDomain={setRobotThought}
        />

        {/* CHAPTER 04 — DIRECT TRANSMISSION CONTACT FINALE */}
        <section
          id="contato"
          className="nu-contact-section"
          data-robot-topic="contact"
          data-robot-read={copy.robot.thoughts.contact}
        >
          <div>
            <p className="mag-kicker">{copy.contactSection.kicker}</p>
            <h2 className="nu-contact-headline" data-robot-avoid="true">
              {copy.contactSection.line1}
              <span>{copy.contactSection.line2}</span>
            </h2>
            <p className="nu-contact-lead">{copy.contactSection.lead}</p>
          </div>

          <button
            type="button"
            className="nu-giant-email-btn"
            data-cursor="hover"
            data-robot-avoid="true"
            onClick={handleCopyEmail}
          >
            <span className="nu-giant-email-txt">{CONTACT_EMAIL}</span>
            <span className="nu-yellow-label">
              {emailCopied
                ? `✓ ${copy.contactSection.copiedHint}`
                : copy.contactSection.copyHint}
            </span>
          </button>

          <div className="nu-contact-actions">
            <div className="nu-btn-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nu-btn"
                data-cursor="hover"
              >
                <span>
                  {copy.contactSection.whatsappBtn}
                  <span className="nu-caret">_</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nu-btn"
                data-cursor="hover"
              >
                <span>{copy.contactSection.linkedinBtn}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nu-btn"
                data-cursor="hover"
              >
                <span>{copy.contactSection.githubBtn}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="nu-availability">
              {copy.contactSection.availability}
            </p>
          </div>
        </section>
      </main>

      {/* AUTONOMOUS VIEWPORT-WALKING ROBOT COMPANION W-01 */}
      <WalkingRobotCompanion
        copy={copy.robot}
        isBlocked={modalOpen || !bootDone}
        externalThought={robotThought}
        onJumpToContact={() => jumpTo('contato')}
      />
    </SmoothScrollProvider>
  );
}
