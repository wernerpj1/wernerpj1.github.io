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
  title: 'Werner Jacob — Agentic Systems Architect & Senior AI Engineer',
  description:
    'Arquiteto de Sistemas Agênticos, Engenheiro Sênior de Automação com IA & Infraestrutura. Agentes LLM, LlamaIndex, RAG, MCP, Go, Python e Next.js desde 2022.',
  openGraph: {
    title: 'Werner Jacob — Agentic Systems Architect & Senior AI Engineer',
    description:
      'Production multi-agent architectures, pure Go binaries (~16.3 MiB RAM), MCP servers, hybrid RAG, local neural voice cloning, and executive AI enablement.',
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
      className={`${archivoFont.variable} ${groteskFont.variable} ${monoFont.variable} ${sansFont.variable} ${handFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
