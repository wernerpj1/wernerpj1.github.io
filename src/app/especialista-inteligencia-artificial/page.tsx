import type { Metadata } from 'next';
import WernerClusterPage from '@/components/WernerClusterPage';

export const metadata: Metadata = {
  title: 'Especialista em Inteligência Artificial em Curitiba & Remoto',
  description:
    'Werner Jacob: Especialista em Inteligência Artificial desde 2022 construindo agentes autônomos com LlamaIndex, RAG híbrido, servidores MCP, binários Go 24/7, Python ML e capacitação executiva.',
  keywords: [
    'especialista em inteligência artificial',
    'especialista em ia curitiba',
    'engenheiro de inteligência artificial brasil',
    'arquiteto de sistemas com ia',
  ],
  alternates: {
    canonical: '/especialista-inteligencia-artificial/',
  },
  openGraph: {
    title: 'Werner Jacob — Especialista em Inteligência Artificial (Curitiba & Remoto)',
    description:
      'Sistemas multi-agentes em produção desde 2022: WernerOS (117 skills e 14+ MCPs), Elux CRM em Go puro, All-in-One (16.3 MiB RAM), Voice Studio e Random Forest.',
    url: 'https://wernerpj1.github.io/especialista-inteligencia-artificial/',
    images: ['/og-werner.png'],
  },
};

export default function EspecialistaInteligenciaArtificialPage() {
  return (
    <WernerClusterPage
      slug="especialista-inteligencia-artificial"
      kicker="EXPERTISE VERIFICADA EM PRODUÇÃO // CURITIBA & REMOTO"
      h1Plain="Werner Jacob — Especialista em"
      h1Accent="Inteligência Artificial Aplicada."
      lead="Desde 2022 — antes da popularização comercial de wrappers — arquiteto e coloco em produção agentes autônomos conectados a ferramentas reais, modelos locais, RAG híbrido e sistemas em Go, Python e Next.js que rodam 24/7 com consumo mínimo de infraestrutura."
      cardsHeading="Sistemas reais e frentes de engenharia em produção"
      cards={[
        {
          tag: '01 // ORQUESTRAÇÃO MULTI-AGENTE & MCP',
          title: 'WernerOS & Segundo Cérebro (117 Skills · 14+ MCPs)',
          body: 'Engine próprio em CLI + sincronizador determinístico entre Claude Code, Codex e Gemini com orçamento estrito de 6.000 caracteres na raiz, cofre criptografado DPAPI/AES-256-GCM (0 segredos em texto) e conectores MCP auditados com privilégio mínimo.',
        },
        {
          tag: '02 // PLATAFORMA COMERCIAL EM GO PURO',
          title: 'Elux WhatsApp CRM (Zero CGO · Meta Cloud API + QR)',
          body: 'CRM conversacional multi-empresa em binário único Go (69+ testes), com Inbox SSE em tempo real, RAG híbrido SQLite WAL/FTS5, failover automático Claude ↔ Gemini, disparo de vídeo por etapa do Kanban e agendamento Google Agenda.',
        },
        {
          tag: '03 // INFRAESTRUTURA ENXUTA 24/7',
          title: 'All-in-One Newsroom (~16.3 MiB RAM na VPS)',
          body: 'Motor editorial autônomo atrás de Caddy 2 (HTTPS/HSTS/CSP) que acompanha feeds, redige com fonte primária, passa por agente revisor independente, renderiza vídeos via HyperFrames/FFmpeg e publica em múltiplos canais.',
        },
        {
          tag: '04 // VOZ NEURAL, ML 70/30 & CAPACITAÇÃO',
          title: 'Voice Studio, Modelos Preditivos e Ensino Executivo',
          body: 'Clonagem de voz local com Qwen3-TTS e Faster Whisper, estúdio Gemini TTS + vídeo programático usado para capacitar gestores públicos (4 sistemas internos gerados por gestor em < 24h) e comparação Random Forest vs Redes Neurais em split cego 70/30.',
        },
      ]}
      faqs={[
        {
          q: 'Desde quando Werner Jacob trabalha com engenharia de Inteligência Artificial?',
          a: 'Desde 2022, iniciando com modelos LLM locais integrados ao LlamaIndex com conectores e tools personalizados, evoluindo até plataformas multi-agentes em Go, Python e servidores MCP em produção 24/7.',
        },
        {
          q: 'Qual a diferença entre um usuário avançado de prompts e um Especialista em IA?',
          a: 'A entrega em arquitetura completa: controle de contexto sem degradação, isolamento de dados e segredos em cofre (AES-256-GCM / DPAPI), RAG híbrido determinístico, fallback entre múltiplos modelos, observabilidade e custo marginal próximo de zero em VPS enxuta.',
        },
        {
          q: 'Atua também em capacitação de times e empresas não técnicas?',
          a: 'Sim. Já capacitou professoras iniciantes e mentoreou gerentes do setor público em Curitiba — onde um gestor sem programar criou 4 sistemas internos + 1 projeto extra usando estúdio próprio de voz e vídeo explicativo em código.',
        },
        {
          q: 'Está disponível para posições sênior ou projetos de arquitetura de IA remotos?',
          a: 'Sim, baseado em Curitiba/PR com disponibilidade para posições estratégicas no Brasil e remoto para o exterior, além de consultoria sob demanda via WhatsApp, LinkedIn ou e-mail.',
        },
      ]}
    />
  );
}
