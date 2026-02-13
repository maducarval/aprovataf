import { useState } from 'react'
import './Header.css'

interface HeaderProps {
  onCtaClick: () => void
}

export default function Header({ onCtaClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-text">TAF</span>
        </div>

        <nav className={`nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <a onClick={() => scrollToSection('hero')} className="nav-link">
            Início
          </a>
          <a onClick={() => scrollToSection('about')} className="nav-link">
            Sobre
          </a>
          <a onClick={() => scrollToSection('services')} className="nav-link">
            Serviços
          </a>
          <a onClick={() => scrollToSection('testimonials')} className="nav-link">
            Depoimentos
          </a>
          <a onClick={() => scrollToSection('contact')} className="nav-link">
            Contato
          </a>
        </nav>

        <button className="cta-button" onClick={onCtaClick}>
          Agendar Avaliação
        </button>

        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
