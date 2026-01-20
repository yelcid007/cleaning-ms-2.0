import './Services.css'

const services = [
  {
    id: 1,
    icon: '🧹',
    title: 'Limpieza de Apartamentos',
    description: 'Limpieza profunda y completa de apartamentos con los mejores estándares de calidad.',
    features: ['Pisos', 'Cocinas', 'Baños', 'Habitaciones']
  },
  {
    id: 2,
    icon: '🏢',
    title: 'Limpieza de Fachadas',
    description: 'Servicio especializado de limpieza exterior para conjuntos residenciales y edificios.',
    features: ['Vidrios', 'Estructuras', 'Zonas comunes', 'Mantenimiento']
  },
  {
    id: 3,
    icon: '📸',
    title: 'Recorridos 360°',
    description: 'Fotografías y videos en 360° para mostrar propiedades de forma interactiva.',
    features: ['Fotos HD', 'Video 360°', 'Tour virtual', 'Edición profesional']
  }
]

export default function Services() {
  return (
    <section className="services section" id="servicios">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button className="btn-primary">Conocer más</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
