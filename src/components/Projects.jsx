import React, { useState } from 'react'
import { ArrowUpRight, Bot, Code2, ExternalLink, Globe, Server } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { aiProjects, softwareProjects, moreWebProjects } from '../data/projects'

function LinkIcon({ kind }) {
  if (kind === 'demo') return <Globe size={15} aria-hidden="true" />
  if (kind === 'api') return <Server size={15} aria-hidden="true" />
  return <ExternalLink size={15} aria-hidden="true" />
}

export function Projects() {
  const projectsRef = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState('all')

  const totalCount = aiProjects.length + softwareProjects.length + moreWebProjects.length
  const softwareTotalCount = softwareProjects.length + moreWebProjects.length

  const filters = [
    { id: 'all', label: 'Todos', count: totalCount },
    { id: 'ai', label: 'IA & Agentes', count: aiProjects.length },
    { id: 'software', label: 'Full-Stack & DevOps', count: softwareTotalCount }
  ]

  const categories = [
    {
      key: 'ai',
      id: 'projetos-ia',
      className: 'project-category ai-category',
      listClassName: 'project-list ai-project-list',
      icon: <Bot size={20} aria-hidden="true" />,
      title: 'Engenharia de IA & Agentes Autônomos',
      subtitle:
        'Sistemas agênticos em tempo real, orquestração omnichannel, arquiteturas RAG, guardrails determinísticos e avaliação automatizada.',
      projects: aiProjects
    },
    {
      key: 'software',
      id: 'projetos-software',
      className: 'project-category software-category',
      listClassName: 'project-list',
      icon: <Code2 size={20} aria-hidden="true" />,
      title: 'Desenvolvimento Full-Stack, Open Source & DevOps',
      subtitle:
        'Plataformas completas em produção, bibliotecas TypeScript, APIs escaláveis, pipelines CI/CD e ferramentas CLI.',
      projects: softwareProjects,
      extraProjects: moreWebProjects
    }
  ]

  const visibleCategories = categories.filter(
    category => activeFilter === 'all' || activeFilter === category.key
  )

  return (
    <section id="projetos" className="projects-section">
      <div className="shell" ref={projectsRef}>
        <p className="section-label">Projetos em Destaque</p>
        <div className="projects-header-row">
          <h2 className="section-title">Sistemas reais desenvolvidos na prática.</h2>

          <div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">
            {filters.map(filter => (
              <button
                key={filter.id}
                type="button"
                className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="filter-count">{filter.count}</span>
              </button>
            ))}
          </div>
        </div>

        {visibleCategories.map(category => (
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
                <article key={project.num} className="project-card">
                  <span className="project-number">{project.num}</span>

                  <div className="project-body">
                    {project.badge && <span className="project-badge">{project.badge}</span>}
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.techs.map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-actions">
                    {project.links.map(item => (
                      <a
                        key={item.url}
                        className={`project-link ${item.kind === 'demo' ? 'project-link--demo' : ''}`}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} — ${project.title}`}
                      >
                        <LinkIcon kind={item.kind} />
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {category.extraProjects && (
              <div className="mini-projects-wrap">
                <h4 className="mini-projects-heading">Outros Projetos Web &amp; Acadêmicos</h4>
                <div className="mini-project-grid">
                  {category.extraProjects.map(item => (
                    <article key={item.title} className="mini-project-card">
                      <h5>{item.title}</h5>
                      <p>{item.description}</p>
                      <div className="project-tech">
                        {item.techs.map(tech => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <div className="mini-project-links">
                        {item.links.map(link => (
                          <a
                            key={link.url}
                            className="project-link"
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${link.label} — ${item.title}`}
                          >
                            <LinkIcon kind={link.kind} />
                            <span>{link.label}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
