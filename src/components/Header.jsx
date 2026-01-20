import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <img src="images/solologosf.png" alt="Logo cleaning services" className='imagenlogo'/>
          <h1>Cleaning MS</h1>
        </div>
        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <a href="#servicios">Servicios</a>
          <a href="#galeria">Galería</a>
          <a href="#tours360">Recorrido 360°</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  )
}
