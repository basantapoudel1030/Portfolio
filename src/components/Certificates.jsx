
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react'
import React from 'react'

const Certificates = () => {
    const certifications = [
        {
            id: 1,
            title: 'Mastering AI with Effective Prompt Engineering',
            issuer: 'National Academy of Vocational Training (NAVT)',
            date: 'Nov 2026',
            link: '#',
            desc: 'Learned skills like using AI tools, drafting documents with AI, using AI ethically and verifying its output, and writing clear and effective prompts.',
        },
        {
            id: 2,
            title: 'Certificate of Leadership',
            issuer: 'Code For Change, Pokhara',
            date: 'Dec 2025',
            link: '#',
            desc: 'Developed leadership, communication, and teamwork skills through participation in leadership activities.',
        },
        {
            id: 3,
            title: 'Internship Certificate',
            issuer: 'National Innovation Centre',
            date: 'Nov 2026',
            link: '#',
            desc: 'Completed an internship at the National Innovation Centre.',
        }
    ]

    return (
        <section
            className='py-20 bg-white text-gray-900 dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='certificates'
        >
            <div className='max-w-7xl mx-auto px-6 lg:px-16'>

                {/* Section Heading */}
                <div className='mb-16'>
                    <p className='text-primary text-sm uppercase tracking-widest mb-2 font-semibold'>
                        Achievements
                    </p>

                    <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white'>
                        Certifications.
                    </h2>
                </div>

                {/* Certificate Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {certifications.map((cert) => (
                        <div
                            key={cert.id}
                            data-aos='zoom-in'
                            className='group relative flex flex-col bg-gray-50 dark:bg-[#111a3e]
                            border border-gray-200 dark:border-[#1f1641] p-6 rounded-2xl
                            transition-all duration-300 hover:border-primary/50
                            hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]'
                        >

                            {/* Award Icon */}
                            <div className='absolute -top-4 -right-4 bg-primary p-3 rounded-xl
                            shadow-lg transform group-hover:rotate-12 transition-transform'>
                                <Award className='text-white' size={24} />
                            </div>

                            {/* Issuer and Date */}
                            <div className='flex flex-wrap items-center gap-3 mb-5 text-xs text-gray-500 dark:text-gray-400'>
                                <span className='flex items-center gap-1'>
                                    <ShieldCheck size={14} className='text-primary shrink-0' />
                                    {cert.issuer}
                                </span>

                                <span className='flex items-center gap-1 whitespace-nowrap'>
                                    <Calendar size={14} className='shrink-0' />
                                    {cert.date}
                                </span>
                            </div>

                            {/* Certificate Title */}
                            <h3 className='text-xl font-bold mb-3 text-gray-900 dark:text-white
                            group-hover:text-primary transition-colors'>
                                {cert.title}
                            </h3>

                            {/* Description */}
                            <p className='text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3'>
                                {cert.desc}
                            </p>

                            {/* Certificate Link */}
                            <a
                                href={cert.link}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex items-center gap-2 text-sm font-medium
                                text-primary hover:text-cyan-600 dark:hover:text-white
                                transition-colors border-b border-transparent
                                hover:border-current pb-1 mt-auto w-fit'
                            >
                                View Certificate
                                <ExternalLink size={14} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Certificates
