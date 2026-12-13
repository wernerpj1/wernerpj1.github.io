export type Lang = 'pt' | 'en';

export interface SystemDossier {
  id: string;
  no: string;
  tabColor: string;
  tabTextColor: string;
  inverse: boolean;
  title: string;
  category: string;
  metricBadge: string;
  summary: string;
  diveLabel: string;
  diveExtra: string;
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
  robotRead: string;
}

export interface WheelDomainItem {
  id: string;
  wheelTitle: string;
  yellowLabel: string;
  tiltDeg: number;
  previewMetric: string;
  previewSub: string;
  summary: string;
  pills: string[];
  robotRead: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  detail: string;
  robotRead: string;
}

export interface PortfolioCopy {
  metaTitle: string;
  preloader: {
    realityLabel: string;
    cmdPrompt: string;
    logs: string[];
    readyLine: string;
    enterBtn: string;
    hint: string;
  };
  hud: {
    main: string;
    dossiers: string;
    portal: string;
    wheel: string;
    contact: string;
    railCover: string;
    railDossiers: string;
    railPortal: string;
    railWheel: string;
    railContact: string;
    copyright: string;
    signalLabel: string;
  };
  hero: {
    akaTop: string;
    akaSub: string;
    scrambleNotes: string[];
    line1: string;
    line2: string;
    line3: string;
    bio: string;
    holdHint: string;
    holdingHint: string;
    scrollCue: string;
  };
  dossiersSection: {
    codeRibbon1: string;
    codeRibbon2: string;
    strokedWord: string;
    solidWord: string;
    kicker: string;
    closeModalLabel: string;
    archHeading: string;
    telemetryHeading: string;
    terminalHeading: string;
    cards: SystemDossier[];
  };
  portalSection: {
    kicker: string;
    splitLeft: string;
    strikeWord: string;
    splitRight: string;
    handwrittenNote: string;
    lead: string;
    authorRole: string;
    stories: EnablementStory[];
  };
  wheelSection: {
    kicker: string;
    hint: string;
    items: WheelDomainItem[];
    timelineHeading: string;
    timeline: TimelineEntry[];
  };
  contactSection: {
    kicker: string;
    line1: string;
    line2: string;
    lead: string;
    availability: string;
    copyHint: string;
    copiedHint: string;
    whatsappBtn: string;
    linkedinBtn: string;
    githubBtn: string;
  };
  robot: {
    name: string;
    role: string;
    states: {
      idle: string;
      walking: string;
      reading: string;
      inspecting: string;
      dragging: string;
      resting: string;
    };
    panelTitle: string;
    panelSubtitle: string;
    meters: { energy: string; context: string; curiosity: string };
    actions: {
      pitch: string;
      stack: string;
      boost: string;
      hire: string;
    };
    thoughts: {
      welcome: string;
      walking1: string;
      walking2: string;
      dragged: string;
      pitch: string;
      stack: string;
      boost: string;
      dossiers: string;
      portal: string;
      wheel: string;
      contact: string;
    };
    dragHint: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioCopy> = {
  pt: {
    metaTitle: 'Werner Jacob — Arquiteto de Sistemas Agênticos & Engenheiro Sênior de IA',
    preloader: {
      realityLabel: 'TIME ON REALITY // CURITIBA',
      cmdPrompt: 'werner@brain:~$ ./boot --agentic-architecture',
      logs: [
        '[ OK ] AGENTES LOCAIS + LLAMAINDEX DESDE 2022',
        '[ OK ] 117 SKILLS MODULARES · 14 SERVIDORES MCP',
        '[ OK ] BINÁRIOS GO PURO (~16.3 MiB RAM 24/7)',
        '[ OK ] MULTIPLICAÇÃO EXECUTIVA & VMS CRÍTICAS',
      ],
      readyLine: '[ OK ] SISTEMA PRONTO — PRESSIONE ENTER',
      enterBtn: 'ENTRAR',
      hint: 'EXPERIÊNCIA INTERATIVA · SCROLL + ÁUDIO VISUAL',
    },
    hud: {
      main: 'MAIN',
      dossiers: 'DOSSIÊS (05)',
      portal: 'MULTIPLICAÇÃO',
      wheel: 'ARSENAL',
      contact: 'CONTATO',
      railCover: '00 // CAMPO',
      railDossiers: '01 // DOSSIÊS',
      railPortal: '02 // PORTAL',
      railWheel: '03 // RODA ÓPTICA',
      railContact: '04 // SINAL',
      copyright: '© 2026 WERNER JACOB — CURITIBA / GLOBAL',
      signalLabel: 'AGENT.PULSE',
    },
    hero: {
      akaTop: 'werner jacob',
      akaSub: 'arquiteto agêntico · eng. sênior de ia & infra',
      scrambleNotes: [
        'IA É MATÉRIA-PRIMA DE ENGENHARIA, NÃO ATALHO DE CHAT',
        'ORÇAMENTO ESTRITO DE CONTEXTO · ZERO SEGREDOS EM TEXTO',
        'DESDE 2022: LLMS LOCAIS -> LLAMAINDEX -> MCP -> GO 24/7',
      ],
      line1: 'SISTEMAS AGÊNTICOS',
      line2: 'QUE RODAM EM CÓDIGO,',
      line3: 'DADOS E PESSOAS.',
      bio: 'Construindo agentes autônomos com tool-calling, RAG híbrido, conectores MCP próprios, clonagem neural de voz e plataformas em Go, Python e Next.js desde 2022 — somando rigor de VMs críticas à multiplicação real de equipes.',
      holdHint: 'SEGURE O CLIQUE PARA EXPANDIR O CAMPO, SOLTE',
      holdingHint: 'CAMPO QUÂNTICO EXPANDIDO // SOLTE PARA CONDENSAR',
      scrollCue: 'ROLE PARA EMPILHAR OS DOSSIÊS',
    },
    dossiersSection: {
      codeRibbon1:
        'const brain = await werner.sync({ skills: 117, mcpServers: 14, rootBudgetChars: 6000, secretsInPlaintext: 0 });',
      codeRibbon2:
        'go build -ldflags="-s -w" ./cmd/elux // single static binary · zero CGO · 16.3 MiB live VPS RAM · AES-256-GCM ->',
      strokedWord: 'SISTEMAS',
      solidWord: 'EM PRODUÇÃO',
      kicker: '01 // ARQUIVOS EMPILHADOS EM OPERAÇÃO REAL',
      closeModalLabel: '[ESC] FECHAR',
      archHeading: 'ARQUITETURA & STACK',
      telemetryHeading: 'TELEMETRIA VERIFICADA',
      terminalHeading: 'EXECUÇÃO EM PRODUÇÃO',
      cards: [
        {
          id: 'werneros',
          no: '01',
          tabColor: '#d4b46a',
          tabTextColor: '#070707',
          inverse: false,
          title: 'WERNER.OS & BRAIN',
          category: 'SISTEMA OPERACIONAL COGNITIVO MULTI-AGENTE',
          metricBadge: '117 SKILLS · 14 MCPs',
          summary:
            'Engine próprio (CLI + sincronizador determinístico) que governa memória, tarefas, cofre DPAPI/AES-256-GCM, 14+ servidores MCP auditados com privilégio mínimo e rotinas autônomas headless entre Claude Code, Codex e Gemini sem estourar 6.000 chars na raiz.',
          diveLabel: '01 Mergulhar',
          diveExtra: '. Literalmente',
          architecture: ['CLI Engine', '14+ MCP Servers', 'Progressive Disclosure', 'Headless Routines', 'DPAPI Vault'],
          telemetry: [
            { label: 'SKILLS CATALOGADAS', value: '117 modulares' },
            { label: 'CONECTORES MCP', value: '14 auditados' },
            { label: 'SEGREDOS EM TEXTO', value: '0 (100% Cofre)' },
          ],
          terminalLines: [
            '$ werner brain sync',
            '✓ 117 skills indexadas (boot enxuto + biblioteca por projeto)',
            '✓ 14 conectores MCP auditados (readonly / escopo mínimo)',
            '✓ Rotinas headless sincronizadas: Claude · Codex · Gemini',
          ],
          robotComment: 'Dossiê 01! Eu nasci inspirado no WernerOS: contexto limpo, cofre criptografado e 117 skills!',
        },
        {
          id: 'elux',
          no: '02',
          tabColor: '#d5d1c7',
          tabTextColor: '#070707',
          inverse: true,
          title: 'ELUX WHATSAPP CRM',
          category: 'PLATAFORMA MULTI-TENANT EM GO PURO (ZERO CGO)',
          metricBadge: 'GO PURO · META CLOUD API',
          summary:
            'CRM conversacional multi-empresa em binário único Go (arquitetura hexagonal, 69+ testes), operando WhatsApp Cloud API Oficial da Meta e QR simultâneos, Inbox SSE em tempo real, RAG híbrido SQLite WAL/FTS5, failover Claude ↔ Gemini e disparo de vídeo por etapa.',
          diveLabel: '02 Mergulhar',
          diveExtra: '. Literalmente',
          architecture: ['Go Hexagonal', 'SQLite WAL/FTS5', 'Meta Cloud API', 'AES-256-GCM', 'Multi-LLM Failover'],
          telemetry: [
            { label: 'RUNTIME', value: 'Binário Único Go' },
            { label: 'DRIVERS WHATSAPP', value: 'Meta Cloud + QR' },
            { label: 'CRIPTOGRAFIA', value: 'AES-256-GCM por AAD' },
          ],
          terminalLines: [
            'elux serve --env=production',
            '✓ Canal Oficial Meta Cloud API + HMAC-SHA256 verificados',
            '✓ RAG FTS5 + StageMedia Video Engine ativos',
            '✓ Failover automático: cli-claude -> gemini-reserve (0 downtime)',
          ],
          robotComment: 'Dossiê 02: Elux em Go puro sem CGO, API Oficial da Meta e vídeo automático por coluna do Kanban!',
        },
        {
          id: 'allinone',
          no: '03',
          tabColor: '#78b6cc',
          tabTextColor: '#070707',
          inverse: false,
          title: 'ALL-IN-ONE 16.3 MiB',
          category: 'NEWSROOM AUTÔNOMA 24/7 & RENDER DE MÍDIA',
          metricBadge: '16.3 MiB RAM NA VPS',
          summary:
            'Plataforma editorial autônoma (~18 MB estático) rodando 24/7 em VPS Linux com apenas ~16,3 MiB de RAM combinada atrás de Caddy 2 (HTTPS/HSTS/CSP): monitora fontes, redige, submete a agente revisor independente, renderiza Reels em HyperFrames e publica.',
          diveLabel: '03 Mergulhar',
          diveExtra: '. Literalmente',
          architecture: ['Go + SQLite', 'Caddy 2 Hardened', 'HyperFrames MP4', 'Google OAuth 2.0', 'Signed HMAC Media'],
          telemetry: [
            { label: 'MEMÓRIA EM VPS', value: '~16,3 MiB RAM total' },
            { label: 'BINÁRIO ESTÁTICO', value: '~18 MB' },
            { label: 'BLINDAGEM WEB', value: 'OAuth + CSRF + CSP' },
          ],
          terminalLines: [
            'systemctl status allinone allinone-worker',
            '● active (running) — memory: 16.3 MiB combined',
            '✓ Radar RSS/Social -> Redator -> Portão Revisor Independente',
            '✓ Render HyperFrames 9:16 + Publicação Omnichannel OK',
          ],
          robotComment: '16,3 MiB de RAM pra servidor web + worker autônomo 24/7! Isso é engenharia enxuta na veia.',
        },
        {
          id: 'voicestudio',
          no: '04',
          tabColor: '#c99b52',
          tabTextColor: '#070707',
          inverse: true,
          title: 'VOICE & VIDEO STUDIO',
          category: 'CLONAGEM NEURAL LOCAL & VÍDEOS EM CÓDIGO',
          metricBadge: 'QWEN3-TTS + GEMINI + REMOTION',
          summary:
            'Suíte Python local unindo clonagem neural de voz (Qwen3-TTS GPU/CPU sem NaN/OOM) e Faster Whisper a um estúdio web com Gemini TTS (seleção de voz e tom executivo) integrado a HyperFrames, Remotion, OpenScreen e FFmpeg para vídeos de diretoria.',
          diveLabel: '04 Mergulhar',
          diveExtra: '. Literalmente',
          architecture: ['Python + Qwen3-TTS', 'Faster Whisper', 'Gemini TTS Tone', 'HyperFrames & Remotion', 'FFmpeg Pipeline'],
          telemetry: [
            { label: 'IDIOMAS VOZ/ASR', value: 'PT-BR · EN-US · ES' },
            { label: 'CUSTO MARGINAL', value: 'R$ 0 (Local / Free)' },
            { label: 'PIPELINE VÍDEO', value: 'HTML/React -> MP4' },
          ],
          terminalLines: [
            'POST http://127.0.0.1:5050/synthesize { voice: "custom", lang: "EN" }',
            '✓ CUDA/CPU FP32 fallback validado com zero crash',
            '✓ Gemini TTS (voz + tom executivo) -> HyperFrames + FFmpeg MP4',
            '✓ Vídeo explicativo pronto para diretoria em minutos',
          ],
          robotComment: 'Esse estúdio de Gemini TTS + vídeo em código gerou fila de 3 gerentes em menos de 24h!',
        },
        {
          id: 'quantml',
          no: '05',
          tabColor: '#6bb89c',
          tabTextColor: '#070707',
          inverse: false,
          title: 'PREDICTIVE ML 70/30',
          category: 'RANDOM FOREST VS. REDES NEURAIS & ARBITRAGEM',
          metricBadge: '70% TREINO / 30% VALIDAÇÃO',
          summary:
            'Modelagem preditiva comparando Redes Neurais e ensembles de árvore em séries históricas da Bolsa — onde o Random Forest atingiu a maior fidelidade direcional nos 30% de teste (isolando com rigor acerto de movimento vs. janela horária) — mais monitor Mercado Bitcoin × Binance.',
          diveLabel: '05 Mergulhar',
          diveExtra: '. Literalmente',
          architecture: ['Python ML', 'Random Forest', 'Neural Networks', '70/30 Out-of-Sample', 'Crypto Spread Live'],
          telemetry: [
            { label: 'MELHOR ENSEMBLE', value: 'Random Forest' },
            { label: 'PARTIÇÃO ESTRITA', value: '70% Train / 30% Test' },
            { label: 'ARBITRAGEM LIVE', value: 'MB × Binance API' },
          ],
          terminalLines: [
            'python train_market_direction.py --split 0.70 --compare nn,rf',
            '✓ Out-of-sample split: 70% treino / 30% conferência cega',
            '✓ Random Forest superou Rede Neural na direção do movimento',
            '✓ Diagnóstico honesto: alta precisão direcional, lag temporal isolado',
          ],
          robotComment: 'Cientista honesto não maquia backtest: 70/30 cego separando direção do movimento vs horário!',
        },
      ],
    },
    portalSection: {
      kicker: '02 // PORTAL DE MULTIPLICAÇÃO EXECUTIVA',
      splitLeft: 'UM',
      strikeWord: 'TÉCNICO',
      splitRight: 'MULTIPLICADOR DE IA.',
      handwrittenNote: 'ok, arquiteto que faz gestores criarem sistemas!',
      lead: 'Senioridade real é manter VMs críticas de pé e, nas janelas livres, transformar líderes não-técnicos em criadores autônomos de software.',
      authorRole: '→ Werner Jacob · Arquiteto Agêntico & Técnico Sênior de Infra',
      stories: [
        {
          index: '01',
          tag: 'GESTÃO PÚBLICA MUNICIPAL · EFEITO VIRAL EM < 24H',
          headline: 'Um gestor sem programar criou 4 sistemas internos + 1 projeto extra.',
          highlight: '+3 gerências requisitando capacitação no mesmo dia',
          body: 'Atuando como Técnico Sênior na sustentação de VMs críticas (Citrix), mentorei um gerente no uso de IA para gerar sistemas reais — e criei para ele um estúdio com Gemini TTS (voz e tom) + vídeo programático (HyperFrames, Remotion, OpenScreen, FFmpeg) para apresentar tudo às diretorias. Em menos de 24h, mais 3 gerentes pediram aula oficial.',
          robotRead: 'Lendo /01: um gerente sem saber programar entregou 4 sistemas e atraiu +3 gerências em menos de 24h!',
        },
        {
          index: '02',
          tag: 'DESDE 2022 · ANTES DA ONDA DOS WRAPPERS',
          headline: 'LLMs locais, LlamaIndex, tools próprias e RAG escritos na unha.',
          highlight: '4+ anos construindo memória agêntica determinística',
          body: 'Enquanto o mercado brincava no chat web, eu já rodava modelos locais integrados ao LlamaIndex, programando conectores de dados próprios, tool-calling e RAG para agentes agirem sobre sistemas reais.',
          robotRead: 'Lendo /02: desde 2022 rodando LLMs locais + LlamaIndex e criando conectores e tools na unha!',
        },
        {
          index: '03',
          tag: 'EDUCAÇÃO & NOVOS NEGÓCIOS',
          headline: 'Professoras iniciantes automatizando aulas e empreendendo com IA.',
          highlight: 'Tradução de engenharia complexa para alavancagem humana',
          body: 'Capacitação prática para educadoras sem bagagem técnica: criação assistida de aulas e materiais didáticos, além de roteiro de ferramentas de IA para as que desejavam abrir o próprio negócio.',
          robotRead: 'Lendo /03: professoras iniciantes usando IA pra montar aulas e tirar o próprio negócio do papel!',
        },
      ],
    },
    wheelSection: {
      kicker: '03 // RODA ÓPTICA DE DOMÍNIO (PASSE O MOUSE OU ROLE)',
      hint: 'FOCO ÓPTICO ATIVO · SELECIONE PARA INSPECIONAR A STACK',
      items: [
        {
          id: 'agents',
          wheelTitle: 'AGENTIC_ORCHESTRATION',
          yellowLabel: 'MULTI-AGENT ARCHITECTURE · DESDE 2022',
          tiltDeg: -4.5,
          previewMetric: '117 SKILLS',
          previewSub: 'Orquestração Claude Code · Codex · Gemini com divulgação progressiva',
          summary: 'Desenho de máquinas de estado agênticas, memória em camadas com teto estrito de tokens e execução autônoma supervisionada.',
          pills: ['LlamaIndex', 'Tool Calling', 'Canonical Skills', 'Headless Agents'],
          robotRead: 'Lendo na roda: AGENTIC_ORCHESTRATION — 117 skills orquestradas sem inflar a janela de contexto!',
        },
        {
          id: 'mcp',
          wheelTitle: 'MCP_PROTOCOL_&_VAULTS',
          yellowLabel: 'SEGURANÇA & ESCOPO MÍNIMO',
          tiltDeg: 4.2,
          previewMetric: '14+ MCPs',
          previewSub: 'Zero segredos em texto · Cofres AES-256-GCM & Windows DPAPI',
          summary: 'Construção e auditoria de conectores Model Context Protocol com bloqueio de escrita indevida e isolamento de credenciais.',
          pills: ['MCP Servers', 'AES-256-GCM', 'DPAPI Vault', 'HMAC-SHA256'],
          robotRead: 'Lendo na roda: MCP_PROTOCOL_&_VAULTS — 14+ servidores MCP auditados e cofre AES-256-GCM!',
        },
        {
          id: 'golang',
          wheelTitle: 'PURE_GO_HEXAGONAL',
          yellowLabel: 'BACKEND ULTRA-ENXUTO 24/7',
          tiltDeg: -3.8,
          previewMetric: '16.3 MiB RAM',
          previewSub: 'Binários únicos sem CGO · SSE · Webhooks Oficiais Meta',
          summary: 'Sistemas multi-tenant de baixíssima latência e consumo mínimo de memória operando continuamente em VPS Linux.',
          pills: ['Go (Zero CGO)', 'Hexagonal Arch', 'SSE Realtime', '69+ Unit Tests'],
          robotRead: 'Lendo na roda: PURE_GO_HEXAGONAL — binário único em Go puro gastando só 16,3 MiB de RAM 24/7!',
        },
        {
          id: 'rag',
          wheelTitle: 'HYBRID_FTS5_RAG',
          yellowLabel: 'RECUPERAÇÃO DETERMINÍSTICA',
          tiltDeg: 4.8,
          previewMetric: 'SQLITE WAL',
          previewSub: 'Busca léxica FTS5 + semântica com citação verificável',
          summary: 'Pipelines de ingestão e busca híbrida de baixíssimo custo operacional para atendimento comercial e segundo cérebro.',
          pills: ['SQLite FTS5', 'Vector RAG', 'Supabase / Postgres', 'Zero Hallucination'],
          robotRead: 'Lendo na roda: HYBRID_FTS5_RAG — busca híbrida SQLite WAL/FTS5 rápida e sem alucinação!',
        },
        {
          id: 'voice',
          wheelTitle: 'NEURAL_VOICE_CLONING',
          yellowLabel: 'ÁUDIO MULTIMODAL LOCAL & CLOUD',
          tiltDeg: -4.4,
          previewMetric: 'QWEN3 + GEMINI',
          previewSub: 'Síntese neural PT/EN/ES + Transcrição Faster Whisper GPU/CPU',
          summary: 'Clonagem local sem custo por minuto com fallback resiliente de VRAM e controle fino de voz/tom executivo via Gemini TTS.',
          pills: ['Qwen3-TTS', 'Gemini TTS', 'Faster Whisper', 'FP32 Fallback'],
          robotRead: 'Lendo na roda: NEURAL_VOICE_CLONING — clonagem local Qwen3-TTS a custo R$ 0 + Gemini TTS!',
        },
        {
          id: 'video',
          wheelTitle: 'CODE_DRIVEN_VIDEO',
          yellowLabel: 'ESTÚDIO PROGRAMÁTICO MP4',
          tiltDeg: 3.9,
          previewMetric: 'HTML -> MP4',
          previewSub: 'HyperFrames · Remotion · OpenScreen · FFmpeg',
          summary: 'Geração automatizada de vídeos explicativos para diretorias, Reels e apresentações técnicas renderizadas direto do código.',
          pills: ['HyperFrames', 'Remotion', 'OpenScreen', 'FFmpeg'],
          robotRead: 'Lendo na roda: CODE_DRIVEN_VIDEO — vídeos MP4 gerados direto de HTML/React com HyperFrames e Remotion!',
        },
        {
          id: 'ml',
          wheelTitle: 'PREDICTIVE_ML_70/30',
          yellowLabel: 'MODELAGEM QUANTITATIVA & SPREAD',
          tiltDeg: -4.1,
          previewMetric: 'RANDOM FOREST',
          previewSub: 'Validação 70/30 em séries da Bolsa + Arbitragem Cripto Live',
          summary: 'Comparação rigorosa entre Redes Neurais e Random Forest na direção de tendência de ativos e bots de spread entre corretoras.',
          pills: ['Python ML', 'Random Forest', 'Neural Nets', 'Exchange APIs'],
          robotRead: 'Lendo na roda: PREDICTIVE_ML_70/30 — Random Forest vs Rede Neural validado em 70/30 na Bolsa!',
        },
        {
          id: 'infra',
          wheelTitle: 'CRITICAL_VMS_&_INFRA',
          yellowLabel: 'SUSTENTAÇÃO SÊNIOR & HARDENING',
          tiltDeg: 4.5,
          previewMetric: 'CITRIX + VPS',
          previewSub: 'Ambientes virtualizados críticos · Caddy 2 · HSTS/CSP',
          summary: 'Responsabilidade sênior pela disponibilidade de máquinas virtuais corporativas aliada a deploy seguro em Linux.',
          pills: ['Citrix VMs', 'Linux Systemd', 'Caddy 2 HTTPS', 'Next.js / React'],
          robotRead: 'Lendo na roda: CRITICAL_VMS_&_INFRA — Técnico Sênior mantendo VMs críticas Citrix e VPS blindada!',
        },
      ],
      timelineHeading: 'TRAJETÓRIA VERIFICADA // LOG DE CARREIRA',
      timeline: [
        {
          period: '2026 — ATUAL',
          role: 'Técnico de Suporte Sênior (Infra & VMs) + Multiplicador de IA',
          org: 'Quality · Ambiente Corporativo Municipal / Arlequim',
          detail: 'Promovido a Sênior em ago/2026 na sustentação de VMs críticas; referência orgânica capacitando gestores a criar sistemas e vídeos com IA.',
          robotRead: 'Lendo carreira (2026): promovido a Sênior nas VMs críticas e virando referência de IA entre gerentes!',
        },
        {
          period: '2022 — ATUAL',
          role: 'Arquiteto Independente de Sistemas Agênticos & Plataformas',
          org: 'WernerOS · Elux CRM · all-in-one · Voice Studio',
          detail: 'De LLMs locais + LlamaIndex e ML preditivo em 2022 a plataformas multi-tenant em Go, Python e Next.js rodando 24/7.',
          robotRead: 'Lendo carreira (2022–Atual): 4+ anos evoluindo de LlamaIndex local até plataformas 24/7 em Go e Python!',
        },
        {
          period: '2022',
          role: 'Desenvolvedor de Software Full Stack',
          org: 'UEX Tecnologia',
          detail: 'Desenvolvimento corporativo em Angular e PHP/Laravel com validação transacional estrita.',
          robotRead: 'Lendo carreira (2022): bagagem full-stack corporativa com Angular e PHP/Laravel na UEX!',
        },
        {
          period: '2013 — 2021',
          role: 'Gestor Operacional & Criador de Software Próprio',
          org: 'Safe Park · Bacharel em Administração (FAE, 2013)',
          detail: 'Gestão completa de operação/finanças e criação do software próprio de pátio e faturamento.',
          robotRead: 'Lendo carreira (2013–2021): visão real de dono/gestor que programou o próprio sistema de faturamento!',
        },
      ],
    },
    contactSection: {
      kicker: '04 // TRANSMISSÃO DIRETA',
      line1: 'VAMOS CONSTRUIR',
      line2: 'O PRÓXIMO SISTEMA?',
      lead: 'Disponível para posições Sênior / Especialista em Engenharia de IA, Arquitetura Agêntica, Automação Full-Stack ou Infraestrutura — Curitiba (híbrido/presencial) ou Remoto Global (CLT / PJ).',
      availability: 'CNPJ ATIVO · CURITIBA (UTC-3) & GLOBAL REMOTE · INÍCIO ATÉ 30 DIAS (NEGOCIÁVEL)',
      copyHint: 'CLIQUE PARA COPIAR',
      copiedHint: 'COPIADO PARA O CLIPBOARD',
      whatsappBtn: 'WHATSAPP DIRETO',
      linkedinBtn: 'LINKEDIN',
      githubBtn: 'GITHUB',
    },
    robot: {
      name: 'w-01',
      role: 'AGENTE AUTÔNOMO DE WERNER',
      states: {
        idle: 'w-01 • por aqui',
        walking: 'w-01 • explorando',
        reading: 'w-01 • lendo tela',
        inspecting: 'w-01 • lendo dossiês',
        dragging: 'w-01 • voando!',
        resting: 'w-01 • observando',
      },
      panelTitle: 'W-01 // AGENT_CONSOLE',
      panelSubtitle: 'AUTONOMOUS VIEWPORT WALKER · ZERO SERVER',
      meters: { energy: 'Energia', context: 'Contexto Limpo', curiosity: 'Curiosidade' },
      actions: {
        pitch: '⚡ PITCH_15S',
        stack: '🔍 ARQUITETURA',
        boost: '🛠️ DAR_TOKENS',
        hire: '📡 CONTRATAR',
      },
      thoughts: {
        welcome: 'Oi! Eu caminho livremente pelos espaços vazios da página. Pode me acompanhar, clicar ou me arrastar!',
        walking1: 'Desviando dos blocos de texto com cálculo de rota em tempo real...',
        walking2: 'Zero cara de WordPress aqui: partículas, pastas mag28 e roda óptica underground!',
        dragged: 'Pouso suave! Vou ficar por aqui 10 segundos antes de voltar a explorar.',
        pitch: 'Pitch 15s: Werner une VMs críticas (Sênior) + Agentes/RAG/MCP desde 2022 + Go de 16 MiB + mentoria que multiplica gerentes!',
        stack: 'Fusão sob o capô: campo de partículas Canvas + pastas sticky mag28 com blur dinâmico + portal zoom + roda óptica 3D.',
        boost: '+6.000 tokens limpos! Energia em 100% pra continuar caminhando pelo site!',
        dossiers: 'Olha essas pastas empilhando: clica em "→ Mergulhar. Literalmente" pra abrir o terminal real de cada sistema!',
        portal: 'Esse portal que abre no scroll conta como 1 gerente criou 4 sistemas e atraiu mais 3 gerências em menos de 24h!',
        wheel: 'Passa o mouse na roda óptica: o foco central fica nítido com o selo amarelo #ffd900 e preview inclinado!',
        contact: 'Curtiu? Um clique no e-mail gigante já copia, ou chama direto no WhatsApp!',
      },
      dragHint: 'Eu caminho pelo site! Arraste-me ou clique para abrir o console',
    },
  },
  en: {
    metaTitle: 'Werner Jacob — Agentic Systems Architect & Senior AI Engineer',
    preloader: {
      realityLabel: 'TIME ON REALITY // UTC-03:00',
      cmdPrompt: 'werner@brain:~$ ./boot --agentic-architecture',
      logs: [
        '[ OK ] LOCAL LLMS + LLAMAINDEX AGENTS SINCE 2022',
        '[ OK ] 117 MODULAR SKILLS · 14 AUDITED MCP SERVERS',
        '[ OK ] PURE GO STATIC BINARIES (~16.3 MiB LIVE RAM)',
        '[ OK ] EXECUTIVE AI ENABLEMENT & CRITICAL VMS',
      ],
      readyLine: '[ OK ] SYSTEM READY — PRESS ENTER',
      enterBtn: 'ENTER',
      hint: 'INTERACTIVE EXPERIENCE · SCROLL + GENERATIVE FIELD',
    },
    hud: {
      main: 'MAIN',
      dossiers: 'DOSSIERS (05)',
      portal: 'ENABLEMENT',
      wheel: 'ARSENAL',
      contact: 'GET IN TOUCH',
      railCover: '00 // FIELD',
      railDossiers: '01 // DOSSIERS',
      railPortal: '02 // PORTAL',
      railWheel: '03 // OPTICAL WHEEL',
      railContact: '04 // SIGNAL',
      copyright: '© 2026 WERNER JACOB — BRAZIL / GLOBAL REMOTE',
      signalLabel: 'AGENT.PULSE',
    },
    hero: {
      akaTop: 'werner jacob',
      akaSub: 'agentic architect · senior ai & infra engineer',
      scrambleNotes: [
        'AI IS AN ENGINEERING MATERIAL, NOT A CHAT SHORTCUT',
        'STRICT 6,000-CHAR ROOT CONTEXT · ZERO PLAINTEXT SECRETS',
        'SINCE 2022: LOCAL LLMS -> LLAMAINDEX -> MCP -> PURE GO 24/7',
      ],
      line1: 'AGENTIC SYSTEMS',
      line2: 'THAT RUN ON CODE,',
      line3: 'DATA AND PEOPLE.',
      bio: 'Engineering tool-calling LLM agents, hybrid RAG, custom MCP servers, local neural voice cloning, and 24/7 Go, Python, and Next.js platforms since 2022 — pairing mission-critical VM discipline with executive team multiplication.',
      holdHint: 'HOLD CLICK TO BREATHE IN THE FIELD, RELEASE',
      holdingHint: 'PARTICLE FIELD EXPANDED // RELEASE TO CONDENSE',
      scrollCue: 'SCROLL DOWN TO STACK DOSSIERS',
    },
    dossiersSection: {
      codeRibbon1:
        'const brain = await werner.sync({ skills: 117, mcpServers: 14, rootBudgetChars: 6000, secretsInPlaintext: 0 });',
      codeRibbon2:
        'go build -ldflags="-s -w" ./cmd/elux // single static binary · zero CGO · 16.3 MiB live VPS RAM · AES-256-GCM ->',
      strokedWord: 'PRODUCTION',
      solidWord: 'SYSTEMS',
      kicker: '01 // STACKED ARCHITECTURAL DOSSIERS IN LIVE OPERATION',
      closeModalLabel: '[ESC] CLOSE',
      archHeading: 'ARCHITECTURE & STACK',
      telemetryHeading: 'VERIFIED TELEMETRY',
      terminalHeading: 'PRODUCTION RUNTIME',
      cards: [
        {
          id: 'werneros',
          no: '01',
          tabColor: '#d4b46a',
          tabTextColor: '#070707',
          inverse: false,
          title: 'WERNER.OS & BRAIN',
          category: 'MULTI-AGENT COGNITIVE OPERATING SYSTEM',
          metricBadge: '117 SKILLS · 14 MCPs',
          summary:
            'Custom CLI engine and deterministic sync layer governing agent memory, DPAPI/AES-256-GCM vaults, 14+ least-privilege MCP servers, and headless routines across Claude Code, Codex, and Gemini within a strict 6,000-char root budget.',
          diveLabel: '01 Dive in',
          diveExtra: '. Literally',
          architecture: ['CLI Engine', '14+ MCP Servers', 'Progressive Disclosure', 'Headless Routines', 'Encrypted Vault'],
          telemetry: [
            { label: 'INDEXED SKILLS', value: '117 modular' },
            { label: 'MCP SERVERS', value: '14 audited' },
            { label: 'PLAINTEXT SECRETS', value: '0 (100% Vault)' },
          ],
          terminalLines: [
            '$ werner brain sync',
            '✓ 117 skills indexed (lean boot + project-scoped library)',
            '✓ 14 MCP connectors audited (read-only / least-privilege)',
            '✓ Headless routines synced: Claude · Codex · Gemini',
          ],
          robotComment: 'Dossier 01! My cognitive rules come straight from WernerOS: lean context and 117 modular skills!',
        },
        {
          id: 'elux',
          no: '02',
          tabColor: '#d5d1c7',
          tabTextColor: '#070707',
          inverse: true,
          title: 'ELUX WHATSAPP CRM',
          category: 'MULTI-TENANT PURE GO PLATFORM (ZERO CGO)',
          metricBadge: 'PURE GO · META CLOUD API',
          summary:
            'Single-binary Go conversational CRM (hexagonal architecture, 69+ automated tests) running official Meta WhatsApp Cloud API & QR drivers, real-time SSE inbox, SQLite WAL/FTS5 hybrid RAG, Claude ↔ Gemini failover, and Kanban stage video triggers.',
          diveLabel: '02 Dive in',
          diveExtra: '. Literally',
          architecture: ['Go Hexagonal', 'SQLite WAL/FTS5', 'Meta Cloud API', 'AES-256-GCM', 'Multi-LLM Failover'],
          telemetry: [
            { label: 'RUNTIME', value: 'Single Go Binary' },
            { label: 'DRIVERS', value: 'Meta Cloud + QR' },
            { label: 'ENCRYPTION', value: 'AES-256-GCM AAD' },
          ],
          terminalLines: [
            'elux serve --env=production',
            '✓ Meta Official Cloud API + HMAC-SHA256 verified',
            '✓ Hybrid FTS5 RAG + StageMedia Video Engine active',
            '✓ Automatic failover: cli-claude -> gemini-reserve (0 downtime)',
          ],
          robotComment: 'Dossier 02: Pure zero-CGO Go binary, official Meta Cloud API, and stage-triggered video delivery!',
        },
        {
          id: 'allinone',
          no: '03',
          tabColor: '#78b6cc',
          tabTextColor: '#070707',
          inverse: false,
          title: 'ALL-IN-ONE 16.3 MiB',
          category: '24/7 AUTONOMOUS NEWSROOM & MEDIA ENGINE',
          metricBadge: '16.3 MiB LIVE VPS RAM',
          summary:
            'Ultra-lean (~18 MB static) publishing engine running 24/7 on Linux VPS at ~16.3 MiB combined RAM behind Caddy 2 (HTTPS/HSTS/CSP): automates source radar, primary-source drafting, independent AI editorial review gates, and HyperFrames Reels.',
          diveLabel: '03 Dive in',
          diveExtra: '. Literally',
          architecture: ['Go + SQLite', 'Caddy 2 Hardened', 'HyperFrames MP4', 'Google OAuth 2.0', 'Signed HMAC Media'],
          telemetry: [
            { label: 'LIVE VPS RAM', value: '~16.3 MiB combined' },
            { label: 'STATIC BINARY', value: '~18 MB' },
            { label: 'WEB SECURITY', value: 'OAuth + CSRF + CSP' },
          ],
          terminalLines: [
            'systemctl status allinone allinone-worker',
            '● active (running) — memory: 16.3 MiB combined',
            '✓ Source Radar -> Writer -> Independent Reviewer Gate',
            '✓ HyperFrames 9:16 video render + Omnichannel publish OK',
          ],
          robotComment: '16.3 MiB of RAM for a 24/7 web server + autonomous worker! Zero bloated containers.',
        },
        {
          id: 'voicestudio',
          no: '04',
          tabColor: '#c99b52',
          tabTextColor: '#070707',
          inverse: true,
          title: 'VOICE & VIDEO STUDIO',
          category: 'LOCAL NEURAL VOICE CLONING & CODE-DRIVEN VIDEO',
          metricBadge: 'QWEN3-TTS + GEMINI + REMOTION',
          summary:
            'Local Python suite pairing Qwen3-TTS voice cloning (resilient GPU/CPU FP32 fallback) and Faster Whisper ASR with a custom Gemini TTS voice/tone studio wired into HyperFrames, Remotion, OpenScreen, and FFmpeg for board explainer videos.',
          diveLabel: '04 Dive in',
          diveExtra: '. Literally',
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
          robotComment: 'This Gemini TTS + programmatic video studio sparked pull from 3 more managers in under 24 hours!',
        },
        {
          id: 'quantml',
          no: '05',
          tabColor: '#6bb89c',
          tabTextColor: '#070707',
          inverse: false,
          title: 'PREDICTIVE ML 70/30',
          category: 'RANDOM FOREST VS. NEURAL NETS & ARBITRAGE',
          metricBadge: '70% TRAIN / 30% TEST',
          summary:
            'Predictive modeling comparing Neural Networks and tree ensembles on stock chart series — where Random Forest achieved superior directional fidelity on the 30% out-of-sample split (honestly isolating timing lag) — plus live exchange spread alerts.',
          diveLabel: '05 Dive in',
          diveExtra: '. Literally',
          architecture: ['Python ML', 'Random Forest', 'Neural Networks', '70/30 Out-of-Sample', 'Crypto Spread Live'],
          telemetry: [
            { label: 'TOP ENSEMBLE', value: 'Random Forest' },
            { label: 'STRICT SPLIT', value: '70% Train / 30% Test' },
            { label: 'LIVE SPREAD', value: 'MB × Binance API' },
          ],
          terminalLines: [
            'python train_market_direction.py --split 0.70 --compare nn,rf',
            '✓ Out-of-sample split: 70% train / 30% blind validation',
            '✓ Random Forest outperformed Neural Net on directional move',
            '✓ Honest audit: high directional accuracy, temporal window lag isolated',
          ],
          robotComment: 'Honest data science: blind 70/30 validation separating directional accuracy from timing lag!',
        },
      ],
    },
    portalSection: {
      kicker: '02 // EXECUTIVE MULTIPLICATION PORTAL',
      splitLeft: 'A SENIOR',
      strikeWord: 'SUPPORT',
      splitRight: 'MULTIPLIER.',
      handwrittenNote: 'okay, an architect turning managers into builders!',
      lead: 'True seniority means keeping mission-critical VMs running smoothly while turning non-technical leaders into autonomous software creators.',
      authorRole: '→ Werner Jacob · Agentic Systems Architect & Senior Infra Tech',
      stories: [
        {
          index: '01',
          tag: 'PUBLIC-SECTOR LEADERSHIP · VIRAL PULL IN < 24H',
          headline: 'A non-coding manager shipped 4 internal systems + 1 cross-team tool.',
          highlight: '3+ fellow managers requesting workshops within 24 hours',
          body: 'While serving as Senior IT Support Technician maintaining critical Citrix/server VMs, I mentored a manager during zero-ticket windows to build real systems with AI — and built him a Gemini TTS (voice & tone) + code-driven video studio (HyperFrames, Remotion, OpenScreen, FFmpeg) for board pitches. Within 24h, 3 more managers asked for training.',
          robotRead: 'Reading /01: a mentored non-coding manager built 4 systems and pulled in 3+ fellow managers in < 24h!',
        },
        {
          index: '02',
          tag: 'SINCE 2022 · BEFORE THE WRAPPER WAVE',
          headline: 'Local open-weight LLMs, LlamaIndex, custom tools & RAG from scratch.',
          highlight: '4+ years building deterministic agentic memory',
          body: 'While most treated ChatGPT as a novelty chat box, I ran local LLMs wired into LlamaIndex, authoring custom data connectors, tool-calling, and RAG pipelines for real execution.',
          robotRead: 'Reading /02: running local LLMs + LlamaIndex with custom tools & connectors back in 2022!',
        },
        {
          index: '03',
          tag: 'EDUCATION & ENTREPRENEURSHIP',
          headline: 'Beginner schoolteachers automating lesson prep and launching businesses.',
          highlight: 'Translating deep AI engineering into human leverage',
          body: 'Hands-on training for public-school educators new to technology: automating lesson workflows and mapping practical AI toolkits for teachers starting small businesses.',
          robotRead: 'Reading /03: beginner schoolteachers automating lesson plans and launching small businesses with AI!',
        },
      ],
    },
    wheelSection: {
      kicker: '03 // OPTICAL MASTERY DRUM (HOVER OR SCROLL)',
      hint: 'OPTICAL FOCUS ACTIVE · SELECT TO INSPECT PRODUCTION STACK',
      items: [
        {
          id: 'agents',
          wheelTitle: 'AGENTIC_ORCHESTRATION',
          yellowLabel: 'MULTI-AGENT ARCHITECTURE · SINCE 2022',
          tiltDeg: -4.5,
          previewMetric: '117 SKILLS',
          previewSub: 'Claude Code · Codex · Gemini with progressive disclosure',
          summary: 'Agentic state machines, layered memory under strict token budgets, and supervised autonomous routines.',
          pills: ['LlamaIndex', 'Tool Calling', 'Canonical Skills', 'Headless Agents'],
          robotRead: 'Reading drum: AGENTIC_ORCHESTRATION — 117 modular skills under a strict 6,000-char root budget!',
        },
        {
          id: 'mcp',
          wheelTitle: 'MCP_PROTOCOL_&_VAULTS',
          yellowLabel: 'SECURITY & LEAST PRIVILEGE',
          tiltDeg: 4.2,
          previewMetric: '14+ MCPs',
          previewSub: 'Zero plaintext secrets · AES-256-GCM & DPAPI vaults',
          summary: 'Custom Model Context Protocol server authoring and auditing with strict read/write boundaries and encrypted secrets.',
          pills: ['MCP Servers', 'AES-256-GCM', 'DPAPI Vault', 'HMAC-SHA256'],
          robotRead: 'Reading drum: MCP_PROTOCOL_&_VAULTS — 14+ audited MCP servers with AES-256-GCM vaults!',
        },
        {
          id: 'golang',
          wheelTitle: 'PURE_GO_HEXAGONAL',
          yellowLabel: 'ULTRA-LEAN 24/7 BACKENDS',
          tiltDeg: -3.8,
          previewMetric: '16.3 MiB RAM',
          previewSub: 'Zero-CGO single binaries · SSE · Official Meta Webhooks',
          summary: 'Low-latency multi-tenant platforms running continuously on Linux VPS with minimal memory footprint.',
          pills: ['Go (Zero CGO)', 'Hexagonal Arch', 'SSE Realtime', '69+ Unit Tests'],
          robotRead: 'Reading drum: PURE_GO_HEXAGONAL — single static Go binaries running 24/7 on just 16.3 MiB RAM!',
        },
        {
          id: 'rag',
          wheelTitle: 'HYBRID_FTS5_RAG',
          yellowLabel: 'DETERMINISTIC RETRIEVAL',
          tiltDeg: 4.8,
          previewMetric: 'SQLITE WAL',
          previewSub: 'Lexical FTS5 + vector retrieval with verifiable grounding',
          summary: 'Zero-bloat hybrid ingestion and retrieval pipelines powering conversational sales and cognitive operating systems.',
          pills: ['SQLite FTS5', 'Vector RAG', 'Supabase / Postgres', 'Zero Hallucination'],
          robotRead: 'Reading drum: HYBRID_FTS5_RAG — fast SQLite WAL/FTS5 + vector retrieval with zero bloat!',
        },
        {
          id: 'voice',
          wheelTitle: 'NEURAL_VOICE_CLONING',
          yellowLabel: 'LOCAL & CLOUD MULTIMODAL AUDIO',
          tiltDeg: -4.4,
          previewMetric: 'QWEN3 + GEMINI',
          previewSub: 'Neural TTS (EN/PT/ES) + Faster Whisper GPU/CPU ASR',
          summary: 'Zero-marginal-cost local voice cloning with resilient VRAM fallback plus executive tone control via Gemini TTS.',
          pills: ['Qwen3-TTS', 'Gemini TTS', 'Faster Whisper', 'FP32 Fallback'],
          robotRead: 'Reading drum: NEURAL_VOICE_CLONING — $0/min local Qwen3-TTS cloning + executive Gemini TTS!',
        },
        {
          id: 'video',
          wheelTitle: 'CODE_DRIVEN_VIDEO',
          yellowLabel: 'PROGRAMMATIC MP4 STUDIO',
          tiltDeg: 3.9,
          previewMetric: 'HTML -> MP4',
          previewSub: 'HyperFrames · Remotion · OpenScreen · FFmpeg',
          summary: 'Automated executive explainer videos, Reels, and board demos rendered straight from HTML and React components.',
          pills: ['HyperFrames', 'Remotion', 'OpenScreen', 'FFmpeg'],
          robotRead: 'Reading drum: CODE_DRIVEN_VIDEO — automated MP4 explainers rendered from HTML & React!',
        },
        {
          id: 'ml',
          wheelTitle: 'PREDICTIVE_ML_70/30',
          yellowLabel: 'QUANT MODELING & SPREADS',
          tiltDeg: -4.1,
          previewMetric: 'RANDOM FOREST',
          previewSub: '70/30 equity chart backtests + Live Crypto Spread Bot',
          summary: 'Rigorous comparison of Neural Networks vs. Random Forest on market trend direction plus real-time exchange spread alerts.',
          pills: ['Python ML', 'Random Forest', 'Neural Nets', 'Exchange APIs'],
          robotRead: 'Reading drum: PREDICTIVE_ML_70/30 — blind 70/30 validation where Random Forest beat Neural Nets!',
        },
        {
          id: 'infra',
          wheelTitle: 'CRITICAL_VMS_&_INFRA',
          yellowLabel: 'SENIOR UPTIME & HARDENING',
          tiltDeg: 4.5,
          previewMetric: 'CITRIX + VPS',
          previewSub: 'Enterprise server VMs · Caddy 2 · HSTS/CSP',
          summary: 'Senior ownership of mission-critical virtualized environments paired with hardened Linux production deployments.',
          pills: ['Citrix VMs', 'Linux Systemd', 'Caddy 2 HTTPS', 'Next.js / React'],
          robotRead: 'Reading drum: CRITICAL_VMS_&_INFRA — Senior Citrix/Server VM uptime + hardened Linux ops!',
        },
      ],
      timelineHeading: 'VERIFIED TRAJECTORY // CAREER LOG',
      timeline: [
        {
          period: '2026 — PRESENT',
          role: 'Senior IT Support Technician (VMs & Citrix) + AI Enablement Lead',
          org: 'Quality · Municipal Enterprise Environment / Arlequim',
          detail: 'Promoted to Senior in Aug 2026 maintaining critical server VMs; organic internal reference equipping managers to ship AI systems.',
          robotRead: 'Reading timeline (2026): promoted to Senior on critical VMs + organic AI multiplier for managers!',
        },
        {
          period: '2022 — PRESENT',
          role: 'Independent Agentic Systems Architect & Platform Builder',
          org: 'WernerOS · Elux CRM · all-in-one · Voice Studio',
          detail: 'From local LLMs + LlamaIndex & predictive ML in 2022 to 24/7 multi-tenant Go, Python, and Next.js platforms.',
          robotRead: 'Reading timeline (2022–Now): 4+ years building from local LlamaIndex agents to 24/7 Go platforms!',
        },
        {
          period: '2022',
          role: 'Full Stack Software Developer',
          org: 'UEX Tecnologia',
          detail: 'Enterprise Angular frontend and PHP/Laravel backend workflows with strict data validation.',
          robotRead: 'Reading timeline (2022): enterprise Angular & PHP/Laravel software engineering at UEX!',
        },
        {
          period: '2013 — 2021',
          role: 'Operations Manager & Custom Software Creator',
          org: 'Safe Park · B.B.A. in Business Administration (FAE, 2013)',
          detail: 'Led full operations/finance and authored custom facility-control and billing software from scratch.',
          robotRead: 'Reading timeline (2013–2021): real business operator who coded his own billing software from scratch!',
        },
      ],
    },
    contactSection: {
      kicker: '04 // DIRECT TRANSMISSION',
      line1: "LET'S ARCHITECT",
      line2: 'WHAT RUNS NEXT.',
      lead: 'Open to Senior / Specialist roles in AI Automation Engineering, Agentic Architecture, Full-Stack Development, or Infrastructure — Global Remote (B2B Contractor) or Curitiba, Brazil.',
      availability: 'ACTIVE B2B ENTITY (CNPJ) · UTC-3 · AVAILABLE WITHIN 30 DAYS (NEGOTIABLE)',
      copyHint: 'CLICK TO COPY',
      copiedHint: 'COPIED TO CLIPBOARD',
      whatsappBtn: 'DIRECT WHATSAPP',
      linkedinBtn: 'LINKEDIN',
      githubBtn: 'GITHUB',
    },
    robot: {
      name: 'w-01',
      role: "WERNER'S AUTONOMOUS AGENT",
      states: {
        idle: 'w-01 • hanging out',
        walking: 'w-01 • exploring',
        reading: 'w-01 • reading screen',
        inspecting: 'w-01 • reading files',
        dragging: 'w-01 • flying!',
        resting: 'w-01 • observing',
      },
      panelTitle: 'W-01 // AGENT_CONSOLE',
      panelSubtitle: 'AUTONOMOUS VIEWPORT WALKER · ZERO SERVER',
      meters: { energy: 'Energy', context: 'Clean Context', curiosity: 'Curiosity' },
      actions: {
        pitch: '⚡ PITCH_15S',
        stack: '🔍 ARCHITECTURE',
        boost: '🛠️ FEED_TOKENS',
        hire: '📡 HIRE_WERNER',
      },
      thoughts: {
        welcome: 'Hi! I roam freely across open spaces on this site. Watch me walk, click me, or drag me anywhere!',
        walking1: 'Routing around text obstacles in real time...',
        walking2: 'Zero generic templates here: generative particles, stacked mag28 files, and an optical drum!',
        dragged: 'Smooth touchdown! Hanging out here for 10s before resuming patrol.',
        pitch: '15s Pitch: Werner combines Senior VM Infra + Agents/RAG/MCP since 2022 + 16 MiB Go binaries + executive mentorship!',
        stack: 'Under the hood: Canvas 3D particle field + mag28 sticky folder stack + zoom portal + optical barrel wheel.',
        boost: '+6,000 clean tokens! Energy at 100% to keep roaming the site!',
        dossiers: 'Check out these stacking dossier sheets: click "→ Dive in. Literally" to inspect live terminals!',
        portal: 'This scroll portal tells how 1 mentored manager built 4 systems and pulled in 3 more leaders in < 24h!',
        wheel: 'Hover the optical drum: center focus locks razor-sharp with the #ffd900 badge and tilted preview!',
        contact: 'Ready to talk? One click copies the giant email, or ping Werner on WhatsApp!',
      },
      dragHint: 'I walk around the site! Drag me or click to open console',
    },
  },
};
