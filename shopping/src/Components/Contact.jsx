import React from 'react';
import { FaMapMarkedAlt, FaTwitter, FaInstagram, FaFacebook, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id='contact' className='min-h-screen scroll-mt-20 bg-pink-950 py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-7xl mx-auto'>
                
                <div className='text-center mb-16'>
                    <h1 className='text-4xl font-serif font-bold text-white mb-4'>Contact Us</h1>
                    <p className='text-lg text-gray-200 max-w-2xl mx-auto'>
                        Nihil aliquid unde perferendis, laborum alias vero repudiandae voluptates
                    </p>
                </div>

                <div className='bg-white p-8 rounded-lg shadow-xl border border-gray-100 mb-12'>
                    <h2 className='text-2xl font-serif font-semibold text-gray-900 mb-6'>Send Us a Message</h2>
                    <form className='space-y-6'>
                        <div>
                            <label className='block text-sm font-medium text-gray-800 mb-1'>Your name</label>
                            <input type="text" placeholder='Your name' 
                                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent'/>
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-800 mb-1'>Your Email</label>
                            <input type="email" placeholder='Your@email.com'
                                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent'/>
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-800 mb-1'>Your Message</label>
                            <textarea rows="5" placeholder='Tell us about your fragrance needs ...'
                                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent'/>
                        </div>
                        <button type="submit" 
                            className='w-full bg-pink-700 hover:bg-pink-800 text-white py-3 px-6 rounded-lg transition duration-300 font-medium shadow-md'>
                            Send Message
                        </button>
                    </form>
                </div>

                
                <div className='space-y-8'>
                    <div className='bg-white p-8 rounded-lg shadow-xl border border-gray-100'>
                        <h2 className='text-2xl font-serif font-semibold text-gray-900 mb-6'>Contact Information</h2>
                        <div className='space-y-6'>
                          
                            <div className='flex items-start'>
                                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                                    <FaPhone className='text-pink-950 text-lg'/>
                                </div>
                                <div>
                                    <h3 className='text-lg font-medium text-gray-900'>Phone</h3>
                                    <p className='text-gray-800'>+212 643561917</p>
                                    <p className='text-gray-600 text-sm'>Mon-Fri: 9am-6pm</p>
                                </div>
                            </div>

                           
                            <div className='flex items-start'>
                                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                                    <FaEnvelope className='text-pink-950 text-lg'/>
                                </div>
                                <div>
                                    <h3 className='text-lg font-medium text-gray-900'>Email</h3>
                                    <p className='text-gray-800'>contact@perfume.com</p>
                                    <p className='text-gray-600 text-sm'>support@perfume.com</p>
                                </div>
                            </div>

                           
                            <div className='flex items-start'>
                                <div className='bg-pink-200 p-3 rounded-full mr-4'>
                                    <FaMapMarkedAlt className='text-pink-950 text-lg'/>
                                </div>
                                <div>
                                    <h3 className='text-lg font-medium text-gray-900'>Our Boutique</h3>
                                    <p className='text-gray-800'>122 Perfume Street</p>
                                    <p className='text-gray-600 text-sm'>Casablanca, Maroc 44</p>
                                </div>
                            </div>
                        </div>

                        
                        <div className='mt-8'>
                            <h3 className='text-lg font-medium text-gray-900 mb-4'>Follow Us</h3>
                            <div className='flex space-x-4'>
                                <a href="#" className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'>
                                    <FaInstagram className='text-pink-950'/>
                                </a>
                                <a href="#" className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'>
                                    <FaFacebook className='text-pink-950'/>
                                </a>
                                <a href="#" className='bg-pink-200 hover:bg-gray-200 p-3 rounded-full transition duration-300'>
                                    <FaTwitter className='text-pink-950'/>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact;
