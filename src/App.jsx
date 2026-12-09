
import React, { useState, useEffect } from 'react'

import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Education from './components/Education'
import Certificates from './components/Certificates'
import AboutMe from './components/AboutMe'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

import AOS from 'aos'
import 'aos/dist/aos.css'

const App = () => {

    // Global Theme State
    const [isDark, setIsDark] = useState(() => {
        return localStorage.getItem('theme') !== 'light'
    })

    // Apply Theme
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)

        localStorage.setItem('theme', isDark ? 'dark' : 'light')
    }, [isDark])

    // Initialize AOS
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100,
        })
    }, [])

    // Toggle Theme
    const toggleTheme = () => {
        setIsDark(prev => !prev)
    }

    return (
        <div className="min-h-screen bg-white text-gray-900
        dark:bg-[#111827] dark:text-white transition-colors duration-300">

            <Header
                isDark={isDark}
                toggleTheme={toggleTheme}
            />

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
