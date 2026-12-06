import React, { useEffect, useRef, useState } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useScrolled } from '../hooks/useScrolled'

const NAV_ITEMS = [
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'habilidades', label: 'Habilidades', href: '#habilidades' },
  { id: 'projetos', label: 'Projetos', href: '#projetos' },
  { id: 'trajetoria', label: 'Trajetória', href: '#trajetoria' },
  { id: 'contato', label: 'Contato', href: '#contato' }
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const isScrolled = useScrolled(20)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const navRef = useRef(null)

  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return

    const updateActive = () => {
      const scrollY = window.scrollY + 140
      let current = ''
      for (const section of sections) {
        if (section.offsetTop <= scrollY) {
          current = section.id
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    const handlePointerDown = event => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [mobileMenuOpen])

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="shell">
        <nav className="nav" ref={navRef} aria-label="Navegação principal">
          <a className="brand" href="#inicio" onClick={handleLinkClick}>
            vinicius<span>.dev</span>
          </a>

          <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`} id="nav-menu">
            {NAV_ITEMS.map(item => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Alternar para modo ${theme === 'light' ? 'escuro' : 'claro'}`}
              title={`Modo ${theme === 'light' ? 'Escuro' : 'Claro'}`}
            >
              {theme === 'light' ? (
                <Moon size={20} aria-hidden="true" />
              ) : (
                <Sun size={20} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="menu-button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="nav-menu"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            >
              {mobileMenuOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
