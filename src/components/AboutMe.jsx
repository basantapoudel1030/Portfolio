
import React from 'react'
import hero from '../assets/mee.jpeg'

const AboutMe = () => {
    return (
        <section
            className='relative overflow-hidden mt-20 bg-white text-gray-900 dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='about'
        >
            <div className='max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10'>

                {/* About Content */}
                <div data-aos='fade-right'>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6'>
                        More <span className='text-primary'>About</span> Me
                    </h2>

                    <p className='text-gray-600 dark:text-gray-400 text-justify text-base lg:text-lg mb-10 leading-relaxed'>
                        I am a Computer Science graduate with a strong interest in software development and modern web technologies.
                        I enjoy building responsive, user-friendly applications and solving real-world problems through technology.
                        With experience in React and Python Django, I have worked on projects involving both frontend and backend development.
                        I am passionate about continuously learning new technologies, improving my skills, and creating meaningful digital solutions.

                        <br /><br />

                        Beyond coding, I am passionate about music, enjoy playing guitar, singing, and exploring new creative fields.
                        I love learning new things, discovering different technologies, and expressing myself through creativity.
                        I believe in maintaining a balance between technology, music, and personal growth.
                    </p>

                    {/* Statistics */}
                    <div className='grid grid-cols-3 gap-3 sm:gap-6 max-w-xl'>

                        <div className='text-center rounded-2xl bg-gray-50 dark:bg-[#111a3e] border border-gray-200 dark:border-[#1f1641] p-3 sm:p-5 transition-all duration-300 hover:border-primary/50'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>
                                +50
                            </h3>
                            <p className='text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1'>
                                Clients
                            </p>
                        </div>

                        <div className='text-center rounded-2xl bg-gray-50 dark:bg-[#111a3e] border border-gray-200 dark:border-[#1f1641] p-3 sm:p-5 transition-all duration-300 hover:border-primary/50'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>
                                +4
                            </h3>
                            <p className='text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1'>
                                Projects
                            </p>
                        </div>

                        <div className='text-center rounded-2xl bg-gray-50 dark:bg-[#111a3e] border border-gray-200 dark:border-[#1f1641] p-3 sm:p-5 transition-all duration-300 hover:border-primary/50'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>
                                +3
                            </h3>
                            <p className='text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1'>
                                Years
                            </p>
                        </div>

                    </div>
                </div>

                {/* Profile Image */}
                <div
                    className='mt-16 md:mt-0 flex justify-center lg:justify-end relative'
                    data-aos='fade-left'
                >
                    <div className='relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96'>

                        {/* Decorative Border */}
                        <div className='absolute inset-0 z-0 rounded-full shadow-lg border border-primary translate-x-4 translate-y-4'>
                        </div>

                        {/* Image */}
                        <div className='relative z-10 w-full h-full bg-gray-100 dark:bg-[#111a3e] rounded-full overflow-hidden border border-gray-200 dark:border-[#1f1641]'>
                            <img
                                src={hero}
                                alt='About me'
                                className='w-full h-full object-cover transition-transform duration-500 hover:scale-110'
                            />
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default AboutMe
