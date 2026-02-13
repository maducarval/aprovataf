import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Modal from './components/Modal'
import './App.css'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="app">
      <Header onCtaClick={() => setIsModalOpen(true)} />
      <Hero onCtaClick={() => setIsModalOpen(true)} />
      <About />
      <Services />
      <Testimonials />
      <Contact onCtaClick={() => setIsModalOpen(true)} />
      <Footer />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
