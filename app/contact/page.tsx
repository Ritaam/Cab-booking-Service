'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    <div className="text-center mb-12 animate-fade-in">
                        <h1 className="mb-4">
                            Contact <span className="gradient-text">Us</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            We'd love to hear from you. Get in touch with us!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                                <FiPhone className="text-white text-2xl" />
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-gray-800 dark:text-white">Phone</h3>
                            <p className="text-gray-600 dark:text-gray-400">+91 123 456 7890</p>
                            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Mon-Sun: 24/7</p>
                        </div>

                        <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                                <FiMail className="text-white text-2xl" />
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-gray-800 dark:text-white">Email</h3>
                            <p className="text-gray-600 dark:text-gray-400">info@cabride.com</p>
                            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">We'll respond within 24 hours</p>
                        </div>

                        <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                                <FiMapPin className="text-white text-2xl" />
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-gray-800 dark:text-white">Address</h3>
                            <p className="text-gray-600 dark:text-gray-400">Your City, Your State</p>
                            <p className="text-gray-600 dark:text-gray-400">PIN - 700000</p>
                        </div>
                    </div>

                    <div className="max-w-2xl mx-auto glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Send us a Message</h2>

                        {submitted && (
                            <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded-lg text-green-800 dark:text-green-200">
                                ✓ Thank you! Your message has been sent. We'll get back to you soon.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Name *
                                    </label>
                                    <input type="text" required placeholder="Your name" />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Email *
                                    </label>
                                    <input type="email" required placeholder="your.email@example.com" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Subject *
                                </label>
                                <input type="text" required placeholder="How can we help?" />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Message *
                                </label>
                                <textarea rows={6} required placeholder="Your message..."></textarea>
                            </div>

                            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                                <FiSend />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
