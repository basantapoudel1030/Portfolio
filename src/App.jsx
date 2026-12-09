import React from 'react'
import Header from './components/Header'
import AOS from 'aos'
import 'aos/dist/aos.css'
import HeroSection from './components/HeroSection'
import Education from './components/Education'
import Certificates from './components/Certificates'
import AboutMe from './components/AboutMe'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const App = () => {
  AOS.init({
    duration: 1000,
    once: false,
    offset: 100,
  }, []);  
  return (
    <div className='bg-[#111827] min-h-screen'>
      <Header />
      <HeroSection />
      <Education />
      <Certificates />
      <AboutMe />
      <Experience />
      <Projects />
      <ContactSection />
      <Footer />
    </div>

  )
}

export default App