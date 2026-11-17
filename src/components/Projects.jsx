import React from 'react'
import { ArrowUpRight, Bot, Code2 } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Projects() {
  const projectsRef = useScrollReveal()

  const aiProjects = [
    {
      num: '01',
      badge: 'Multimodal Live Audio · Discord DAVE E2EE · Obsidian Second Brain',
      title: 'Ren — Real-Time AI Voice Assistant & Second Brain',
      description: 'Assistente de voz multimodal em tempo real de ultra-baixa latência com Gemini Multimodal Live API. Opera localmente no PC (wake word offline com Vosk/Porcupine, cancelamento de eco acústico, Silero VAD ONNX, visão de tela e controle do sistema) e em chamadas de voz no Discord com criptografia DAVE E2EE. Integra um Segundo Cérebro no Obsidian indexado em SQLite FTS5 com organização autônoma de notas e MOCs via Gemini 2.5 Pro, compactação incremental de contexto, HUD 3D (Tauri v2 + React 19 + Three.js) e 115 testes automatizados.',
      techs: ['Python', 'Gemini Live API', 'Gemini 2.5 Pro', 'SQLite FTS5', 'Obsidian', 'Discord DAVE E2EE', 'Silero VAD (ONNX)', 'Tauri v2 + Three.js', 'Pytest (115 tests)'],
      link: 'https://github.com/Vinicius-Antonio/ren'
    },
    {
      num: '02',
      badge: 'Autonomous Agent · Defense-in-Depth Guardrails · RAG & FinOps',
      title: 'iFood Incident Triage Agent',
      description: 'Agente autônomo para triagem e resolução de incidentes logísticos de delivery orquestrado com LangGraph e FastAPI. Investiga telemetria do pedido antes de decidir, consulta políticas internas via RAG leve (BM25) e executa resoluções sob arquitetura Defense-in-Depth (isolamento contra Prompt Injection e hard guardrails financeiros determinísticos em código Python). Possui trilha imutável de auditoria em SQLite, observabilidade estruturada (latência, tokens e custo em USD) e suíte automatizada de avaliação (Evals) e testes.',
      techs: ['Python 3.11+', 'LangGraph', 'FastAPI', 'Pydantic v2', 'RAG (BM25)', 'Gemini / OpenAI API', 'AI Guardrails & Evals', 'SQLite', 'Docker'],
      link: 'https://github.com/Vinicius-Antonio/ifood-incident-triage-agent'
    },
    {
      num: '03',
      badge: 'Multi-Agent Pipeline · Automated Analytics',
      title: 'AI Data Pipeline & Dashboard Generator',
      description: 'Sistema automatizado de engenharia de dados e IA em Python. Coleta e processa dados tabulares e coordena Agentes de IA (Desenvolvedor e Revisor) para gerar dashboards HTML interativos e relatórios analíticos.',
      techs: ['Python', 'Agentes de IA', 'Gemini / OpenAI API', 'Data Pipeline'],
      link: 'https://github.com/Vinicius-Antonio/ai-pipeline'
    }
  ]

  const softwareProjects = [
    {
      num: '01',
      title: 'Comandei Platform (Full-Stack)',
      description: 'Plataforma completa de gestão de comandas e pedidos digitais para estabelecimentos. Backend em Java Spring Boot com arquitetura RESTful, frontend reativo em React 19 + TypeScript + Vite, e conteinerização completa com Docker. Projeto colaborativo em equipe.',
      techs: ['React 19', 'TypeScript', 'Java Spring Boot', 'Maven', 'Docker', 'Vite'],
      link: 'https://github.com/tavinhoo/comandei-platform'
    },
    {
      num: '02',
      title: 'Sistema de Gerenciamento de Biblioteca',
      description: 'Sistema web completo para gestão de acervo de biblioteca. Controle de livros, empréstimos, devoluções e cadastro de usuários com interface amigável e funcionalidades CRUD.',
      techs: ['JavaScript', 'Handlebars', 'Node.js', 'HTML & CSS'],
      link: 'https://github.com/Vinicius-Antonio/sistema-de-gerenciamento-de-biblioteca'
    },
    {
      num: '03',
      title: 'TamagOps — Tamagotchi DevOps em Go',
      description: 'Um Tamagotchi virtual temático de DevOps escrito em Go. Projeto que combina conceitos de programação concorrente, gerenciamento de estado e terminal interativo para simular cuidados com infraestrutura.',
      techs: ['Go', 'CLI', 'Concurrency', 'Terminal UI'],
      link: 'https://github.com/Vinicius-Antonio/tamagops'
    },
    {
      num: '04',
      title: 'Café Aconchego — Web Platform CRUD',
      description: 'Aplicação web desenvolvida com arquitetura modular em Vanilla JavaScript, HTML5 e CSS3. Sistema completo de autenticação, cadastro e painel administrativo CRUD com busca em tempo real e persistência no localStorage.',
      techs: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Web Storage API'],
      link: 'https://github.com/Vinicius-Antonio'
    }
  ]

  const categories = [
    {
      id: 'projetos-ia',
      className: 'project-category ai-category',
      listClassName: 'project-list ai-project-list',
      icon: <Bot size={20} />,
      title: 'Engenharia de IA & Agentes Autônomos',
      subtitle: 'Sistemas agênticos em tempo real, arquiteturas RAG, guardrails determinísticos e avaliação automatizada.',
      projects: aiProjects
    },
    {
      id: undefined,
      className: 'project-category software-category',
      listClassName: 'project-list',
      icon: <Code2 size={20} />,
      title: 'Desenvolvimento Full-Stack, Web & DevOps',
      subtitle: 'Aplicações web completas, APIs RESTful e ferramentas de linha de comando.',
      projects: softwareProjects
    }
  ]

  return (
    <section id="projetos" className="projects-section">
      <div className="shell" ref={projectsRef}>
        <p className="section-label">Projetos em Destaque</p>
        <h2 className="section-title">Sistemas reais desenvolvidos na prática.</h2>

        {categories.map(category => (
          <div key={category.title} id={category.id} className={category.className}>
            <div className="category-header">
              <span className="category-icon" aria-hidden="true">
                {category.icon}
              </span>
              <div>
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
              </div>
            </div>

            <div className={category.listClassName}>
              {category.projects.map(project => (
                <a
                  key={project.num}
                  className="project-card"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="project-number">{project.num}</span>

                  <div>
                    {project.badge && (
                      <span className="project-badge">{project.badge}</span>
                    )}
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.techs.map(t => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <span className="arrow" aria-hidden="true">
                    <ArrowUpRight size={28} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
