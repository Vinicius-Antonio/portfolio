import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EMAIL_ADDRESS = 'vinicius.ddev@gmail.com'

export function Contact() {
  const contactRef = useScrollReveal()
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = EMAIL_ADDRESS
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="contato" className="shell contact-section" ref={contactRef}>
      <div className="contact-box">
        <p className="section-label contact-label">Vamos conversar?</p>

        <h2>Pronto para somar e evoluir junto com seu time.</h2>

        <p>
          Se você busca um desenvolvedor comprometido, proativo e apaixonado por construir bons produtos, entre em
          contato!
        </p>

        <div className="contact-links">
          <a href={`mailto:${EMAIL_ADDRESS}`}>
            <Mail size={18} aria-hidden="true" /> {EMAIL_ADDRESS} <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="contact-copy-btn"
            onClick={handleCopyEmail}
            aria-label={copied ? 'E-mail copiado para a área de transferência' : 'Copiar endereço de e-mail'}
          >
            {copied ? (
              <>
                <Check size={17} aria-hidden="true" /> Copiado!
              </>
            ) : (
              <>
                <Copy size={17} aria-hidden="true" /> Copiar e-mail
              </>
            )}
          </button>

          <a
            href="https://www.linkedin.com/in/vinicius-antonio-de-oliveira"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={18} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="https://github.com/Vinicius-Antonio" target="_blank" rel="noopener noreferrer">
            <Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `E-mail ${EMAIL_ADDRESS} copiado para a área de transferência.` : ''}
        </span>
      </div>
    </section>
  )
}
