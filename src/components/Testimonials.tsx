import './Testimonials.css'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Carlos Silva',
      role: 'Aprovado - Polícia Federal',
      content:
        'O treinamento foi excelente! Com dedicação e o acompanhamento do professor, consegui melhorar meu tempo na natação e fui aprovado na primeira tentativa. Recomendo!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Ana Santos',
      role: 'Aprovada - Bombeiros',
      content:
        'Nunca imaginei que conseguiria passar no TAF. O professor adaptou o treino ao meu ritmo e me deu confiança. Agora sou bombeira!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Roberto Oliveira',
      role: 'Aprovado - Marinha',
      content:
        'Treinos personalizados que realmente fazem diferença. O técnica correta que aprendi foi fundamental para melhorar meu desempenho. Muito obrigado!',
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">Depoimentos de Alunos</h2>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.name.charAt(0)}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>

              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">
                    ★
                  </span>
                ))}
              </div>

              <p className="testimonial-content">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
