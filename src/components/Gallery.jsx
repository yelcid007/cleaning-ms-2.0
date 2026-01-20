import { useState } from 'react'
import './Gallery.css'

const galleryItems = [
  { id: 1, title: 'Apartamento 1', category: 'apartamentos', image: 'images/apto1.jpg' },
  { id: 2, title: 'Fachada 1', category: 'fachadas', image: 'images/fachada1.jpg' },
  { id: 3, title: 'Apartamento 2', category: 'apartamentos', image: 'images/apto2.jpg' },
  { id: 4, title: 'Fachada 2', category: 'fachadas', image: 'images/fachada2.jpg' },
  { id: 5, title: 'Apartamento 3', category: 'apartamentos', image: 'images/apto3.jpg' },
  { id: 6, title: 'Fachada 3', category: 'fachadas', image: 'images/fachada3.jpg' },
 


]

export default function Gallery() {
  const [filter, setFilter] = useState('todos')

  const filteredItems = filter === 'todos' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter)

  return (
    <section className="gallery section" id="galeria">
      <div className="container">
        <h2 className="section-title">Galería</h2>
        
        <div className="filter-buttons">
          
          <button 
            className={`filter-btn ${filter === 'apartamentos' ? 'active' : ''}`}
            onClick={() => setFilter('apartamentos')}
          >
            Apartamentos
          </button>
          <button 
            className={`filter-btn ${filter === 'fachadas' ? 'active' : ''}`}
            onClick={() => setFilter('fachadas')}
          >
            Fachadas
          </button>
          <button 
            className={`filter-btn ${filter === 'todos' ? 'active' : ''}`}
            onClick={() => setFilter('todos')}
          >
            Todos
          </button>
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="gallery-item" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="gallery-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="gallery-overlay">
                <h3>{item.title}</h3>
                <button className="btn-accent">Ver detalles</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
