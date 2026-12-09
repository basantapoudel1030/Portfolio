
import React from 'react'
import proj1 from '../assets/proj1.jpeg'
import proj2 from '../assets/Proj2.jpeg'
import proj3 from '../assets/proj3.jpeg'

const Projects = () => {
    const projects = [
        {
            id: '1',
            image: proj1,
            title: 'SastoMasto.com',
            desc: 'Modern e-commerce solution. A C2C e-commerce platform.',
            tech: ['React']
        },
        {
            id: '2',
            image: proj2,
            title: 'Yatra Nepal',
            desc: 'A modern web application designed to help tourists explore destinations and plan their trips.',
            tech: ['React', 'Python Django', 'PostgreSQL']
        },
        {
            id: '3',
            image: proj3,
            title: 'Menu App',
            desc: 'A web-based menu application designed to make ordering and menu management easier for customers and owners.',
            tech: ['React', 'Python Django', 'PostgreSQL']
        }
    ]

    return (
        <section
            className='py-20 bg-gray-50 text-gray-900 dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='projects'
        >
            <div className='container mx-auto px-4 max-w-7xl'>

                {/* Section Heading */}
                <div className='text-center mb-12'>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white'>
                        Projects<span className='text-primary'>.</span>
                    </h2>

                    <div className='w-28 h-1 bg-primary mx-auto mt-3 rounded-full' />
                </div>

                {/* Project Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            data-aos='zoom-in'
                            className='group bg-white dark:bg-[#111a3e] rounded-2xl overflow-hidden
                            border border-gray-200 dark:border-[#1f1641]
                            shadow-sm hover:shadow-xl hover:shadow-primary/10
                            hover:-translate-y-2 transition-all duration-300'
                        >

                            {/* Project Image */}
                            <div className='overflow-hidden'>
                                <img
                                    src={project.image}
                                    alt={`${project.title} project preview`}
                                    className='w-full h-52 object-cover
                                    group-hover:scale-105 transition-transform duration-500'
                                />
                            </div>

                            {/* Project Details */}
                            <div className='p-6'>
                                <h3 className='text-xl font-bold text-gray-900 dark:text-white
                                group-hover:text-primary transition-colors'>
                                    {project.title}
                                </h3>

                                <p className='text-gray-600 dark:text-gray-400 text-sm mt-2 leading-relaxed'>
                                    {project.desc}
                                </p>

                                {/* Technologies */}
                                <div className='flex flex-wrap gap-2 mt-5'>
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className='text-xs font-medium px-3 py-1.5
                                            bg-gray-100 dark:bg-[#1f2937]
                                            text-gray-700 dark:text-gray-300
                                            rounded-full border border-gray-200 dark:border-gray-700
                                            hover:bg-primary hover:text-white
                                            hover:border-primary transition-colors duration-300'
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
