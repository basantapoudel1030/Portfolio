
import React, { useState, useEffect } from 'react'
import { Menu, Sun, Moon, X } from 'lucide-react'

const Header = () => {

    // States
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isDark, setIsDark] = useState(true)

    // Navigation items
    const menuItems = [
        { name: 'Education', href: '#education' },
        { name: 'Certificates', href: '#certificates' },
        { name: 'About Me', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
    ]

    // Apply theme
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)
    }, [isDark])

    // Toggle theme
    const toggleTheme = () => {
        setIsDark(prev => !prev)
    }

    // Scroll to section
    const scrollToSection = (href) => {
        setIsMenuOpen(false)

        document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
    }

    // Theme toggle button
    const ThemeToggle = () => (
        <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
        >
            {isDark ? (
                <Sun size={22} className="text-primary hover:text-cyan-400" />
            ) : (
                <Moon size={22} className="text-primary hover:text-cyan-600" />
            )}
        </button>
    )

    return (
        <header className="relative z-50 px-6 py-7 bg-transparent overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 inset-x-0 h-64 flex items-start pointer-events-none -z-10">

                <div className="h-24 w-2/3 bg-linear-to-br
                from-[#0c7fac] blur-2xl opacity-30 dark:opacity-40">
                </div>

                <div className="h-20 w-3/4 bg-linear-to-r
                from-[#289eff] opacity-30 dark:opacity-40 blur-2xl">
                </div>

            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Logo */}
                <div className="text-gray-900 dark:text-white text-3xl font-black cursor-pointer">
                    PORTFOLIO <span className="text-primary">.</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">

                    <ul className="flex gap-8">
                        {menuItems.map((item) => (
                            <li key={item.name}>
                                <button
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-gray-600 dark:text-gray-300 hover:text-primary text-base font-medium transition-colors"
                                >
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Theme Toggle */}
                    <ThemeToggle />

                    {/* Contact Button */}
                    <button
                        onClick={() => scrollToSection('#contact')}
                        className="bg-primary text-white px-6 py-2.5 rounded-lg text-base font-semibold hover:scale-105 transition-all"
                    >
                        Contact Me
                    </button>

                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">

                    <ThemeToggle />

                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-gray-900 dark:text-white"
                        aria-label="Toggle navigation"
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? (
                            <X size={30} />
                        ) : (
                            <Menu size={30} />
                        )}
                    </button>

                </div>
            </div>

            {/* Mobile Overlay */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-40"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-80 max-w-[85vw]
                bg-white dark:bg-gray-900 z-50
                transition-transform duration-300 ease-in-out
                ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
                p-8 flex flex-col md:hidden shadow-2xl`}
            >

                {/* Sidebar Header */}
                <div className="flex justify-between items-center mb-12">

                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                        MENU<span className="text-primary">.</span>
                    </span>

                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="text-gray-900 dark:text-white"
                        aria-label="Close menu"
                    >
                        <X size={30} />
                    </button>

                </div>

                {/* Mobile Navigation */}
                <ul className="flex flex-col gap-8">

                    {menuItems.map((item) => (
                        <li key={item.name}>
                            <button
                                onClick={() => scrollToSection(item.href)}
                                className="text-gray-700 dark:text-gray-200 text-xl font-semibold hover:text-primary transition-colors"
                            >
                                {item.name}
                            </button>
                        </li>
                    ))}

                    {/* Contact Button */}
                    <li className="pt-6">
                        <button
                            onClick={() => scrollToSection('#contact')}
                            className="w-full bg-primary text-white py-4 rounded-xl text-lg font-bold hover:scale-105 transition-all"
                        >
                            Contact Me
                        </button>
                    </li>

                </ul>

            </div>

        </header>
    )
}

export default Header
