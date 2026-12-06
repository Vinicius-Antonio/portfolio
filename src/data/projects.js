export const aiProjects = [
  {
    num: '01',
    badge: 'Multimodal Live Audio · Discord DAVE E2EE · Obsidian Second Brain',
    title: 'Ren — Real-Time AI Voice Assistant & Second Brain',
    description:
      'Assistente de voz multimodal em tempo real de ultra-baixa latência com Gemini Multimodal Live API. Opera localmente no PC (wake word offline com Vosk/Porcupine, cancelamento de eco acústico, Silero VAD ONNX, visão de tela e controle do sistema) e em chamadas de voz no Discord com criptografia DAVE E2EE. Integra um Segundo Cérebro no Obsidian indexado em SQLite FTS5 com organização autônoma de notas e MOCs via Gemini 2.5 Pro, compactação incremental de contexto, HUD 3D (Tauri v2 + React 19 + Three.js) e 115 testes automatizados.',
    techs: [
      'Python',
      'Gemini Live API',
      'Gemini 2.5 Pro',
      'SQLite FTS5',
      'Obsidian',
      'Discord DAVE E2EE',
      'Silero VAD (ONNX)',
      'Tauri v2 + Three.js',
      'Pytest (115 tests)'
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/Vinicius-Antonio/ren', kind: 'repo' }
    ]
  },
  {
    num: '02',
    badge: 'Omnichannel AI · Semantic RAG · Function Calling & LGPD',
    title: 'SmartDesk AI Agent — Orquestrador Omnichannel',
    description:
      'Orquestrador de atendimento conversacional omnichannel construído com Python 3.11+, FastAPI e Google Gemini (google-genai). Classifica intenções com Structured Outputs, aplica defesa contra Prompt Injection, responde dúvidas de políticas via RAG semântico (batch embeddings e cache SHA-256), consulta pedidos via Function Calling e executa Human Handoff estruturado. Possui SQLite WAL com lock por sessão, idempotência por message_id, mascaramento LGPD, retry com circuit breaker, telemetria por turno e CI no GitHub Actions.',
    techs: [
      'Python 3.11+',
      'FastAPI',
      'Google Gemini',
      'Semantic RAG',
      'Function Calling',
      'SQLite WAL',
      'LGPD & Guardrails',
      'Pytest & Ruff',
      'Docker'
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/smartdesk-ai-agent',
        kind: 'repo'
      }
    ]
  },
  {
    num: '03',
    badge: 'Autonomous Agent · Defense-in-Depth Guardrails · RAG & FinOps',
    title: 'iFood Incident Triage Agent',
    description:
      'Agente autônomo para triagem e resolução de incidentes logísticos de delivery orquestrado com LangGraph e FastAPI. Investiga telemetria do pedido antes de decidir, consulta políticas internas via RAG leve (BM25) e executa resoluções sob arquitetura Defense-in-Depth (isolamento contra Prompt Injection e hard guardrails financeiros determinísticos em código Python). Possui trilha imutável de auditoria em SQLite, observabilidade estruturada (latência, tokens e custo em USD) e suíte automatizada de avaliação (Evals) e testes.',
    techs: [
      'Python 3.11+',
      'LangGraph',
      'FastAPI',
      'Pydantic v2',
      'RAG (BM25)',
      'Gemini / OpenAI API',
      'AI Guardrails & Evals',
      'SQLite',
      'Docker'
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/ifood-incident-triage-agent',
        kind: 'repo'
      },
      {
        label: 'Swagger API',
        url: 'https://ifood-incident-triage-agent.onrender.com/docs',
        kind: 'demo'
      }
    ]
  },
  {
    num: '04',
    badge: 'Multi-Agent Pipeline · Automated Analytics',
    title: 'AI Data Pipeline & Dashboard Generator',
    description:
      'Sistema automatizado de engenharia de dados e IA em Python. Coleta e processa dados tabulares e coordena Agentes de IA (Desenvolvedor e Revisor) para gerar dashboards HTML interativos e relatórios analíticos.',
    techs: ['Python', 'Agentes de IA', 'Gemini / OpenAI API', 'Data Pipeline'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/ai-pipeline',
        kind: 'repo'
      }
    ]
  }
]

