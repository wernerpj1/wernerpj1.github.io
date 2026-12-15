import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const archivoFont = localFont({
  src: '../fonts/ArchivoBlack-Regular.woff2',
  weight: '400',
  variable: '--font-archivo',
  display: 'swap',
});

const groteskFont = localFont({
  src: '../fonts/SpaceGrotesk-Variable.woff2',
  weight: '400 700',
  variable: '--font-grotesk',
  display: 'swap',
});

const monoFont = localFont({
  src: [
    { path: '../fonts/IBMPlexMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

const sansFont = localFont({
  src: '../fonts/PlusJakartaSans-Variable.woff2',
  weight: '300 700',
  variable: '--font-sans',
  display: 'swap',
});

const handFont = localFont({
  src: '../fonts/Caveat-Variable.woff2',
  weight: '600 700',
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://wernerpj1.github.io'),
  title: {
    default:
      'Werner Jacob — Especialista em Inteligência Artificial, Agentes de IA & Arquitetura de Sistemas',
    template: '%s | Werner Jacob — Especialista em IA',
  },
  description:
    'Especialista em Inteligência Artificial e Arquiteto de Sistemas Agênticos em Curitiba (Brasil e remoto exterior). Sistemas multi-agente, LlamaIndex, RAG híbrido, MCP, Go, Python e Next.js em produção desde 2022.',
  keywords: [
    'especialista em inteligência artificial',
    'especialista em ia curitiba',
    'arquiteto de agentes de ia',
    'consultor inteligência artificial empresas',
    'engenheiro de ia brasil',
    'sistemas multi-agentes mcp rag',
    'werner jacob',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    title:
      'Werner Jacob — Especialista em Inteligência Artificial & Agentes de IA',
    description:
      'Multi-agent architectures, pure Go binaries (~16.3 MiB RAM), 14+ MCP servers, hybrid RAG, local neural voice cloning, and executive AI enablement since 2022.',
    url: 'https://wernerpj1.github.io/',
    siteName: 'Werner Jacob — Especialista em IA',
    locale: 'pt_BR',
    type: 'profile',
    images: [
      {
        url: '/og-werner.png',
        width: 1200,
        height: 630,
        alt: 'Werner Jacob — Especialista em Inteligência Artificial e Arquiteto de Sistemas Agênticos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Werner Jacob — Especialista em Inteligência Artificial & Agentes de IA',
    description:
      'Arquitetura de sistemas agênticos, RAG híbrido, MCP e automação em produção desde 2022.',
    images: ['/og-werner.png'],
  },
};

const personProfileSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': 'https://wernerpj1.github.io/#profilepage',
      url: 'https://wernerpj1.github.io/',
      name: 'Werner Jacob — Especialista em Inteligência Artificial & Arquitetura de Sistemas',
      inLanguage: 'pt-BR',
      mainEntity: {
        '@id': 'https://wernerpj1.github.io/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://wernerpj1.github.io/#person',
      name: 'Werner Jacob',
      alternateName: 'Werner Purens Jacob',
      jobTitle:
        'Especialista em Inteligência Artificial & Arquiteto de Sistemas Agênticos',
      description:
        'Especialista em Inteligência Artificial construindo sistemas agênticos desde 2022 (LLMs locais, LlamaIndex, tool-calling, RAG híbrido, servidores MCP, binários Go em produção, clonagem neural de voz e capacitação executiva em IA).',
      url: 'https://wernerpj1.github.io/',
      image: 'https://wernerpj1.github.io/og-werner.png',
      email: 'mailto:wernerpj1@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Curitiba',
        addressRegion: 'PR',
        addressCountry: 'BR',
      },
      sameAs: [
        'https://github.com/wernerpj1',
        'https://www.linkedin.com/in/werner-pj/',
        'https://elux.insightmarketingdigital.com.br/',
      ],
      knowsAbout: [
        'Inteligência Artificial Aplicada',
        'Agentes Autônomos com LLM',
        'Model Context Protocol (MCP)',
        'RAG Híbrido (SQLite WAL/FTS5)',
        'LlamaIndex',
        'Go (Golang)',
        'Python Machine Learning (Random Forest & Neural Networks)',
        'Clonagem Neural de Voz (Qwen3-TTS & Gemini TTS)',
        'Next.js & TypeScript',
        'Infraestrutura Linux VPS & VMs Citrix',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivoFont.variable} ${groteskFont.variable} ${monoFont.variable} ${sansFont.variable} ${handFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personProfileSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
