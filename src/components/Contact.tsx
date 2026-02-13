import './Contact.css'

interface ContactProps {
  onCtaClick: () => void
}

export default function Contact({ onCtaClick }: ContactProps) {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Fale Conosco</h3>
            <p>
              Tem dúvidas? Quer saber mais sobre nossos programas? Entre em contato através dos canais abaixo.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon">📞</div>
                <h4>Telefone</h4>
                <p>(11) 98765-4321</p>
              </div>

              <div className="contact-method">
                <div className="contact-icon">📧</div>
                <h4>Email</h4>
                <p>contato@tafnatacao.com.br</p>
              </div>

              <div className="contact-method">
                <div className="contact-icon">📍</div>
                <h4>Localização</h4>
                <p>São Paulo, SP</p>
              </div>

              <div className="contact-method">
                <div className="contact-icon">🕐</div>
                <h4>Horário</h4>
                <p>Seg-Sex: 06h-20h</p>
              </div>
            </div>

            <button className="contact-cta" onClick={onCtaClick}>
              Agendar Avaliação
            </button>
          </div>

          <div className="contact-map">
            <iframe
              title="Location Map"
              width="100%"
              height="100%"
              style={{ borderRadius: '12px' }}
              frameBorder="0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.135833477698!2d-46.6644!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa8fb%3A0x4cecf0ad46860b0!2sSao%20Paulo%2C%20SP!5e0!3m2!1sen!2sbr!4v1234567890"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
