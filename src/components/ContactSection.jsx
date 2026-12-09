
import React, { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
    FaEnvelope,
    FaLinkedin,
    FaMapMarkedAlt,
    FaPhone
} from 'react-icons/fa'

const ContactSection = () => {

    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState({
        message: '',
        type: ''
    })

    const contactInfo = [
        {
            id: '1',
            icon: FaEnvelope,
            title: 'Email',
            value: 'basantapoudel129@gmail.com',
            link: 'mailto:basantapoudel129@gmail.com'
        },
        {
            id: '2',
            icon: FaLinkedin,
            title: 'LinkedIn',
            value: 'linkedin.com',
            link: 'https://www.linkedin.com/in/basanta-poudel/'
        },
        {
            id: '3',
            icon: FaPhone,
            title: 'Phone',
            value: '+977 9817149543',
            link: null
        },
        {
            id: '4',
            icon: FaMapMarkedAlt,
            title: 'Location',
            value: 'Pokhara, Nepal',
            link: null
        }
    ]

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        setStatus({ message: '', type: '' })

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                e.target,
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                }
            )

            setStatus({
                message: 'Message sent successfully! Thank you for contacting me.',
                type: 'success'
            })

            e.target.reset()

        } catch (error) {
            console.error('EmailJS Error:', error)

            setStatus({
                message: `Failed: ${error.text || 'Something went wrong'}`,
                type: 'error'
            })

        } finally {
            setLoading(false)
        }
    }

    return (
        <section
            className='py-20 bg-gray-50 text-gray-900 dark:bg-[#111827] dark:text-white transition-colors duration-300'
            id='contact'
        >
            <div className='container mx-auto px-4 max-w-6xl'>

                {/* Section Heading */}
                <div className='text-center mb-12'>
                    <h2 className='text-3xl md:text-5xl font-extrabold mb-2 text-gray-900 dark:text-white'>
                        Let's <span className='text-primary'>Connect</span>.
                    </h2>

                    <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-full' />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

                    {/* Contact Information */}
                    <div data-aos='fade-right'>

                        <p className='text-gray-600 dark:text-gray-400 mb-8 leading-relaxed'>
                            Have a project idea, collaboration opportunity, or just want to say hello?
                            I'd love to hear from you! Feel free to reach out, and let's connect and create something meaningful together.
                        </p>

                        <div className='space-y-6'>

                            {contactInfo.map((info) => {
                                const Icon = info.icon

                                return (
                                    <div
                                        key={info.id}
                                        className='flex items-center gap-4 group'
                                    >

                                        {/* Contact Icon */}
                                        <div className='w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                                            <Icon size={18} className='text-primary' />
                                        </div>

                                        {/* Contact Details */}
                                        <div className='min-w-0'>
                                            <h4 className='text-gray-900 dark:text-white font-medium text-sm'>
                                                {info.title}
                                            </h4>

                                            {info.link ? (
                                                <a
                                                    href={info.link}
                                                    className='text-gray-600 dark:text-gray-400 text-sm hover:text-primary transition-colors break-all'
                                                    target={info.link.startsWith('mailto:') ? '_self' : '_blank'}
                                                    rel='noopener noreferrer'
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className='text-gray-600 dark:text-gray-400 text-sm'>
                                                    {info.value}
                                                </p>
                                            )}
                                        </div>

                                    </div>
                                )
                            })}

                        </div>
                    </div>

                    {/* Contact Form */}
                    <div
                        data-aos='fade-left'
                        className='bg-white dark:bg-[#111a3e] border border-gray-200 dark:border-[#1f1641] rounded-2xl p-6 md:p-8 shadow-sm transition-colors duration-300'
                    >

                        <form onSubmit={handleSubmit}>

                            {/* Name */}
                            <div className='mb-5'>
                                <label
                                    htmlFor='from_name'
                                    className='text-gray-800 dark:text-white block mb-2 text-sm font-medium'
                                >
                                    Your Name
                                </label>

                                <input
                                    type='text'
                                    id='from_name'
                                    name='from_name'
                                    className='w-full px-4 py-3 bg-gray-50 dark:bg-[#1f2937] border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors'
                                    placeholder='Your Name'
                                    autoComplete='name'
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className='mb-5'>
                                <label
                                    htmlFor='from_email'
                                    className='text-gray-800 dark:text-white block mb-2 text-sm font-medium'
                                >
                                    Email
                                </label>

                                <input
                                    type='email'
                                    id='from_email'
                                    name='from_email'
                                    className='w-full px-4 py-3 bg-gray-50 dark:bg-[#1f2937] border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors'
                                    placeholder='your@email.com'
                                    autoComplete='email'
                                    required
                                />
                            </div>

                            {/* Subject */}
                            <div className='mb-5'>
                                <label
                                    htmlFor='subject'
                                    className='text-gray-800 dark:text-white block mb-2 text-sm font-medium'
                                >
                                    Subject
                                </label>

                                <input
                                    type='text'
                                    id='subject'
                                    name='subject'
                                    className='w-full px-4 py-3 bg-gray-50 dark:bg-[#1f2937] border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors'
                                    placeholder='Subject'
                                    required
                                />
                            </div>

                            {/* Message */}
                            <div className='mb-5'>
                                <label
                                    htmlFor='message'
                                    className='text-gray-800 dark:text-white block mb-2 text-sm font-medium'
                                >
                                    Message
                                </label>

                                <textarea
                                    id='message'
                                    name='message'
                                    className='w-full px-4 py-3 bg-gray-50 dark:bg-[#1f2937] border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none'
                                    placeholder='Your Message...'
                                    rows='4'
                                    required
                                />
                            </div>

                            {/* Status Message */}
                            {status.message && (
                                <p
                                    role='status'
                                    aria-live='polite'
                                    className={`mb-4 text-sm ${
                                        status.type === 'success'
                                            ? 'text-green-600 dark:text-green-400'
                                            : 'text-red-600 dark:text-red-400'
                                    }`}
                                >
                                    {status.message}
                                </p>
                            )}

                            {/* Submit Button */}
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ContactSection