export const softwareProjects = [
  {
    num: '01',
    badge: 'Full-Stack · Ports & Adapters · Crossref + IA Editorial',
    title: 'Despertar para a Ciência — Plataforma Editorial Científica',
    description:
      'Plataforma editorial completa para divulgação científica. Backend em NestJS + TypeScript com arquitetura de Portas e Adaptadores, PostgreSQL + Prisma contract-first, Redis e Firebase Auth com controle por papéis (RBAC). Sincroniza publicações acadêmicas da API Crossref por ISSN/DOI e gera rascunhos assistidos via Gemini com proveniência rastreada. Frontend em React, TypeScript e Vite com feed público paginado, fluxo editorial de rascunhos e painel de revisão, além de deploy em contêiner OCI assinado (Cosign/SBOM) com Podman rootless.',
    techs: [
      'React',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Firebase Auth',
      'Gemini AI',
      'Docker / Podman'
    ],
    links: [
      {
        label: 'Frontend',
        url: 'https://github.com/DevCaverna/despertar-para-a-ciencia-app',
        kind: 'repo'
      },
      {
        label: 'API',
        url: 'https://github.com/DevCaverna/despertar-para-a-ciencia-api',
        kind: 'api'
      }
    ]
  },
  {
    num: '02',
    badge: 'Open Source · TypeScript Library · Async Primitives',
    title: 'react-guardrails — Agent-First React Library',
    description:
      'Biblioteca open-source React e TypeScript projetada para prevenir anti-patterns recorrentes em código gerado por LLMs, como race conditions, double-submits e loops infinitos de useEffect. Fornece contratos estritos em TypeScript e primitivos assíncronos seguros (useSafeAction, useSafeQuery e <ActionButton>) estruturados em monorepo pnpm.',
    techs: ['TypeScript', 'React', 'pnpm Workspace', 'Async Primitives', 'Open Source'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/react-guardrails',
        kind: 'repo'
      }
    ]
  },
  {
    num: '03',
    badge: 'Full-Stack · CI/CD & Releases · Live Demo',
    title: 'AcadFlow — Sistema de Gestão Acadêmica',
    description:
      'Sistema de gestão acadêmica desenvolvido na UTFPR para organização de disciplinas, atividades, anexos e notas com autenticação JWT e RBAC (Professor e Aluno). API em NestJS + TypeORM + PostgreSQL, frontend em React + TypeScript + TanStack Query + Vitest, além de pipeline completo de CI/CD no GitHub Actions com releases versionadas e imagens assinadas no GHCR.',
    techs: [
      'React',
      'TypeScript',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'TanStack Query',
      'GitHub Actions CI/CD',
      'Docker'
    ],
    links: [
      {
        label: 'Web',
        url: 'https://github.com/DevCaverna/acadflow-web',
        kind: 'repo'
      },
      {
        label: 'API',
        url: 'https://github.com/DevCaverna/acadflow-api',
        kind: 'api'
      },
      {
        label: 'Aplicação',
        url: 'https://acadflow.duckdns.org/',
        kind: 'demo'
      }
    ]
  },
  {
    num: '04',
    badge: 'Full-Stack · Java Spring Boot & React',
    title: 'Comandei Platform — Gestão de Comandas',
    description:
      'Plataforma completa de gestão de comandas e pedidos digitais para estabelecimentos alimentícios. Backend em Java Spring Boot com JPA/Hibernate e PostgreSQL em arquitetura RESTful, frontend reativo em React + TypeScript + Vite e conteinerização com Docker.',
    techs: ['Java Spring Boot', 'JPA / Hibernate', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/tavinhoo/comandei-platform',
        kind: 'repo'
      }
    ]
  },
  {
    num: '05',
    badge: 'Go CLI / TUI · Concurrency',
    title: 'TamagOps — Tamagotchi DevOps em Go',
    description:
      'Um Tamagotchi virtual temático de DevOps escrito em Go. Projeto que combina programação concorrente, gerenciamento de estado e terminal interativo para simular o monitoramento e cuidado com infraestrutura.',
    techs: ['Go', 'CLI', 'Concurrency', 'Terminal UI'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/tamagops',
        kind: 'repo'
      }
    ]
  }
]

export const moreWebProjects = [
  {
    title: 'Sistema de Gerenciamento de Biblioteca',
    description:
      'Sistema web completo para gestão de acervo, empréstimos, devoluções e cadastro de usuários com Node.js e Handlebars.',
    techs: ['Node.js', 'JavaScript', 'Handlebars', 'HTML & CSS'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Vinicius-Antonio/sistema-de-gerenciamento-de-biblioteca',
        kind: 'repo'
      }
    ]
  },
  {
    title: 'Café Aconchego — Plataforma Web CRUD',
    description:
      'Aplicação web de cafeteria com frontend modular em JavaScript (autenticação, busca em tempo real e painel CRUD) e backend em Node.js + Handlebars.',
    techs: ['JavaScript (ES6+)', 'Node.js', 'Handlebars', 'HTML5 & CSS3'],
    links: [
      {
        label: 'Backend',
        url: 'https://github.com/Vinicius-Antonio/web-backend',
        kind: 'api'
      },
      {
        label: 'Frontend',
        url: 'https://github.com/Vinicius-Antonio/web-frontend-validacao',
        kind: 'repo'
      }
    ]
  }
]
