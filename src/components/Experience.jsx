
import {
    Briefcase,
    Building,
    Calendar,
    Code,
    Cpu,
    Layers,
    Layout,
    Terminal
} from 'lucide-react'
import React from 'react'

const Experience = () => {
    const skills = [
        {
            id: '1',
            name: 'HTML & CSS',
            width: '85%',
            icon: Layout
        },
        {
            id: '2',
            name: 'Python Django',
            width: '90%',
            icon: Code
        },
        {
            id: '3',
            name: 'React JS',
            width: '78%',
            icon: Cpu
        },
        {
            id: '4',
            name: 'Figma',
            width: '70%',
            icon: Layers
        },
        {
            id: '5',
            name: 'JavaScript',
            width: '70%',
            icon: Terminal
        },
    ]

    const experiences = [
        {
            id: '1',
            role: 'Backend Developer',
            company: 'National Innovation Center',
            date: 'Nov 2025 - March 2026'
        },
        {
            id: '2',
            role: 'Backend Developer',
            company: 'Synexis Softech Pvt. Ltd',
            date: 'Nov 2026 - Present'
        }
    ]

    return (
        <section
            className='relative overflow-hidden py-20 bg-white text-gray-900 dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='skills'
        >
            <div className='max-w-7xl mx-auto px-6 lg:px-16 relative z-10'>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-start'>

                    {/* Technical Skills */}
                    <div data-aos='fade-right'>
                        <h2 className='text-4xl md:text-5xl font-extrabold mb-12 text-gray-900 dark:text-white'>
                            Technical <span className='text-primary'>Skills</span>
                        </h2>

                        <div className='space-y-8'>
                            {skills.map((skill) => {
                                const SkillIcon = skill.icon

                                return (
                                    <div key={skill.id} className='group'>

                                        {/* Skill Name and Percentage */}
                                        <div className='flex items-center justify-between mb-2'>
                                            <div className='flex items-center gap-3'>
                                                <div className='p-2 bg-gray-100 dark:bg-[#111a3e] rounded-lg group-hover:bg-primary transition-colors duration-300'>
                                                    <SkillIcon
                                                        size={20}
                                                        className='text-primary group-hover:text-white'
                                                    />
                                                </div>

                                                <span className='font-medium tracking-wide'>
                                                    {skill.name}
                                                </span>
                                            </div>

                                            <span className='text-primary font-bold'>
                                                {skill.width}
                                            </span>
                                        </div>

                                        {/* Skill Progress Bar */}
                                        <div className='h-2 w-full bg-gray-200 dark:bg-[#131d30] rounded-full p-0.5'>
                                            <div
                                                className='h-full rounded-full bg-linear-to-r from-primary to-cyan-400 shadow-[0_0_10px_#06a2c2]'
                                                style={{ width: skill.width }}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Work Experience */}
                    <div data-aos='fade-left'>
                        <h2 className='text-3xl md:text-5xl font-extrabold mb-12 text-gray-900 dark:text-white'>
                            Work <span className='text-primary'>Experience</span>
                        </h2>

                        <div className='space-y-6'>
                            {experiences.map((exp) => (
                                <div
                                    key={exp.id}
                                    className='group relative p-6 rounded-2xl bg-gray-50 dark:bg-[#111a3e] border border-gray-200 dark:border-[#1f1641] hover:border-primary/50 transition-all duration-300'
                                >
                                    <div className='flex gap-4'>

                                        {/* Experience Icon */}
                                        <div className='shrink-0 mt-1'>
                                            <div className='p-3 bg-gray-100 dark:bg-[#050816] rounded-xl border border-gray-200 dark:border-gray-800 group-hover:border-primary transition-colors'>
                                                <Briefcase
                                                    className='text-primary'
                                                    size={24}
                                                />
                                            </div>
                                        </div>

                                        {/* Experience Details */}
                                        <div className='min-w-0'>
                                            <h3 className='text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors'>
                                                {exp.role}
                                            </h3>

                                            <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400'>

                                                <span className='flex items-center gap-1.5'>
                                                    <Building size={14} className='text-primary shrink-0' />
                                                    {exp.company}
                                                </span>

                                                <span className='flex items-center gap-1.5'>
                                                    <Calendar size={14} className='text-primary shrink-0' />
                                                    {exp.date}
                                                </span>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Experience
