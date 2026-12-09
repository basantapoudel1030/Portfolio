
import React from 'react'
import hero from '../assets/heroedu1.jpeg'
import { Calendar, CheckCircle, GraduationCap } from 'lucide-react'
import GoToTop from './GoToTop'

const Education = () => {

    const EducationData = [
        {
            id: 1,
            degree: 'Bachelor of Science in Computer Science and Information Technology (B.Sc.CSIT)',
            institution: 'Mount Annapurna Campus (TU)',
            duration: '2022-2026',
            details: 'High School with the foundation of Mathematics, Physics, Chemistry and others.'
        },
        {
            id: 2,
            degree: 'School Leaving Certificate (XII)',
            institution: 'Pashchimanchal Secondary School',
            duration: '2019-2021',
            details: 'Learned Data Structures and Algorithms, Database Management Systems, System Analysis and Design, Object-Oriented Programming, Web Technologies and Developed a web application for intelligent travel planning as part of final-year undergraduate work.'
        }
    ]

    return (
        <section
            className='py-20 overflow-hidden bg-white text-gray-900
            dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='education'
        >

            <div className='max-w-7xl mx-auto px-5 sm:px-8 lg:px-16'>

                {/* Section Heading */}
                <div className='mb-16'>

                    <p className='text-primary text-sm uppercase
                    tracking-widest mb-2 font-semibold'>
                        Learning Path
                    </p>

                    <h2 className='text-4xl md:text-5xl font-extrabold
                    text-gray-900 dark:text-white'>
                        Education.
                    </h2>

                </div>

                {/* Main Content */}
                <div className='flex flex-col lg:flex-row
                items-center gap-12 lg:gap-16'>

                    {/* Education Image */}
                    <div
                        className='w-full lg:w-5/12 flex justify-center
                        lg:justify-start'
                        data-aos='fade-right'
                    >

                        <div className='relative z-10'>

                            {/* Image Border */}
                            <div className='absolute inset-0 z-0
                            translate-x-3 translate-y-3 rounded-2xl
                            border border-cyan-500 shadow-lg'>
                            </div>

                            {/* Image */}
                            <div className='relative z-10 bg-gray-100
                            dark:bg-[#111a3e] rounded-2xl overflow-hidden
                            border border-gray-200 dark:border-[#1f1641]'>

                                <img
                                    src={hero}
                                    alt='Education'
                                    className='w-64 h-64 sm:w-80 sm:h-80
                                    md:w-96 md:h-[480px] object-cover
                                    transition-transform duration-500
                                    hover:scale-110'
                                />

                            </div>

                            {/* Decorative Glow */}
                            <div className='absolute -top-4 -left-4
                            bg-primary/20 w-16 h-16 rounded-full blur-2xl'>
                            </div>

                        </div>

                    </div>

                    {/* Education Details */}
                    <div
                        className='w-full lg:w-7/12 space-y-6'
                        data-aos='fade-left'
                    >

                        {EducationData.map((edu) => (

                            <div
                                key={edu.id}
                                className='group relative p-5 sm:p-6
                                rounded-2xl bg-gray-50 dark:bg-[#111a3e]
                                border border-gray-200 dark:border-[#1f1641]
                                transition-all duration-300
                                hover:border-primary/50
                                hover:shadow-lg'
                            >

                                {/* Degree and Institution */}
                                <div className='flex flex-col sm:flex-row
                                sm:items-start justify-between gap-4 mb-4'>

                                    <div className='flex items-start gap-3'>

                                        {/* Icon */}
                                        <div className='p-2 bg-gray-200
                                        dark:bg-[#050816] rounded-lg
                                        border border-primary/20
                                        group-hover:border-primary
                                        transition-colors shrink-0'>

                                            <GraduationCap
                                                className='text-primary'
                                                size={24}
                                            />

                                        </div>

                                        {/* Details */}
                                        <div className='min-w-0'>

                                            <h3 className='text-lg
                                            font-bold text-gray-900
                                            dark:text-white
                                            group-hover:text-primary
                                            transition-colors'>

                                                {edu.degree}

                                            </h3>

                                            <p className='text-gray-600
                                            dark:text-gray-400 text-sm mt-1'>

                                                {edu.institution}

                                            </p>

                                        </div>

                                    </div>

                                    {/* Duration */}
                                    <div className='flex items-center gap-2
                                    text-xs font-medium bg-gray-200
                                    dark:bg-[#050826] px-3 py-2
                                    rounded-full border border-gray-300
                                    dark:border-gray-700 w-fit shrink-0'>

                                        <Calendar
                                            className='text-primary'
                                            size={14}
                                        />

                                        <span className='text-gray-700
                                        dark:text-gray-300'>
                                            {edu.duration}
                                        </span>

                                    </div>

                                </div>

                                {/* Description */}
                                <p className='text-gray-600
                                dark:text-gray-400 text-justify
                                text-sm leading-relaxed mb-4'>

                                    {edu.details}

                                </p>

                                {/* Academic Excellence */}
                                <div className='flex items-center gap-2
                                text-[10px] uppercase tracking-wider
                                text-primary font-bold'>

                                    <CheckCircle size={13} />

                                    Academic Excellence

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

            <GoToTop />

        </section>
    )
}

export default Education
