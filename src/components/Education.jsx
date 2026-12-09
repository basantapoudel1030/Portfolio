import React from 'react'
import hero from '../assets/heroedu1.jpeg'
import { Calendar, CheckCircle, GraduationCap } from 'lucide-react'
import GoToTop from './GoToTop';

const Education = () => {
    const EducationData =[
        {
            id:1,
            degree:'Bachelor of Science in Computer Science and Infromation Technology (B.Sc.CSIT)',
            institution: "Mount Annapurna Campus (TU)",
            duration: "2022-2026",
            details: "High School with the foundation of Mathematics, Physics, Chemistry and others."
        },
        {
            id:2,
            degree:'School Leaving Certificate (XII)',
            institution: "Pashchimanchal Secondary School",
            duration: "2019-2021",
            details: "Learned Data Structures and Algorithms, Database Management Systems, System Analysis and Design, Object-Oriented Programming, Web Technologies and  Developed a web application for intelligent travel planning as part of final-year undergraduate work."
        }
    ]
  return (
    <section className='text-white py-20 overflow-hidden' id='education'>
      <div className='maw-w-7xl mx-auto px-6 lg:px-16'>
        <div className='mb-16'>
            <p className='text-primary text-sm uppercase tracking-widest mb-2 font-semibold'>
                Learning Path
            </p>
            <h2 className='text-4xl md:text-5xl font-extrabold'>
                Education.
            </h2>
        </div>
        <div className='flex flex-col lg:flex-row items-center gap-16'>
            <div className='w-full lg:w-5/12 flex justify-center lg:justify-start'
            data-aos='fade-right'>
                <div className='relative z-10'>
            
                    <div className='absolute inset-0 z-0 translate-x-4 translate-y-4
                        rounded-2xl border border-cyan-500 shadow-lg'>
                    </div>

                    <div className='relative z-10 bg-[#111a3e] rounded-2xl overflow-hidden
                    border border-[#1f1641]'>
                        <img src={hero} alt="Educaition"
                        className='w-64 h-64 md:w-96 md:h-120 object-cover transform
                        transition-transform duration-500 hover:scale-110' />
                    </div>
                    <div className='absolute -top-4 -left-4 bg-primary/20 w-16 h-16 rounded-full
                    blur-2xl'>
                    </div>
                </div>
            </div>
            <div className='w-full lg:w-7/12 space-y-6'
                data-aos='fade-left'>

                {EducationData.map((edu) => (
                    <div
                        key={edu.id}
                        className='group relative p-6 rounded-2xl
                        bg-[#111a3e] border border-[#1f1641]
                        transition-all duration-300
                        hover:border-primary/50'>

                        <div className='flex flex-col sm:flex-row
                            sm:items-center justify-between gap-4 mb-4'>

                            <div className='flex items-center gap-3'>
                                <div className='p-2 bg-[#050816] rounded-lg border
                                border-primary/20 group-hover:border-primary transition-colors'>
                                    <GraduationCap className='text-primary' size={24}/>
                                </div>
                                <div className='w-90'>
                                    <h3 className='text-lg font-blod text-white
                                    group-hover:text-primary transition-colors '>
                                        {edu.degree}
                                    </h3>
                                    <p className='text-gray-400 text-sm'>
                                        {edu.institution}
                                    </p>
                                </div>
                            </div>
                            <div className='flex items-center  gap-2 text-xs font-medium
                                    bg-[#050826] px-3 py-1 rounded-full border
                                    border-gray-700 w-fit'>
                                        <Calendar className='text-primary' size={12} />
                                        {edu.duration}
                            </div>
                        </div>
                        <p className='text-gray-400 text-justify text-sm leading-relaxed mb-4'>
                            {edu.details}
                        </p>
                        <div className='flex items-center gap-2 text-[10px] uppercase-wider
                        text-primary font-bold'>
                            <CheckCircle size={12} />
                            Academic Excellence
                        </div>
                    </div>
                ))}

            </div>
        </div>
      </div>
      <GoToTop />
    </section>
  );
};

export default Education

