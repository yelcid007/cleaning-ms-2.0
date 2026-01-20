import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Tours360 from './components/Tours360'
import Contact from './components/Contact'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <Tours360 />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App
