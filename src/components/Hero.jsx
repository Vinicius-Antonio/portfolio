import React from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react'
import profilePic from '../assets/FotoPerfil.webp'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Hero() {
  const heroRef = useScrollReveal()

  return (
    <section id="inicio" className="shell hero" ref={heroRef}>
      <div>
        <span className="eyebrow">
          <span className="status-dot" aria-hidden="true"></span> Aberto a oportunidades
        </span>

        <h1>
          Construo software com <em>curiosidade</em>, engenharia e propósito.
        </h1>

        <p className="hero-copy">
          Olá, eu sou <strong>Vinícius Antonio de Oliveira</strong>, estudante de{' '}
          <strong>Engenharia de Software na UTFPR (6º período)</strong>. Desenvolvo soluções{' '}
          <strong>Full-Stack</strong> com <strong>Java Spring Boot, NestJS, React 19 e TypeScript</strong>, além de{' '}
          <strong>Engenharia de IA</strong> (Python, FastAPI, LangGraph, Gemini) e ferramentas em <strong>Go</strong> e{' '}
          <strong>CI/CD</strong>.
        </p>

        <div className="button-row">
          <a className="button button-primary" href="#projetos">
            Ver meus projetos <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href="https://www.linkedin.com/in/vinicius-antonio-de-oliveira"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={18} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href="https://github.com/Vinicius-Antonio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="portrait-wrap">
        <div className="portrait">
          <img
            src={profilePic}
            alt="Vinícius Antonio de Oliveira"
            width="720"
            height="809"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="note">
          Engenharia de Software
          <small>UTFPR · 6º período · Full-Stack &amp; IA</small>
        </div>
      </div>
    </section>
  )
}
