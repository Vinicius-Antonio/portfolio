import React from 'react'
import { Check } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Skills() {
  const skillsRef = useScrollReveal()

  const skillGroups = [
    {
      title: 'Engenharia de IA & Agentes',
      items: [
        'Python 3.11+',
        'FastAPI',
        'LangGraph',
        'Google Gemini & Live API',
        'Semantic RAG & BM25',
        'Function Calling',
        'Guardrails & Evals',
        'Pydantic v2 & Pytest'
      ]
    },
    {
      title: 'Backend & Arquitetura',
      items: [
        'Java (Spring Boot)',
        'NestJS',
        'Node.js',
        'Go',
        'REST APIs',
        'Ports & Adapters',
        'RBAC & Firebase Auth'
      ]
    },
    {
      title: 'Frontend',
      items: [
        'React 19',
        'TypeScript',
        'JavaScript (ES6+)',
        'TanStack Query',
        'Vite',
        'HTML5 & CSS3',
        'Tailwind CSS',
        'Handlebars'
      ]
    },
    {
      title: 'Dados, Cloud & DevOps',
      items: [
        'PostgreSQL',
        'Prisma & TypeORM',
        'Redis',
        'SQLite (FTS5 & WAL)',
        'Docker & Podman',
        'GitHub Actions (CI/CD)',
        'Git & GitHub'
      ]
    }
  ]

  const contributions = [
    'Desenvolvimento Full-Stack com React 19, TypeScript, Java Spring Boot e NestJS',
    'Arquitetura limpa (Portas & Adaptadores), modelagem SQL com Prisma/TypeORM e cache Redis',
    'Engenharia de Agentes de IA com LangGraph, RAG semântico/BM25, Guardrails e Voz em Tempo Real',
    'Automação de testes, qualidade e entregas contínuas com Pytest, Vitest, Docker/Podman e GitHub Actions',
    'Construção de bibliotecas e ferramentas open-source em TypeScript e Go',
    'Colaboração ágil em equipe com foco em clareza técnica, segurança e valor de negócio'
  ]

  return (
    <section id="habilidades" className="shell" ref={skillsRef}>
      <p className="section-label">Habilidades</p>
      <h2 className="section-title">Tecnologias e ferramentas que domino e aplico no dia a dia.</h2>

      <div className="skills-grid">
        <div className="skills-card">
          <h3>Stack Técnica</h3>
          <div className="skill-groups">
            {skillGroups.map(group => (
              <div key={group.title} className="skill-group">
                <h4 className="skill-group-title">{group.title}</h4>
                <div className="tags">
                  {group.items.map(skill => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-card focus-card">
          <h3>Como posso agregar ao time</h3>
          <p>Comprometimento em transformar desafios complexos em software funcional, seguro e bem testado.</p>

          <ul className="focus-list">
            {contributions.map((item, i) => (
              <li key={i}>
                <span className="check" aria-hidden="true">
                  <Check size={14} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
