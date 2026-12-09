
import React from 'react'
import { Download } from 'lucide-react'
import hero from '../assets/hero1.jpeg'
import resume from '../assets/resume.pdf'

const HeroSection = () => {

    // Scroll to section
    const scrollToSection = (id) => {
        const section = document.querySelector(id)

        section?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
    }

    return (
        <section
            className='relative w-full overflow-hidden bg-white
            text-gray-900 dark:bg-[#111827] dark:text-white
            transition-colors duration-300'
            data-aos='zoom-in-up'
        >

            {/* Background Glow */}
            <div className='absolute top-0 inset-x-0 h-64 flex items-start'>
                <div className='h-24 w-2/3 bg-linear-to-br
                from-[#0c7fac] blur-2xl opacity-30 dark:opacity-40'>
                </div>

                <div className='h-20 w-3/4 bg-linear-to-r
                from-[#289eff] opacity-30 dark:opacity-40 blur-2xl'>
                </div>
            </div>

            {/* Main Container */}
            <div className='w-full px-5 sm:px-8 md:px-12 lg:px-8
            max-w-5xl lg:max-w-7xl mx-auto relative'>

                <div className='grid grid-cols-1 lg:grid-cols-2
                gap-10 xl:gap-14 relative pt-24 pb-16
                lg:pt-28 lg:pb-24 max-w-3xl lg:max-w-none mx-auto
                items-center'>

                    {/* Left Content */}
                    <div className='lg:py-6'>

                        <div className='text-center lg:text-left'>

                            <h1 className='pt-4 text-gray-900
                            dark:text-white font-bold text-4xl
                            md:text-5xl lg:text-6xl xl:text-7xl
                            leading-tight'>

                                Hi, I'm{' '}

                                <span className='text-transparent
                                bg-clip-text bg-linear-to-r
                                from-primary to-cyan-400
                                dark:to-cyan-200 whitespace-nowrap'>
                                    Basanta 👋
                                </span>

                            </h1>

                        </div>

                        {/* Description */}
                        <p className='text-gray-600 dark:text-gray-400
                        text-center lg:text-left mx-auto lg:mx-0
                        max-w-xl text-lg md:text-xl mt-5'>

                            A passionate developer specializing in
                            creating immersive web experiences.

                        </p>

                        {/* Action Buttons */}
                        <div className='flex items-center gap-3 pt-9
                        flex-col sm:flex-row sm:w-max mx-auto lg:mx-0'>

                            {/* Hire Me */}
                            <button
                                onClick={() => scrollToSection('#contact')}
                                className='px-6 md:px-7 py-3 rounded-full
                                bg-primary text-white w-full sm:w-max
                                flex justify-center hover:scale-105
                                transition-all duration-300 hover:cursor-pointer'
                            >
                                Hire Me
                            </button>

                            {/* Download Resume */}
                            <a
                                href={resume}
                                download='Basanta_Resume.pdf'
                                className='border border-cyan-500
                                px-6 md:px-7 py-3 rounded-full
                                flex justify-center items-center gap-2
                                w-full sm:w-max text-primary
                                hover:bg-primary hover:text-white
                                transition-all duration-300 '
                            >

                                <Download size={18} />

                                Download Resume

                            </a>

                        </div>

                    </div>

                    {/* Right Image */}
                    <div className='flex justify-center items-center
                    w-full relative'>

                        {/* Image Glow */}
                        <div className='absolute z-0 top-1/2
                        -translate-y-1/2 w-5/6 h-4/5
                        bg-linear-to-r opacity-25
                        from-[#0c64ac] to-primary blur-2xl'>
                        </div>

                        {/* Image Container */}
                        <div className='relative z-10 w-64 h-64
                        sm:w-80 sm:h-80 md:w-96 md:h-96
                        lg:w-full lg:max-w-105
                        p-2 border border-cyan-500 shadow-lg
                        rounded-[30%_70%_70%_30%/30%_30%_70%_70%]'>

                            <img
                                src={hero}
                                alt='Basanta portrait'
                                loading='lazy'
                                className='w-full h-full object-cover
                                rounded-[30%_70%_70%_30%/30%_30%_70%_70%]'
                            />

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default HeroSection
