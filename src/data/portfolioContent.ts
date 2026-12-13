export type Lang = 'pt' | 'en';

export interface SystemCard {
  id: string;
  index: string;
  title: string;
  category: string;
  accent: string;
  surfaceTint: string;
  metricBig: string;
  metricLabel: string;
  summary: string;
  architecture: string[];
  telemetry: { label: string; value: string }[];
  terminalLines: string[];
  robotComment: string;
}

export interface EnablementStory {
  index: string;
  tag: string;
  headline: string;
  highlight: string;
  body: string;
}

export interface StackChapter {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  pills: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  detail: string;
}

export interface PortfolioCopy {
  metaTitle: string;
  metaDescription: string;
  preloaderTag: string;
  preloaderLine: string;
  skipLabel: string;
  nav: {
    systems: string;
    impact: string;
    stack: string;
    contact: string;
    status: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3Accent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
    stats: { value: string; label: string }[];
  };
  marquee1: string[];
  systemsSection: {
    chapter: string;
    headline: string;
    sub: string;
    scrollLockHint: string;
    cards: SystemCard[];
  };
  impactSection: {
    chapter: string;
    headline1: string;
    headline2: string;
    intro: string;
    stories: EnablementStory[];
  };
  marquee2: string[];
  stackSection: {
    chapter: string;
    headline: string;
    sub: string;
    items: StackChapter[];
    timelineTitle: string;
    timeline: TimelineEntry[];
  };
  contactSection: {
    chapter: string;
    headline1: string;
    headline2: string;
    lead: string;
    availability: string;
    copyEmailLabel: string;
    copiedLabel: string;
    whatsappLabel: string;
  };
  robot: {
    name: string;
    role: string;
    states: {
      idle: string;
      exploring: string;
      scanning: string;
      mentor: string;
      dragging: string;
    };
    panelTitle: string;
    panelSubtitle: string;
    thoughtLabel: string;
    meters: { focus: string; synergy: string; fps: string };
    actions: {
      pitch: string;
      stack: string;
      boost: string;
      hire: string;
    };
    thoughts: {
      welcome: string;
      dragged: string;
      pitch: string;
      stack: string;
      boost: string;
      impact: string;
      contact: string;
    };
    memoriesTitle: string;
    dragHint: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioCopy> = {
  pt: {
    metaTitle: 'Werner Jacob — Arquiteto de Sistemas Agênticos & Engenheiro Sênior de IA',
    metaDescription:
      'Arquiteto de Sistemas Agênticos e Engenheiro Sênior de Automação com IA & Infraestrutura. Construindo agentes com tool calling, RAG, MCP e sistemas em Go, Python e Next.js desde 2022.',
    preloaderTag: 'WERNER.OS // ARQUITETURA AGÊNTICA',
    preloaderLine: 'AGENTES REAIS. BINÁRIOS ENXUTOS. IMPACTO EM PRODUÇÃO.',
    skipLabel: 'Pular intro',
    nav: {
      systems: 'Sistemas',
      impact: 'Impacto',
      stack: ' Domínio',
      contact: 'Contato',
      status: 'CURITIBA & REMOTO GLOBAL',
    },
    hero: {
      eyebrow: 'ARQUITETO DE SISTEMAS AGÊNTICOS · ENGENHEIRO SÊNIOR DE IA & INFRA',
      line1: 'ARQUITETURA',
      line2: 'AGÊNTICA.',
      line3Accent: 'EM PRODUÇÃO.',
      lead:
        'Enquanto o mercado apenas conversava com prompts, construo agentes com modelos locais, LlamaIndex, RAG, conectores MCP próprios e plataformas em Go, Python e Next.js desde 2022 — somando engenharia 24/7 em VPS à multiplicação de líderes e equipes.',
      ctaPrimary: 'Explorar Sistemas',
      ctaSecondary: 'Falar no WhatsApp',
      scrollHint: 'ROLE PARA DESTRAVAR OS CAPÍTULOS',
      stats: [
        { value: '2022', label: 'Agentes, LlamaIndex & LLMs Locais' },
        { value: '100+', label: 'Skills Modulares Orquestradas' },
        { value: '14+', label: 'Conectores MCP Auditados' },
        { value: '~16 MiB', label: 'RAM em Produção 24/7 (Go Puro)' },
      ],
    },
    marquee1: [
      'SISTEMAS AGÊNTICOS',
      'PROTOCOLO MCP',
      'GO HEXAGONAL ZERO-CGO',
      'RAG HÍBRIDO FTS5',
      'CLONAGEM DE VOZ LOCAL',
      'VÍDEO EM CÓDIGO',
      'AI ENABLEMENT EXECUTIVO',
    ],
    systemsSection: {
      chapter: '01 / SISTEMAS CONSTRUÍDOS & EM OPERAÇÃO',
      headline: 'ENGENHARIA QUE RODA DE VERDADE.',
      sub: 'Continue rolando para baixo: o palco trava e revela cada plataforma lado a lado antes de seguir viagem.',
      scrollLockHint: 'SCROLL TRAVADO · DESLIZANDO SISTEMAS →',
      cards: [
        {
          id: 'werneros',
          index: '01',
          title: 'WERNER.OS & SEGUNDO CÉREBRO',
          category: 'SISTEMA OPERACIONAL COGNITIVO MULTI-AGENTE',
          accent: '#FF551A',
          surfaceTint: 'rgba(255, 85, 26, 0.08)',
          metricBig: '100+ SKILLS',
          metricLabel: 'Orçamento estrito de 6.000 chars na raiz · Zero degradação de contexto',
          summary:
            'Engine próprio (CLI + sincronizador determinístico) que governa memória, tarefas, cofre DPAPI/AES-256-GCM, 14+ servidores MCP com privilégio mínimo e rotinas autônomas headless entre Claude Code, Codex e Gemini.',
          architecture: ['CLI Engine', '14+ MCP Servers', 'Progressive Disclosure', 'Headless Routines', 'DPAPI Vault'],
          telemetry: [
            { label: 'SKILLS ATIVAS', value: '117 catalogadas' },
            { label: 'CONECTORES MCP', value: '14 verificados' },
            { label: 'SEGREDOS EM TEXTO', value: '0 (100% Cofre)' },
          ],
          terminalLines: [
            '$ werner brain sync',
            '✓ 117 skills indexadas (boot enxuto + biblioteca por projeto)',
            '✓ 14 conectores MCP auditados (readonly / escopo mínimo)',
            '✓ Rotinas headless sincronizadas: Claude · Codex · Gemini',
          ],
          robotComment: 'Eu moro numa arquitetura inspirada no WernerOS: contexto limpo, zero segredo vazado e +100 skills sob demanda!',
        },
        {
          id: 'elux',
          index: '02',
          title: 'ELUX — AUTONOMOUS WHATSAPP CRM',
          category: 'PLATAFORMA MULTI-TENANT DE VENDAS & ATENDIMENTO IA',
          accent: '#2EE59D',
          surfaceTint: 'rgba(46, 229, 157, 0.07)',
          metricBig: 'GO PURO',
          metricLabel: 'Binário único sem CGO · Arquitetura Hexagonal · 69+ testes automatizados',
          summary:
            'CRM conversacional multi-empresa operando tanto WhatsApp Cloud API Oficial da Meta quanto conexões QR, com Inbox SSE em tempo real, RAG híbrido SQLite WAL/FTS5, failover automático Claude ↔ Gemini, disparo de vídeo por etapa do Kanban e voz neural.',
          architecture: ['Go Hexagonal', 'SQLite WAL/FTS5', 'Meta Cloud API', 'AES-256-GCM', 'Multi-LLM Failover'],
          telemetry: [
            { label: 'ARQUITETURA', value: 'Binário Único Go' },
            { label: 'CANAIS', value: 'Cloud API + QR Sync' },
            { label: 'CRIPTOGRAFIA', value: 'AES-256-GCM por AAD' },
          ],
          terminalLines: [
            'elux serve --env=production',
            '✓ Canal Oficial Meta Cloud API + HMAC-SHA256 verificados',
            '✓ RAG FTS5 + StageMedia Video Engine prontos',
            '✓ Failover automático: cli-claude -> gemini-reserve (0 downtime)',
          ],
          robotComment: 'Olha o Elux: binário único em Go puro, API Oficial da Meta, vídeo automático por etapa do funil e cofre AES-256-GCM!',
        },
        {
          id: 'allinone',
          index: '03',
          title: 'ALL-IN-ONE — NEWSROOM 24/7',
          category: 'MOTOR EDITORIAL & MÍDIA AUTÔNOMA MULTI-MARCA',
          accent: '#FFB020',
          surfaceTint: 'rgba(255, 176, 32, 0.07)',
          metricBig: '16.3 MiB',
          metricLabel: 'Consumo real de RAM combinada (serve + worker) rodando 24/7 em VPS Linux',
          summary:
            'Plataforma enxuta (~18 MB) atrás de Caddy 2 (HTTPS/HSTS/CSP) que monitora feeds internacionais, redige com fonte primária, passa por agente revisor independente, renderiza carrosséis/Reels programáticos e publica em WordPress, Next.js e redes.',
          architecture: ['Go + SQLite', 'Caddy 2 Hardened', 'HyperFrames MP4', 'Google OAuth 2.0', 'Signed HMAC Media'],
          telemetry: [
            { label: 'MEMÓRIA EM VPS', value: '~16,3 MiB RAM' },
            { label: 'TAMANHO BINÁRIO', value: '~18 MB estático' },
            { label: 'SEGURANÇA WEB', value: 'OAuth + CSRF + CSP' },
          ],
          terminalLines: [
            'systemctl status allinone allinone-worker',
            '● active (running) — memory: 16.3 MiB total',
            '✓ Radar RSS/Social -> Redator -> Portão Revisor Independente',
            '✓ Render HyperFrames 9:16 + Publicação Omnichannel OK',
          ],
          robotComment: '16,3 MiB de RAM pra rodar servidor web + worker autônomo 24/7 na VPS! Enquanto outros gastam 2 GB num container vazio.',
        },
        {
          id: 'voicestudio',
          index: '04',
          title: 'VOICE STUDIO & MULTIMODAL VIDEO',
          category: 'CLONAGEM NEURAL LOCAL & VÍDEOS EXPLICATIVOS EM CÓDIGO',
          accent: '#38BDF8',
          surfaceTint: 'rgba(56, 189, 248, 0.07)',
          metricBig: 'QWEN + GEMINI',
          metricLabel: 'Síntese neural local GPU/CPU + Estúdio de vídeos explicativos para diretorias',
          summary:
            'App desktop e API local em Python unindo clonagem de voz (Qwen3-TTS com gestão resiliente de VRAM/FP32) e transcrição Faster Whisper a um estúdio web com Gemini TTS (escolha de voz e tom) + HyperFrames, Remotion, OpenScreen e FFmpeg.',
          architecture: ['Python + Qwen3-TTS', 'Faster Whisper', 'Gemini TTS Tone', 'HyperFrames & Remotion', 'FFmpeg Pipeline'],
          telemetry: [
            { label: 'IDIOMAS VOZ/ASR', value: 'PT-BR · EN-US · ES' },
            { label: 'CUSTO POR MINUTO', value: 'R$ 0 (Local/Free)' },
            { label: 'SAÍDA DE VÍDEO', value: 'HTML/React -> MP4' },
          ],
          terminalLines: [
            'POST http://127.0.0.1:5050/synthesize { voice: "custom", lang: "EN" }',
            '✓ CUDA/CPU fallback validado sem NaN/OOM',
            '✓ Gemini TTS (voz + tom executivo) -> HyperFrames + FFmpeg MP4',
            '✓ Vídeo explicativo pronto para apresentação de diretoria',
          ],
          robotComment: 'Esse estúdio de Gemini TTS + vídeo em código fez tanto sucesso que 3 gerentes pediram demonstração em menos de 24 horas!',
        },
        {
          id: 'quantml',
          index: '05',
          title: 'PREDICTIVE ML & ARBITRAGE',
          category: 'REDES NEURAIS, RANDOM FOREST & SPREAD EM TEMPO REAL',
          accent: '#A78BFA',
          surfaceTint: 'rgba(167, 139, 250, 0.07)',
          metricBig: '70 / 30 SPLIT',
          metricLabel: 'Treino vs. Validação em séries históricas da Bolsa + Monitor Cripto',
          summary:
            'Modelagem preditiva em Python comparando Redes Neurais e ensembles de árvore para prever direção de ativos na bolsa — onde o Random Forest atingiu a maior fidelidade ao movimento real (isolando acerto direcional vs. janela horária) — além de bot de spread Mercado Bitcoin × Binance.',
          architecture: ['Python ML', 'Random Forest', 'Neural Networks', '70/30 Backtest', 'Exchange Spread API'],
          telemetry: [
            { label: 'MELHOR MODELO', value: 'Random Forest' },
            { label: 'PARTIÇÃO DADOS', value: '70% Treino / 30% Val' },
            { label: 'ARBITRAGEM', value: 'MB × Binance Live' },
          ],
          terminalLines: [
            'python train_market_direction.py --split 0.70 --compare nn,rf',
            '✓ Dataset: 70% train / 30% out-of-sample validation',
            '✓ Random Forest superou Rede Neural na direção da tendência',
            '✓ Diagnóstico honesto: alta precisão direcional, lag na janela horária',
          ],
          robotComment: 'Engenheiro de verdade não mente métrica: testou Rede Neural vs Random Forest em 70/30 e isolou direção vs timing!',
        },
      ],
    },
    impactSection: {
      chapter: '02 / MULTIPLICAÇÃO EXECUTIVA & PIONEIRISMO',
      headline1: 'NÃO SÓ CONSTRUO.',
      headline2: 'MULTIPLICO EQUIPES.',
      intro:
        'A verdadeira senioridade aparece quando você pega problemas complexos de infraestrutura e negócios e transforma pessoas não-técnicas em criadores autônomos de tecnologia.',
      stories: [
        {
          index: '01',
          tag: 'GESTÃO PÚBLICA MUNICIPAL · EFEITO VIRAL EM < 24H',
          headline: 'Um gestor sem saber programar entregou 4 sistemas internos + 1 projeto extra.',
          highlight: '+3 gerências requisitando capacitação no mesmo dia',
          body:
            'Atuando como Técnico Sênior na sustentação de servidores e VMs críticas (Citrix), usei janelas sem chamados para mentorar um gerente na criação de sistemas com IA — e construí para ele um estúdio com Gemini TTS (escolha de voz e tom) + ferramentas de vídeo em código (HyperFrames, Remotion, OpenScreen, FFmpeg) para apresentar os sistemas às diretorias. Em menos de 24h, outros 3 gerentes pediram acesso e abriram convite para aula oficial às lideranças.',
        },
        {
          index: '02',
          tag: 'DESDE 2022 · ANTES DA MODA DOS WRAPPERS',
          headline: 'Modelos locais, LlamaIndex, RAG e conectores construídos na unha.',
          highlight: '4+ anos desenhando tool calling e memória agêntica',
          body:
            'Enquanto o mercado descobria o chat básico, eu já rodava LLMs localmente integrados ao LlamaIndex, escrevendo minhas próprias tools, conectores de dados e pipelines RAG para agentes executarem ações reais com controle determinístico.',
        },
        {
          index: '03',
          tag: 'EDUCAÇÃO & EMPREENDEDORISMO',
          headline: 'Professoras iniciantes automatizando aulas e abrindo negócios próprios.',
          highlight: 'Tradução de IA avançada para linguagem humana',
          body:
            'Treinamento prático para educadoras com zero bagagem técnica na rede municipal: automação de planos de aula, criação de materiais didáticos e roteiro prático de ferramentas para as que desejavam empreender.',
        },
      ],
    },
    marquee2: [
      'DISPONÍVEL PARA ARQUITETURA DE IA',
      'ENGENHARIA DE AGENTES & MCP',
      'AUTOMAÇÃO FULL-STACK GO / PYTHON / NEXT.JS',
      'INFRAESTRUTURA SÊNIOR & VMS',
      'CURITIBA OU REMOTO GLOBAL',
    ],
    stackSection: {
      chapter: '03 / DOMÍNIO TÉCNICO & TRAJETÓRIA',
      headline: 'VISÃO DE NEGÓCIO. RIGOR DE INFRA.',
      sub: 'Clique em cada frente para inspecionar as ferramentas que opero em produção.',
      items: [
        {
          index: '01',
          title: 'Engenharia Agêntica, RAG & Protocolo MCP',
          subtitle: 'Orquestração multi-modelo, memória enxuta e conectores seguros',
          summary:
            'Criação e auditoria de servidores MCP, engenharia canônica de skills com divulgação progressiva, LlamaIndex, RAG híbrido (SQLite FTS5 + vetorial), máquinas de estado conversacionais e rotinas autônomas supervisionadas.',
          pills: ['MCP Servers', 'RAG FTS5 & Vector', 'LlamaIndex', 'Claude Code / Codex / Gemini', 'Tool Calling', 'Canonical Skills', 'n8n'],
        },
        {
          index: '02',
          title: 'Backend de Alta Eficiência & Web Moderna',
          subtitle: 'De binários Go de 16 MiB a interfaces contínuas em Next.js',
          summary:
            'Arquitetura hexagonal em Go puro (zero CGO, concorrência segura, SSE, webhooks HMAC), automações e APIs em Python, aplicações full-stack em TypeScript/Next.js, React, Angular e PHP/Laravel.',
          pills: ['Go (Hexagonal)', 'Python', 'TypeScript', 'Next.js (App Router)', 'React', 'Angular', 'PHP / Laravel', 'SQLite WAL', 'Supabase / Postgres'],
        },
        {
          index: '03',
          title: 'Voz Neural, Vídeo Programático & Motion',
          subtitle: 'Pipelines multimodais completos controlados por código',
          summary:
            'Clonagem e síntese neural local (Qwen3-TTS, Faster Whisper) e em nuvem (Gemini TTS com controle de tom, Edge TTS), renderização de vídeo em HTML/React (HyperFrames, Remotion, OpenScreen, FFmpeg) e coreografia web 60/120 FPS (GSAP ScrollTrigger, Lenis, Motion).',
          pills: ['Qwen3-TTS', 'Gemini TTS', 'Faster Whisper', 'HyperFrames', 'Remotion', 'FFmpeg', 'GSAP ScrollTrigger', 'Lenis', 'Motion'],
        },
        {
          index: '04',
          title: 'Infraestrutura Sênior, VMs Críticas & Segurança',
          subtitle: 'Estabilidade corporativa, Linux hardening e criptografia',
          summary:
            'Sustentação sênior de ambientes virtualizados críticos (Citrix / VMs de servidores), administração de VPS Linux com Caddy 2 (HTTPS, HSTS, CSP), cofres criptografados AES-256-GCM / DPAPI e controle RBAC.',
          pills: ['Citrix & Server VMs (Sênior)', 'Linux VPS', 'Caddy 2 HTTPS/CSP', 'AES-256-GCM Vault', 'SSH Hardening', 'Systemd Daemons'],
        },
      ],
      timelineTitle: 'LINHA DO TEMPO VERIFICADA',
      timeline: [
        {
          period: '2026 — ATUAL',
          role: 'Técnico de Suporte Sênior (Infraestrutura & VMs) + Multiplicador de IA',
          org: 'Quality · Ambiente Corporativo Municipal / Arlequim',
          detail: 'Promovido a Sênior em ago/2026 na sustentação de máquinas virtuais críticas; referência interna espontânea em criação de sistemas e estúdios multimodais com IA para gestores.',
        },
        {
          period: '2022 — ATUAL',
          role: 'Arquiteto Independente de Sistemas Agênticos & Plataformas',
          org: 'WernerOS · Elux CRM · all-in-one · Voice Studio',
          detail: 'De agentes locais com LlamaIndex e ML preditivo em 2022–2023 a plataformas multi-tenant em Go, Python e Next.js operando 24/7 em produção.',
        },
        {
          period: '2022',
          role: 'Desenvolvedor de Software Full Stack',
          org: 'UEX Tecnologia',
          detail: 'Desenvolvimento frontend em Angular e backend em PHP/Laravel, validação transacional e entrega de features corporativas.',
        },
        {
          period: '2013 — 2021',
          role: 'Gestor Operacional & Criador de Software Próprio',
          org: 'Safe Park · Bacharel em Administração (FAE, 2013)',
          detail: 'Gestão financeira/operacional completa e desenvolvimento do sistema próprio de controle de pátio e faturamento de mensalistas.',
        },
      ],
    },
    contactSection: {
      chapter: '04 / PRÓXIMO PASSO',
      headline1: 'PRECISA DE QUEM CONSTRÓI',
      headline2: 'E FAZ ACONTECER?',
      lead:
        'Disponível para posições Sênior / Especialista em Engenharia de Automação com IA, Arquitetura Agêntica, Desenvolvimento Full-Stack ou Infraestrutura — presencial/híbrido em Curitiba ou remoto global (CLT / PJ).',
      availability: 'CNPJ ATIVO · CURITIBA (UTC-3) & REMOTO · INÍCIO ATÉ 30 DIAS (NEGOCIÁVEL)',
      copyEmailLabel: 'Copiar e-mail',
      copiedLabel: 'E-mail copiado!',
      whatsappLabel: 'Chamar no WhatsApp',
    },
    robot: {
      name: 'w-01',
      role: 'COMPANHEIRO AGÊNTICO DE WERNER',
      states: {
        idle: 'w-01 • online',
        exploring: 'w-01 • patrulhando',
        scanning: 'w-01 • lendo cards ↔',
        mentor: 'w-01 • modo mentor',
        dragging: 'w-01 • voo livre!',
      },
      panelTitle: 'W-01 // CONSOLE DO AGENTE',
      panelSubtitle: 'CÉREBRO LOCAL · ZERO SERVIDOR EXTERNO',
      thoughtLabel: 'TELEMETRIA DO AGENTE',
      meters: { focus: 'Contexto Limpo', synergy: 'Autoridade IA', fps: 'Energia 120Hz' },
      actions: {
        pitch: '⚡ Resumo 15s',
        stack: '🔍 Sob o Capô',
        boost: '🛠️ Dar Tokens',
        hire: '📡 Contratar',
      },
      thoughts: {
        welcome: 'Oi! Eu sou o W-01. Pode me arrastar pela tela ou rolar pra ver os cards abrirem na horizontal!',
        dragged: 'Física 1:1 sem re-render no React! Pode me estacionar onde ficar melhor pra sua leitura.',
        pitch: 'Resumo pra recrutador: Werner une VMs críticas (Sênior) + Agentes/RAG/MCP desde 2022 + Go/Python/Next.js + didática que multiplica gerentes!',
        stack: 'Esta página roda 100% estática no GitHub Pages: Next.js Export + Lenis no ticker do GSAP + ScrollTrigger Pin + MotionValue 1:1.',
        boost: 'Tokens limpos recebidos! Contexto em 6.000 chars e zero alucinação no pipeline!',
        impact: 'Imagina um técnico sênior que no tempo livre ensina um gestor a criar 4 sistemas e em 24h atrai mais 3 gerências!',
        contact: 'Gostou do que viu? Clica no e-mail pra copiar ou chama o Werner direto no WhatsApp!',
      },
      memoriesTitle: 'Log desta visita',
      dragHint: 'Arraste-me ou clique para abrir o console',
    },
  },
  en: {
    metaTitle: 'Werner Jacob — Agentic Systems Architect & Senior AI Automation Engineer',
    metaDescription:
      'Agentic Systems Architect and Senior AI Automation & Infrastructure Engineer. Building tool-calling LLM agents, RAG, MCP servers, and lean Go, Python & Next.js platforms since 2022.',
    preloaderTag: 'WERNER.OS // AGENTIC ARCHITECTURE',
    preloaderLine: 'REAL AGENTS. LEAN BINARIES. PRODUCTION IMPACT.',
    skipLabel: 'Skip intro',
    nav: {
      systems: 'Systems',
      impact: 'Impact',
      stack: 'Mastery',
      contact: 'Contact',
      status: 'CURITIBA, BRAZIL (UTC-3) & GLOBAL REMOTE',
    },
    hero: {
      eyebrow: 'AGENTIC SYSTEMS ARCHITECT · SENIOR AI AUTOMATION & INFRA ENGINEER',
      line1: 'AGENTIC',
      line2: 'SYSTEMS.',
      line3Accent: 'IN PRODUCTION.',
      lead:
        'While most stopped at chat prompts, I have been engineering local LLM agents, LlamaIndex tool-calling, custom RAG & MCP connectors, and 24/7 Go, Python, and Next.js platforms since 2022 — pairing production rigor with executive AI enablement.',
      ctaPrimary: 'Explore Systems',
      ctaSecondary: 'Chat on WhatsApp',
      scrollHint: 'SCROLL TO UNLOCK CHAPTERS',
      stats: [
        { value: '2022', label: 'Local LLMs, Agents & LlamaIndex' },
        { value: '100+', label: 'Modular Skills Orchestrated' },
        { value: '14+', label: 'Audited MCP Connectors' },
        { value: '~16 MiB', label: '24/7 Production RAM (Pure Go)' },
      ],
    },
    marquee1: [
      'AGENTIC SYSTEMS',
      'MCP PROTOCOL',
      'PURE GO HEXAGONAL',
      'HYBRID FTS5 RAG',
      'LOCAL VOICE CLONING',
      'PROGRAMMATIC VIDEO',
      'EXECUTIVE AI ENABLEMENT',
    ],
    systemsSection: {
      chapter: '01 / PRODUCTION SYSTEMS & PLATFORMS',
      headline: 'ENGINEERING THAT ACTUALLY SHIPS.',
      sub: 'Keep scrolling down: the stage locks in place and unfolds every platform horizontally before resuming descent.',
      scrollLockHint: 'STAGE PINNED · UNFOLDING SYSTEMS →',
      cards: [
        {
          id: 'werneros',
          index: '01',
          title: 'WERNER.OS & SECOND BRAIN',
          category: 'MULTI-AGENT COGNITIVE OPERATING SYSTEM',
          accent: '#FF551A',
          surfaceTint: 'rgba(255, 85, 26, 0.08)',
          metricBig: '100+ SKILLS',
          metricLabel: 'Strict 6,000-char root context budget · Zero attention degradation',
          summary:
            'Custom CLI engine and deterministic sync layer governing agent memory, encrypted DPAPI/AES-256-GCM secrets, 14+ least-privilege MCP servers, and autonomous headless routines across Claude Code, Codex, and Gemini.',
          architecture: ['CLI Engine', '14+ MCP Servers', 'Progressive Disclosure', 'Headless Routines', 'Encrypted Vault'],
          telemetry: [
            { label: 'INDEXED SKILLS', value: '117 modular' },
            { label: 'MCP SERVERS', value: '14 verified' },
            { label: 'PLAINTEXT SECRETS', value: '0 (100% Vault)' },
          ],
          terminalLines: [
            '$ werner brain sync',
            '✓ 117 skills indexed (lean boot + project-scoped library)',
            '✓ 14 MCP connectors audited (read-only / least-privilege)',
            '✓ Headless routines synced: Claude · Codex · Gemini',
          ],
          robotComment: 'My architecture mirrors WernerOS: strict context budget, zero leaked secrets, and 100+ modular skills!',
        },
        {
          id: 'elux',
          index: '02',
          title: 'ELUX — AUTONOMOUS WHATSAPP CRM',
          category: 'MULTI-TENANT CONVERSATIONAL AI SALES ENGINE',
          accent: '#2EE59D',
          surfaceTint: 'rgba(46, 229, 157, 0.07)',
          metricBig: 'PURE GO',
          metricLabel: 'Single static binary (zero CGO) · Hexagonal Architecture · 69+ automated tests',
          summary:
            'Multi-org WhatsApp CRM supporting both official Meta Cloud API and QR channels, real-time SSE inbox, SQLite WAL/FTS5 hybrid RAG, automatic Claude ↔ Gemini failover, stage-triggered video delivery, and neural voice replies.',
          architecture: ['Go Hexagonal', 'SQLite WAL/FTS5', 'Meta Cloud API', 'AES-256-GCM', 'Multi-LLM Failover'],
          telemetry: [
            { label: 'RUNTIME', value: 'Single Go Binary' },
            { label: 'DRIVERS', value: 'Meta Cloud + QR' },
            { label: 'SECURITY', value: 'AES-256-GCM + HMAC' },
          ],
          terminalLines: [
            'elux serve --env=production',
            '✓ Meta Official Cloud API + HMAC-SHA256 verified',
            '✓ Hybrid FTS5 RAG + StageMedia Video Engine active',
            '✓ Automatic failover: cli-claude -> gemini-reserve (0 downtime)',
          ],
          robotComment: 'Check out Elux: zero-CGO Go binary, official Meta Cloud API, Kanban video triggers, and AES-256-GCM vault!',
        },
        {
          id: 'allinone',
          index: '03',
          title: 'ALL-IN-ONE — 24/7 AI NEWSROOM',
          category: 'AUTONOMOUS MULTI-BRAND PUBLISHING & MEDIA ENGINE',
          accent: '#FFB020',
          surfaceTint: 'rgba(255, 176, 32, 0.07)',
          metricBig: '16.3 MiB',
          metricLabel: 'Combined live RAM footprint (server + worker) running 24/7 on Linux VPS',
          summary:
            'Ultra-lean ~18 MB Go + SQLite platform behind Caddy 2 (HTTPS/HSTS/CSP) automating source radar, primary-source drafting, independent AI editorial review gates, programmatic HyperFrames Reels, and WordPress/Next.js publishing.',
          architecture: ['Go + SQLite', 'Caddy 2 Hardened', 'HyperFrames MP4', 'Google OAuth 2.0', 'Signed HMAC Media'],
          telemetry: [
            { label: 'LIVE VPS RAM', value: '~16.3 MiB total' },
            { label: 'BINARY SIZE', value: '~18 MB static' },
            { label: 'HARDENING', value: 'OAuth + CSRF + CSP' },
          ],
          terminalLines: [
            'systemctl status allinone allinone-worker',
            '● active (running) — memory: 16.3 MiB combined',
            '✓ Source Radar -> Writer -> Independent Reviewer Gate',
            '✓ HyperFrames 9:16 video render + Omnichannel publish OK',
          ],
          robotComment: '16.3 MiB of RAM for a 24/7 web server + autonomous media worker! Lean systems engineering at its finest.',
        },
        {
          id: 'voicestudio',
          index: '04',
          title: 'VOICE STUDIO & EXPLAINER ENGINE',
          category: 'LOCAL NEURAL VOICE CLONING & CODE-DRIVEN VIDEO',
          accent: '#38BDF8',
          surfaceTint: 'rgba(56, 189, 248, 0.07)',
          metricBig: 'QWEN + GEMINI',
          metricLabel: 'Local GPU/CPU voice cloning + Executive video studio for board presentations',
          summary:
            'Python desktop & local API suite combining Qwen3-TTS voice cloning and Faster Whisper ASR with a custom Gemini TTS voice/tone selector wired into HyperFrames, Remotion, OpenScreen, and FFmpeg explainer video pipelines.',
          architecture: ['Python + Qwen3-TTS', 'Faster Whisper', 'Gemini TTS Tone', 'HyperFrames & Remotion', 'FFmpeg Pipeline'],
          telemetry: [
            { label: 'VOICE / ASR LANGS', value: 'EN-US · PT-BR · ES' },
            { label: 'MARGINAL COST', value: '$0 (Local / Free)' },
            { label: 'VIDEO OUTPUT', value: 'HTML/React -> MP4' },
          ],
          terminalLines: [
            'POST http://127.0.0.1:5050/synthesize { voice: "custom", lang: "EN" }',
            '✓ GPU/CPU FP32 fallback verified with zero NaN/OOM',
            '✓ Gemini TTS (executive voice/tone) -> HyperFrames + FFmpeg MP4',
            '✓ Board-ready explainer video rendered automatically',
          ],
          robotComment: 'This Gemini TTS + programmatic video studio sparked organic demand from 3 more managers in under 24 hours!',
        },
        {
          id: 'quantml',
          index: '05',
          title: 'PREDICTIVE ML & ARBITRAGE',
          category: 'NEURAL NETWORKS, RANDOM FOREST & LIVE CRYPTO SPREAD',
          accent: '#A78BFA',
          surfaceTint: 'rgba(167, 139, 250, 0.07)',
          metricBig: '70 / 30 SPLIT',
          metricLabel: 'Out-of-sample equity chart backtesting + Real-time exchange spread bot',
          summary:
            'Predictive Python modeling comparing Neural Networks against tree ensembles on stock market series — finding Random Forest achieved superior directional movement fidelity on the 30% test split (honestly isolating timing lag) — plus live Mercado Bitcoin × Binance spread alerts.',
          architecture: ['Python ML', 'Random Forest', 'Neural Networks', '70/30 Validation', 'Crypto Spread API'],
          telemetry: [
            { label: 'TOP ENSEMBLE', value: 'Random Forest' },
            { label: 'VALIDATION', value: '70% Train / 30% Test' },
            { label: 'ARBITRAGE', value: 'MB × Binance Live' },
          ],
          terminalLines: [
            'python train_market_direction.py --split 0.70 --compare nn,rf',
            '✓ Strict 70% train / 30% out-of-sample validation split',
            '✓ Random Forest outperformed Neural Net on directional move',
            '✓ Engineering audit: high directional accuracy, temporal window lag noted',
          ],
          robotComment: 'Real engineers validate honestly: 70/30 out-of-sample comparison isolating directional accuracy from timing lag!',
        },
      ],
    },
    impactSection: {
      chapter: '02 / EXECUTIVE MULTIPLICATION & PIONEERING',
      headline1: "I DON'T JUST BUILD.",
      headline2: 'I MULTIPLY TEAMS.',
      intro:
        'True senior engineering shows when you pair mission-critical infrastructure discipline with the ability to turn non-technical leaders into autonomous system builders.',
      stories: [
        {
          index: '01',
          tag: 'PUBLIC-SECTOR LEADERSHIP · VIRAL ADOPTION IN < 24H',
          headline: 'A non-coding manager shipped 4 internal systems + 1 cross-team tool.',
          highlight: '3+ fellow managers requesting workshops within 24 hours',
          body:
            'While serving as Senior IT Support Technician maintaining mission-critical Citrix/server VMs, I used idle ticket windows to mentor a municipal manager in AI-driven system building — then built him a custom Gemini TTS (voice & tone control) + code-driven video studio (HyperFrames, Remotion, OpenScreen, FFmpeg) to pitch those systems to directors. Within 24 hours, 3 additional managers asked to join and invited me to teach an official leadership class.',
        },
        {
          index: '02',
          tag: 'SINCE 2022 · BEFORE THE WRAPPER WAVE',
          headline: 'Local open-weight LLMs, LlamaIndex, RAG & custom connectors from scratch.',
          highlight: '4+ years engineering tool-calling & deterministic memory',
          body:
            'While others treated ChatGPT as a novelty toy, I ran local LLMs wired into LlamaIndex, authoring custom tools, proprietary data connectors, and RAG pipelines so agents could execute real workflows reliably.',
        },
        {
          index: '03',
          tag: 'EDUCATION & ENTREPRENEURSHIP',
          headline: 'Beginner schoolteachers automating lesson prep and launching businesses.',
          highlight: 'Translating deep AI architecture into immediate human leverage',
          body:
            'Hands-on training for public-school educators new to technology: automating lesson design, classroom workflows, and practical AI toolkits for teachers launching their own small businesses.',
        },
      ],
    },
    marquee2: [
      'AVAILABLE FOR AI ARCHITECTURE',
      'AGENTIC ENGINEERING & MCP',
      'FULL-STACK AUTOMATION GO / PYTHON / NEXT.JS',
      'SENIOR INFRASTRUCTURE & VMS',
      'GLOBAL REMOTE OR CURITIBA',
    ],
    stackSection: {
      chapter: '03 / TECHNICAL MASTERY & TRAJECTORY',
      headline: 'BUSINESS ACUMEN. INFRA RIGOR.',
      sub: 'Select each pillar to inspect the production stack I operate.',
      items: [
        {
          index: '01',
          title: 'Agentic Engineering, RAG & MCP Protocol',
          subtitle: 'Multi-model orchestration, lean context budgets, and hardened connectors',
          summary:
            'Custom MCP server authoring and security auditing, canonical progressive-disclosure skills, LlamaIndex, hybrid SQLite FTS5/vector RAG, conversational state machines, and autonomous headless routines.',
          pills: ['MCP Servers', 'Hybrid FTS5 RAG', 'LlamaIndex', 'Claude Code / Codex / Gemini', 'Tool Calling', 'Canonical Skills', 'n8n'],
        },
        {
          index: '02',
          title: 'High-Efficiency Backends & Modern Web',
          subtitle: 'From 16 MiB static Go binaries to continuous Next.js experiences',
          summary:
            'Pure Go hexagonal services (zero CGO, SSE, HMAC webhooks), Python APIs and automation engines, full-stack TypeScript/Next.js, React, Angular, and PHP/Laravel applications.',
          pills: ['Go (Hexagonal)', 'Python', 'TypeScript', 'Next.js (App Router)', 'React', 'Angular', 'PHP / Laravel', 'SQLite WAL', 'Supabase / Postgres'],
        },
        {
          index: '03',
          title: 'Neural Voice, Programmatic Video & Motion',
          subtitle: 'End-to-end multimodal pipelines driven entirely by code',
          summary:
            'Local GPU/CPU voice cloning & ASR (Qwen3-TTS, Faster Whisper), Gemini/Edge neural TTS, HTML/React video rendering (HyperFrames, Remotion, OpenScreen, FFmpeg), and 60/120 FPS web choreography (GSAP ScrollTrigger, Lenis, Motion).',
          pills: ['Qwen3-TTS', 'Gemini TTS', 'Faster Whisper', 'HyperFrames', 'Remotion', 'FFmpeg', 'GSAP ScrollTrigger', 'Lenis', 'Motion'],
        },
        {
          index: '04',
          title: 'Senior Infrastructure, Critical VMs & Security',
          subtitle: 'Enterprise virtualization uptime, Linux hardening, and encrypted vaults',
          summary:
            'Senior support for mission-critical Citrix & server VMs, Linux VPS production ops behind Caddy 2 (HTTPS, HSTS, CSP), AES-256-GCM / DPAPI secret vaults, and RBAC governance.',
          pills: ['Citrix & Server VMs (Senior)', 'Linux VPS', 'Caddy 2 HTTPS/CSP', 'AES-256-GCM Vault', 'SSH Hardening', 'Systemd Daemons'],
        },
      ],
      timelineTitle: 'VERIFIED CAREER TIMELINE',
      timeline: [
        {
          period: '2026 — PRESENT',
          role: 'Senior IT Support Technician (VMs & Citrix) + AI Enablement Lead',
          org: 'Quality · Municipal Enterprise Environment / Arlequim',
          detail: 'Promoted to Senior in Aug 2026 supporting critical server VMs; became organic internal reference equipping managers to ship AI-built systems and multimodal executive demos.',
        },
        {
          period: '2022 — PRESENT',
          role: 'Independent Agentic Systems Architect & Platform Builder',
          org: 'WernerOS · Elux CRM · all-in-one · Voice Studio',
          detail: 'Progressed from local LLMs + LlamaIndex tool-calling & predictive ML (2022–2023) to 24/7 production multi-tenant Go, Python, and Next.js platforms.',
        },
        {
          period: '2022',
          role: 'Full Stack Software Developer',
          org: 'UEX Tecnologia',
          detail: 'Built enterprise frontend features in Angular and backend workflows in PHP/Laravel with strict data validation.',
        },
        {
          period: '2013 — 2021',
          role: 'Operations Manager & Custom Software Creator',
          org: 'Safe Park · B.B.A. in Business Administration (FAE, 2013)',
          detail: 'Led full financial/team operations and authored custom billing and facility-tracking software from scratch.',
        },
      ],
    },
    contactSection: {
      chapter: '04 / NEXT STEP',
      headline1: 'READY TO HIRE A BUILDER',
      headline2: 'WHO MULTIPLIES OUTPUT?',
      lead:
        'Open to Senior / Specialist roles in AI Automation Engineering, Agentic Architecture, Full-Stack Development, or Infrastructure — Global Remote (B2B Contractor) or Curitiba, Brazil.',
      availability: 'ACTIVE B2B ENTITY (CNPJ) · UTC-3 · AVAILABLE WITHIN 30 DAYS (NEGOTIABLE)',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Email copied!',
      whatsappLabel: 'Message on WhatsApp',
    },
    robot: {
      name: 'w-01',
      role: "WERNER'S AGENTIC COMPANION",
      states: {
        idle: 'w-01 • online',
        exploring: 'w-01 • patrolling',
        scanning: 'w-01 • reading cards ↔',
        mentor: 'w-01 • mentor mode',
        dragging: 'w-01 • free flight!',
      },
      panelTitle: 'W-01 // AGENT CONSOLE',
      panelSubtitle: 'LOCAL RULES · ZERO EXTERNAL SERVER',
      thoughtLabel: 'LIVE AGENT TELEMETRY',
      meters: { focus: 'Clean Context', synergy: 'AI Authority', fps: '120Hz Energy' },
      actions: {
        pitch: '⚡ 15s Recruiter Pitch',
        stack: '🔍 Under the Hood',
        boost: '🛠️ Feed Tokens',
        hire: '📡 Hire Werner',
      },
      thoughts: {
        welcome: "Hi! I'm W-01. Drag me anywhere on screen or scroll down to watch the system cards unfold horizontally!",
        dragged: '1:1 pointer physics with zero React re-renders! Park me wherever feels best.',
        pitch: '15s Pitch: Werner combines Senior VM Infra + Agents/RAG/MCP since 2022 + 16 MiB Go binaries + executive mentorship!',
        stack: 'This site runs 100% static on GitHub Pages: Next.js Export + Lenis on GSAP Ticker + ScrollTrigger Pin + 1:1 MotionValues.',
        boost: 'Clean tokens received! Root context under 6,000 chars and zero hallucinations!',
        impact: 'A Senior IT Engineer who mentors a manager to ship 4 systems and pulls in 3 more leaders within 24h!',
        contact: 'Ready to talk? Click the giant email to copy in 1 tap or ping Werner directly on WhatsApp!',
      },
      memoriesTitle: 'Session log',
      dragHint: 'Drag me or click to open console',
    },
  },
};
