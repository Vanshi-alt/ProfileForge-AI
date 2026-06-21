import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/Hero'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <HeroSection/>
      <Footer />
    </div>
  )
}

export default App
