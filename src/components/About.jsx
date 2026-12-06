import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function About() {
  const aboutRef = useScrollReveal()

  return (
    <section id="sobre" className="shell about" ref={aboutRef}>
      <div>
        <p className="section-label">Sobre mim</p>
        <h2 className="section-title">Engenharia é onde conecto lógica, código e valor real.</h2>
      </div>

      <div>
        <p className="about-intro">
          Sou estudante de <strong>Engenharia de Software</strong> na <strong>UTFPR</strong> (Universidade Tecnológica
          Federal do Paraná), no 6º período, focado em construir aplicações modernas, testáveis e prontas para produção.
        </p>

        <p className="about-detail">
          Na prática, atuo de ponta a ponta: de plataformas <strong>Full-Stack</strong> com arquitetura de Portas e
          Adaptadores, CI/CD e contêineres (<strong>Despertar para a Ciência</strong>, <strong>AcadFlow</strong> e{' '}
          <strong>Comandei</strong>) a <strong>sistemas agênticos de IA</strong> em Python (<strong>Ren</strong>,{' '}
          <strong>SmartDesk AI Agent</strong> e <strong>iFood Incident Triage Agent</strong>), além de bibliotecas
          open-source como <strong>react-guardrails</strong> e ferramentas em <strong>Go</strong>.
        </p>

        <div className="facts">
          <div className="fact">
            <strong>UTFPR</strong>
            <span>Eng. de Software · 6º período</span>
          </div>
          <div className="fact">
            <strong>Full-Stack &amp; IA</strong>
            <span>APIs, Frontend, Agentes &amp; CI/CD</span>
          </div>
          <div className="fact">
            <strong>2026</strong>
            <span>Disponível para oportunidades</span>
          </div>
        </div>
      </div>
    </section>
  )
}
