import type { Metadata } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const displayFont = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Werner Jacob — Arquiteto de Sistemas Agênticos & Engenheiro Sênior de IA',
  description:
    'Arquiteto de Sistemas Agênticos, Engenheiro Sênior de Automação com IA & Infraestrutura. Agentes LLM, LlamaIndex, RAG, MCP, Go, Python e Next.js desde 2022.',
  openGraph: {
    title: 'Werner Jacob — Agentic Systems Architect & Senior AI Engineer',
    description:
      'Production multi-agent architectures, pure Go binaries (~16 MiB RAM), MCP servers, hybrid RAG, local neural voice cloning, and executive AI enablement.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body>
        <div className="site-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
