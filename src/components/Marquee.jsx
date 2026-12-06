import React from 'react'

export function Marquee() {
  const items = [
    'Engenharia de Software · UTFPR',
    'Java Spring Boot & NestJS',
    'React 19 & TypeScript',
    'Agentes de IA · LangGraph & Gemini',
    'FastAPI · RAG & Guardrails',
    'PostgreSQL · Prisma & Redis',
    'Go · Docker & Podman',
    'GitHub Actions & CI/CD'
  ]

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {items.concat(items).map((item, index) => (
          <span key={index}>
            {item} <b>✦</b>
          </span>
        ))}
      </div>
    </div>
  )
}
