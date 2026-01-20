import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop className="hero-video">
        <source src="/videos/limpieza.mp4" type="video/mp4" />
      </video>
      <div className='container'>
      <div className="hero-content">
        <h1 className="hero-title">Professional Cleaning services MS</h1>
        <p className="hero-subtitle">
          Cumplimiento y calidad en el trabajo.
        </p>
        <div className="hero-buttons">
          <a href="#contacto" className="btn-primary">Solicitar Servicio</a>
          <a href="#galeria" className="btn-accent">Ver Galería</a>
        </div>
      </div>
      </div>
    </section>
  )
}
