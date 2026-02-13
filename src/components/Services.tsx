import './Services.css'

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Treino Individual',
      description: 'Aulas personalizadas focadas em suas dificuldades específicas. Adaptação de técnicas conforme seu progresso.',
      features: [
        'Horários flexíveis',
        'Plano customizado',
        'Feedback imediato',
        'Progressão garantida',
      ],
      icon: '👤',
    },
    {
      id: 2,
      title: 'Treino em Grupo',
      description: 'Preparação coletiva com candidatos no mesmo nível. Motivação compartilhada e aprendizado colaborativo.',
      features: [
        'Ambiente competitivo',
        'Custo reduzido',
        'Networking com pares',
        'Dinâmicas interativas',
      ],
      icon: '👥',
    },
    {
      id: 3,
      title: 'Simulado TAF',
      description: 'Provas simuladas que replicam as condições reais do teste. Avaliação de desempenho e correção de erros.',
      features: [
        'Prova real',
        'Cronometragem precisa',
        'Relatório detalhado',
        'Dicas de aprovação',
      ],
      icon: '🎯',
    },
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="checkmark">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
