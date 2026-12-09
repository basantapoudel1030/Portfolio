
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
    console.error("EmailJS Error:", error);

    console.log("Status:", error.status);
    console.log("Response:", error.text);

    setStatus({
        message: `Failed: ${error.text || 'Something went wrong'}`,
        type: 'error'
    });
} finally {
            setLoading(false)
        }
    }

    return (
        <section className='py-20 bg-gray-900' id='contact'>
            <div className='container mx-auto px-4 max-w-6xl'>

                <div className='text-center mb-12'>
                    <h2 className='text-3xl md:text-5xl font-extrabold text-white mb-2'>
                        let's <span className='text-primary'>Connect</span>.
                    </h2>

                    <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'></div>
                </div>

                <div className='grid md:grid-cols-2 gap-8'>

                    {/* Contact Information */}

                    <div>
                        <p className='text-gray-400 mb-8 leading-relaxed'>
                            Have a project idea, collaboration opportunity, or just want to say hello?
                            I'd love to hear from you! Feel free to reach out, and let's connect and create something meaningful together.
                        </p>

                        <div className='space-y-6'>

                            {contactInfo.map((info) => {
                                const Icon = info.icon

                                return (
                                    <div key={info.id} className='flex items-center gap-4 group'>

                                        <div className='w-10 h-10 rounded-full bg-primary/10 flex
                                        items-center justify-center group-hover:bg-primary/20
                                        transition-colors'>

                                            <Icon size={18} className='text-primary' />
                                        </div>

                                        <div>
                                            <h4 className='text-white font-medium text-sm'>
                                                {info.title}
                                            </h4>

                                            {info.link ? (
                                                <a
                                                    href={info.link}
                                                    className='text-gray-400 text-sm hover:text-primary transition-colors'
                                                    target={info.link.startsWith('mailto:') ? '_self' : '_blank'}
                                                    rel='noopener noreferrer'
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className='text-gray-400 text-sm'>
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

                    <div className='bg-gray-800 rounded-lg p-6'>

                        <form onSubmit={handleSubmit}>

                            {/* Name */}

                            <div className='mb-4'>
                                <label htmlFor="from_name"
                                    className='text-white block mb-2 text-sm font-medium'>
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    id="from_name"
                                    name="from_name"
                                    className='w-full px-4 py-2 bg-gray-700 border border-gray-600
                                    rounded-lg text-white text-sm focus:outline-none focus:border-primary
                                    transition-colors'
                                    placeholder='Your Name'
                                    required
                                />
                            </div>


                            {/* Email */}

                            <div className='mb-4'>
                                <label htmlFor="from_email"
                                    className='text-white block mb-2 text-sm font-medium'>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    id="from_email"
                                    name="from_email"
                                    className='w-full px-4 py-2 bg-gray-700 border border-gray-600
                                    rounded-lg text-white text-sm focus:outline-none focus:border-primary
                                    transition-colors'
                                    placeholder='your@email.com'
                                    required
                                />
                            </div>


                            {/* Subject */}

                            <div className='mb-4'>
                                <label htmlFor="subject"
                                    className='text-white block mb-2 text-sm font-medium'>
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    className='w-full px-4 py-2 bg-gray-700 border border-gray-600
                                    rounded-lg text-white text-sm focus:outline-none focus:border-primary
                                    transition-colors'
                                    placeholder='Subject'
                                    required
                                />
                            </div>


                            {/* Message */}

                            <div className='mb-4'>
                                <label htmlFor="message"
                                    className='text-white block mb-2 text-sm font-medium'>
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    className='w-full px-4 py-2 bg-gray-700 border border-gray-600
                                    rounded-lg text-white text-sm focus:outline-none focus:border-primary
                                    transition-colors resize-none'
                                    placeholder='Your Message ....'
                                    rows='4'
                                    required
                                />
                            </div>


                            {/* Status Message */}

                            {status.message && (
                                <p
                                    role="status"
                                    aria-live="polite"
                                    className={`mb-4 text-sm ${
                                        status.type === 'success'
                                            ? 'text-green-400'
                                            : 'text-red-400'
                                    }`}
                                >
                                    {status.message}
                                </p>
                            )}


                            {/* Submit Button */}

                            <button
                                type="submit"
                                disabled={loading}
                                className='w-full px-6 py-2.5 bg-primary text-white rounded-lg
                                font-medium hover:bg-primary/80 transition-colors
                                disabled:opacity-50 disabled:cursor-not-allowed'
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
