import './Hero.css'

interface HeroProps {
  onCtaClick: () => void
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-logo">
          <img
            src="/files_5387420-2026-02-12T19-54-08-921Z-file_000000002184720caa7bc5c994e2c5eb.png"
            alt="TAF Logo"
            className="logo-image"
          />
        </div>
        <h1 className="hero-title">
          Domine a <span className="highlight">Natação para TAF</span>
        </h1>
        <p className="hero-subtitle">
          Preparação intensiva e personalizada para aprovação em concursos públicos
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Candidatos Aprovados</span>
          </div>
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Anos de Experiência</span>
          </div>
          <div className="stat">
            <span className="stat-number">98%</span>
            <span className="stat-label">Taxa de Aprovação</span>
          </div>
        </div>
        <button className="hero-cta" onClick={onCtaClick}>
          Agendar Avaliação Gratuita
        </button>
      </div>
      <div className="hero-background">
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>
      </div>
    </section>
  )
}
