import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>TAF Natação</h4>
            <p>Preparação profissional para TAF (Teste de Aptidão Física) em concursos públicos.</p>
            <div className="social-links">
              <a href="#" className="social-link">
                f
              </a>
              <a href="#" className="social-link">
                in
              </a>
              <a href="#" className="social-link">
                ig
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Serviços</h4>
            <ul>
              <li>
                <a href="#services">Treino Individual</a>
              </li>
              <li>
                <a href="#services">Treino em Grupo</a>
              </li>
              <li>
                <a href="#services">Simulado TAF</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Sobre</h4>
            <ul>
              <li>
                <a href="#about">Sobre o Professor</a>
              </li>
              <li>
                <a href="#testimonials">Depoimentos</a>
              </li>
              <li>
                <a href="#contact">Contato</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contato</h4>
            <p>Email: contato@tafnatacao.com.br</p>
            <p>Telefone: (11) 98765-4321</p>
            <p>São Paulo, SP</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} TAF Natação. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
