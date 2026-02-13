import { useState } from 'react'
import './Modal.css'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'individual',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(
        'https://0ec90b57d6e95fcbda19832f.supabase.co/functions/v1/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw`,
          },
          body: JSON.stringify(formData),
        },
      )

      if (response.ok) {
        setSubmitMessage('Agendamento realizado com sucesso! Entraremos em contato em breve.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'individual',
          message: '',
        })

        setTimeout(() => {
          onClose()
          setSubmitMessage('')
        }, 3000)
      } else {
        setSubmitMessage('Ocorreu um erro. Por favor, tente novamente.')
      }
    } catch (error) {
      setSubmitMessage('Erro na conexão. Por favor, tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <h2>Agendar Avaliação</h2>
        <p>Preencha o formulário abaixo para agendar sua avaliação gratuita.</p>

        {submitMessage && <div className={`message ${submitMessage.includes('sucesso') ? 'success' : 'error'}`}>{submitMessage}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome Completo *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Seu nome"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="seu@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Telefone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="(11) 98765-4321"
            />
          </div>

          <div className="form-group">
            <label htmlFor="service">Serviço de Interesse *</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="individual">Treino Individual</option>
              <option value="group">Treino em Grupo</option>
              <option value="simulation">Simulado TAF</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Mensagem</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Conte-nos um pouco sobre você..."
              rows={4}
            />
          </div>

          <button type="submit" className="submit-button" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Agendar Agora'}
          </button>
        </form>
      </div>
    </div>
  )
}
