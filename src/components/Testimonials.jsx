import './Testimonials.css'

const clients = [
  {
    id: 1,
    name: 'Cliente 1',
    logo: 'images/habi1.jpg'
  },
  {
    id: 2,
    name: 'Cliente 2',
    logo: 'images/habi2.png'
  },
  {
    id: 3,
    name: 'Cliente 3',
    logo: 'images/habi3.png'
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonios">
      <div className="container">
        <h2 className="section-title">Nuestros Clientes</h2>
        
        <div className="clients-grid">
          {clients.map((client) => (
            <div key={client.id} className="client-logo">
              <img src={client.logo} alt={client.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
