import type { Metadata } from 'next';
import WernerClusterPage from '@/components/WernerClusterPage';

export const metadata: Metadata = {
  title: 'Consultoria & Arquitetura de Agentes de IA em Produção',
  description:
    'Projeto e implementação de agentes de IA corporativos com LlamaIndex, MCP servers com privilégio mínimo, RAG SQLite/FTS5, WhatsApp API Oficial da Meta e backends Go/Python enxutos.',
  keywords: [
    'consultoria agentes de ia',
    'arquiteto de agentes ia',
    'implementação rag e mcp empresas',
    'automação inteligente whatsapp empresas',
  ],
  alternates: {
    canonical: '/consultoria-agentes-ia/',
  },
  openGraph: {
    title: 'Consultoria & Arquitetura de Agentes de IA | Werner Jacob',
    description:
      'Agentes autônomos auditáveis sem alucinação de preço/regra, cofres AES-256-GCM, failover multi-LLM e infraestrutura que roda em poucos MB de RAM.',
    url: 'https://wernerpj1.github.io/consultoria-agentes-ia/',
    images: ['/og-werner.png'],
  },
};

export default function ConsultoriaAgentesIaPage() {
  return (
    <WernerClusterPage
      slug="consultoria-agentes-ia"
      kicker="ARQUITETURA SOB MEDIDA // AGENTES, RAG & MCP"
      h1Plain="Arquitetura e Consultoria em"
      h1Accent="Agentes de IA Auditáveis."
      lead="Tirar IA do protótipo frágil e levar para operação real exige engenharia de software rigorosa: travas contra alucinação, failover entre LLMs, autenticação segura e observabilidade de custos."
      cardsHeading="Pilares técnicos aplicados em cada projeto"
      cards={[
        {
          tag: 'PILAR 01 // RAG & CONTROLE DE ALUCINAÇÃO',
          title: 'Respostas presas ao manual e regras de negócio',
          body: 'Indexação local híbrida (SQLite WAL + FTS5) mantendo agentes estritamente dentro das regras aprovadas pela empresa, com protocolo explícito de transferência humana.',
        },
        {
          tag: 'PILAR 02 // MCP & COFRE DE CREDENCIAIS',
          title: 'Conectores com privilégio mínimo e zero segredo exposto',
          body: 'Servidores MCP com travas determinísticas de leitura/escrita em código e credenciais isoladas em cofre DPAPI / AES-256-GCM por AAD.',
        },
        {
          tag: 'PILAR 03 // RESILIÊNCIA MULTI-LLM & CUSTO',
          title: 'Failover automático e binários de baixíssimo consumo',
          body: 'Roteamento com fallback automático entre provedores e backend em Go puro sem CGO (~16 MiB RAM na VPS), evitando desperdício com nuvem superdimensionada.',
        },
        {
          tag: 'PILAR 04 // HABILITAÇÃO DE EQUIPES',
          title: 'Capacitação prática + documentação replicável',
          body: 'Entrega acompanhada de skills canônicas, vídeo explicativo em código (Gemini TTS + HyperFrames/Remotion) e autonomia real para o time interno operar.',
        },
      ]}
      faqs={[
        {
          q: 'Quais linguagens e frameworks fazem parte da arquitetura?',
          a: 'Go (arquitetura hexagonal sem CGO), Python (ML, Qwen3-TTS, Faster Whisper, automação e MCPs), Next.js/TypeScript, SQLite WAL/FTS5, PostgreSQL/Supabase e deploy endurecido atrás de Caddy 2 em VPS Linux.',
        },
        {
          q: 'Você já tem solução pronta caso a demanda seja WhatsApp comercial com IA?',
          a: 'Sim: o Elux CRM (elux.insightmarketingdigital.com.br) já opera em produção com multi-atendimento, Agente IA 24h, Google Agenda em 1 clique, Kanban e suporte à WhatsApp Cloud API Oficial da Meta ou QR Code.',
        },
        {
          q: 'Como funciona a segurança das chaves de API e dados da empresa?',
          a: 'Nenhuma credencial fica em texto puro ou em prompts. As chaves permanecem em cofre criptografado com autenticação AES-256-GCM ou DPAPI, com permissões granulares por papel e auditoria de ações.',
        },
        {
          q: 'Como agendar uma conversa técnica ou entrevista?',
          a: 'Basta chamar diretamente pelo WhatsApp (+55 41 98836-0982 — link nesta página), LinkedIn (linkedin.com/in/werner-pj/) ou e-mail wernerpj1@gmail.com.',
        },
      ]}
    />
  );
}
