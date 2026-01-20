import './Tours360.css'

const tours = [
  {
    id: 1,
    title: 'Recorrido 1',
    location: 'Torre Central',
    image: 'images/recorrido1.jpg'
  },
  {
    id: 2,
    title: 'Recorrido 2',
    location: 'Torre Norte',
    image: 'images/recorrido2.jpg'
  },
  {
    id: 3,
    title: 'Recorrido 3',
    location: 'Penthouse',
    video:"videos/limpieza.mp4"
  }
]

export default function Tours360() {
  return (
    <section className="tours360 section" id="tours360">
      <div className="container">
        <h2 className="section-title360">Recorridos 360°</h2>
        <p className="tours-subtitle">
          Explora cada espacio como si estuvieras allí con nuestros recorridos 360°.
        </p>
        
        <div className="tours-grid">
          {tours.map((tour, idx) => (
            <div key={tour.id} className="tour-card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="tour-image">
                {tour.video ? (
                  <video src={tour.video} controls style={{width: '100%', height: '100%'}}></video>
                ) : (
                  <img src={tour.image} alt={tour.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                )}
                <div className="tour-badge">360°</div>
              </div>
              <div className="tour-info">
                <h3>{tour.title}</h3>
                <p>{tour.location}</p>
                <button className="btn-accent">Ver recorrido</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
