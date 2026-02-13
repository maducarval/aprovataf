import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Sobre o Professor</h2>

        <div className="about-content">
          <div className="about-text">
            <h3>Experiência e Dedicação</h3>
            <p>
              Com mais de 15 anos de experiência em preparação para concursos públicos, sou especialista em
              aperfeiçoar técnicas de natação para o TAF. Minha metodologia comprovada ajudou mais de 500
              candidatos a alcançarem suas metas e serem aprovados em concursos das forças armadas, polícias
              e outras instituições.
            </p>

            <div className="highlights">
              <div className="highlight-item">
                <h4>Metodologia Personalizada</h4>
                <p>Cada aluno recebe um plano de treino customizado de acordo com seu nível atual e objetivos.</p>
              </div>

              <div className="highlight-item">
                <h4>Foco em Resultados</h4>
                <p>Acompanhamento contínuo e ajustes estratégicos garantem progressão consistente e aprovação.</p>
              </div>

              <div className="highlight-item">
                <h4>Ambiente Profissional</h4>
                <p>Estrutura completa e certificado em gestão esportiva e treinamento de alto desempenho.</p>
              </div>
            </div>

            <div className="certifications">
              <h4>Certificações e Formações</h4>
              <ul>
                <li>Formação em Educação Física pela Universidade</li>
                <li>Especialização em Treinamento Esportivo</li>
                <li>Certificado em Natação para Concursos Militares</li>
                <li>Treinador Certificado de Segurança Aquática</li>
              </ul>
            </div>
          </div>

          <div className="about-image">
            <div className="image-placeholder">
              <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="120" r="60" fill="var(--primary-blue)" />
                <path
                  d="M100 200 Q100 150 200 150 Q300 150 300 200 L300 350 Q300 380 270 380 L130 380 Q100 380 100 350 Z"
                  fill="var(--primary-blue)"
                />
                <circle cx="130" cy="220" r="15" fill="var(--light-blue)" />
                <circle cx="270" cy="220" r="15" fill="var(--light-blue)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
