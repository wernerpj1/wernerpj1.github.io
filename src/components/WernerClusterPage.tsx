import Link from 'next/link';

export interface WernerClusterCard {
  tag: string;
  title: string;
  body: string;
}

export interface WernerClusterFaq {
  q: string;
  a: string;
}

export interface WernerClusterPageProps {
  slug: string;
  kicker: string;
  h1Plain: string;
  h1Accent: string;
  lead: string;
  cardsHeading: string;
  cards: WernerClusterCard[];
  faqs: WernerClusterFaq[];
}

const CONTACT_EMAIL = 'wernerpj1@gmail.com';
const WHATSAPP_URL =
  'https://wa.me/554188360982?text=Ol%C3%A1%20Werner%2C%20encontrei%20seu%20portf%C3%B3lio%20de%20Especialista%20em%20IA%20e%20gostaria%20de%20conversar!';
const LINKEDIN_URL = 'https://www.linkedin.com/in/werner-pj/';
const GITHUB_URL = 'https://github.com/wernerpj1';

export default function WernerClusterPage(props: WernerClusterPageProps) {
  const canonicalUrl = `https://wernerpj1.github.io/${props.slug}/`;
  const otherSlug =
    props.slug === 'especialista-inteligencia-artificial'
      ? {
          href: '/consultoria-agentes-ia/',
          label: '↗ Consultoria & Arquitetura de Agentes de IA',
        }
      : {
          href: '/especialista-inteligencia-artificial/',
          label: '↗ Especialista em Inteligência Artificial em Curitiba & Remoto',
        };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Werner Jacob',
        item: 'https://wernerpj1.github.io/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${props.h1Plain} ${props.h1Accent}`.trim(),
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: props.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <div className="wcluster-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="wcluster-nav">
        <div className="wcluster-nav-inner">
          <Link href="/" className="wcluster-brand">
            WERNER.JACOB // IA_ARCHITECT
          </Link>
          <Link href="/" className="wcluster-back">
            ← Voltar ao Portfólio Interativo
          </Link>
        </div>
      </header>

      <main className="wcluster-wrap">
        <div className="wcluster-kicker">{props.kicker}</div>
        <h1 className="wcluster-h1">
          {props.h1Plain} <span>{props.h1Accent}</span>
        </h1>
        <p className="wcluster-lead">{props.lead}</p>

        <div className="wcluster-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="wcluster-btn-primary"
          >
            WHATSAPP COMERCIAL →
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="wcluster-btn-ghost"
          >
            LINKEDIN
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="wcluster-btn-ghost"
          >
            GITHUB
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="wcluster-btn-ghost">
            {CONTACT_EMAIL}
          </a>
        </div>

        <section className="wcluster-section" style={{ marginTop: '3rem' }}>
          <h2 className="wcluster-h2">{props.cardsHeading}</h2>
          <div className="wcluster-grid-2">
            {props.cards.map((c) => (
              <article key={c.title} className="wcluster-card">
                <div className="wcluster-card-tag">{c.tag}</div>
                <h3 className="wcluster-card-title">{c.title}</h3>
                <p className="wcluster-card-body">{c.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wcluster-section">
          <h2 className="wcluster-h2">Perguntas frequentes</h2>
          <div className="wcluster-faq-list">
            {props.faqs.map((f) => (
              <article key={f.q} className="wcluster-faq-item">
                <h3 className="wcluster-faq-q">{f.q}</h3>
                <p className="wcluster-faq-a">{f.a}</p>
              </article>
            ))}
          </div>

          <div className="wcluster-actions" style={{ marginTop: '2.2rem' }}>
            <Link href="/" className="wcluster-btn-ghost">
              ← Abrir dossiês completos e terminal interativo
            </Link>
            <Link href={otherSlug.href} className="wcluster-btn-ghost">
              {otherSlug.label}
            </Link>
          </div>
        </section>

        <footer className="wcluster-footer">
          <span>Werner Jacob · Curitiba, PR · Brasil & Remoto Exterior</span>
          <span>Desde 2022 em Engenharia Agêntica & Sistemas em Produção</span>
        </footer>
      </main>
    </div>
  );
}
