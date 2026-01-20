import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'apartamentos',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Formulario enviado:', formData)
    alert('¡Gracias! Te contactaremos pronto.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'apartamentos',
      message: ''
    })
  }

  return (
    <section className="contact section" id="contacto">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>¿Necesitas nuestros servicios?</h3>
            <p>Déjanos tu información y nos comunicaremos contigo en las próximas 24 horas.</p>
            
            <div className="info-items">
              <div className="info-item">
                <span className="icon">📞</span>
                <div>
                  <h4>Teléfono</h4>
                  <p>+57 300 123 4567</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>info@cleaningms.com</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">📍</span>
                <div>
                  <h4>Ubicación</h4>
                  <p>Bogotá, Colombia</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+57 300 123 4567"
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Servicio Interesado</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                <option value="apartamentos">Limpieza de Apartamentos</option>
                <option value="fachadas">Limpieza de Fachadas</option>
                <option value="tours360">Recorrido 360°</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Brindanos mas detalles sobre tu solicitud..."
              ></textarea>
            </div>

            <button type="submit" className="btn-primary">Enviar Solicitud</button>
          </form>
        </div>
      </div>
    </section>
  )
}
