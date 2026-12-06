import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Journey() {
  const journeyRef = useScrollReveal()

  const timelineItems = [
    {
      time: 'Atual · 6º período',
      title: 'Engenharia de Software — UTFPR',
      description:
        'Universidade Tecnológica Federal do Paraná. Base sólida em arquitetura de software, estruturas de dados, orientação a objetos, banco de dados, gerência de configuração e métodos ágeis.'
    },
    {
      time: 'Full-Stack, IA & Open Source',
      title: 'Sistemas em Produção & Engenharia de Agentes',
      description:
        'Construção de plataformas como Despertar para a Ciência e AcadFlow (NestJS, React, PostgreSQL, CI/CD e Docker/Podman), sistemas de IA (Ren, SmartDesk, iFood Triage Agent) e a biblioteca TypeScript react-guardrails.'
    },
    {
      time: 'Próximo Passo',
      title: 'Desenvolvedor Full-Stack, Backend & IA',
      description:
        'Em busca de integração em um time de produto para somar com disciplina técnica, visão de arquitetura e entregas de código bem testado com Java Spring Boot, TypeScript/NestJS, React ou Python.'
    }
  ]

  return (
    <section id="trajetoria" className="shell journey" ref={journeyRef}>
      <div>
        <p className="section-label">Formação &amp; Trajetória</p>
        <h2 className="section-title">Evolução constante guiada pela prática.</h2>
        <p className="journey-lead">
          Uma visão geral sobre minha formação na UTFPR, projetos entregues e objetivos profissionais.
        </p>
      </div>

      <div className="timeline">
        {timelineItems.map((item, index) => (
          <article key={index} className="timeline-item">
            <time>{item.time}</time>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
