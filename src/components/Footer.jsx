import React from 'react'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="shell">
      <span>© {year} Vinícius Antonio de Oliveira. Desenvolvido com React 19 &amp; Vite.</span>
      <div className="footer-links">
        <a href="https://github.com/Vinicius-Antonio" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/vinicius-antonio-de-oliveira"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a href="#inicio">Voltar ao topo</a>
      </div>
    </footer>
  )
}
