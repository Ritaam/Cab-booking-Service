'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiUser, FiMail, FiPhone, FiMapPin, FiFileText } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function DriverRegistrationPage() {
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
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12 animate-fade-in">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-full mb-4">
                                <FaCar className="text-white text-3xl" />
                            </div>
                            <h1 className="mb-4">
                                Driver <span className="gradient-text">Registration</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Join our network of verified drivers and earn more
                            </p>
                        </div>

                        <div className="glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            {submitted && (
                                <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded-lg text-green-800 dark:text-green-200">
                                    ✓ Registration submitted! We'll review your application and contact you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-4">Personal Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiUser className="inline mr-2" />
                                            Full Name *
                                        </label>
                                        <input type="text" required placeholder="Enter your full name" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiPhone className="inline mr-2" />
                                            Phone Number *
                                        </label>
                                        <input type="tel" required placeholder="+91 1234567890" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMail className="inline mr-2" />
                                            Email Address *
                                        </label>
                                        <input type="email" required placeholder="your.email@example.com" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2" />
                                            City *
                                        </label>
                                        <input type="text" required placeholder="Your city" />
                                    </div>
                                </div>

                                <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-4 mt-8">Vehicle Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Vehicle Type *
                                        </label>
                                        <select required>
                                            <option value="">Select vehicle type</option>
                                            <option value="sedan">Sedan</option>
                                            <option value="suv">SUV</option>
                                            <option value="hatchback">Hatchback</option>
                                            <option value="luxury">Luxury</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Vehicle Number *
                                        </label>
                                        <input type="text" required placeholder="WB 01 AB 1234" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiFileText className="inline mr-2" />
                                            License Number *
                                        </label>
                                        <input type="text" required placeholder="DL number" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Seating Capacity *
                                        </label>
                                        <select required>
                                            <option value="">Select capacity</option>
                                            <option value="4">4 Seater</option>
                                            <option value="5">5 Seater</option>
                                            <option value="7">7 Seater</option>
                                            <option value="8">8+ Seater</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Additional Information
                                    </label>
                                    <textarea rows={4} placeholder="Tell us about your experience, routes you prefer, etc."></textarea>
                                </div>

                                <div className="flex items-start gap-3">
                                    <input type="checkbox" required className="mt-1" />
                                    <label className="text-sm text-gray-600 dark:text-gray-400">
                                        I agree to the{' '}
                                        <Link href="/terms" className="text-blue-600 hover:underline">
                                            Terms & Conditions
                                        </Link>{' '}
                                        and confirm that all information provided is accurate.
                                    </label>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button type="submit" className="btn-primary flex-1">
                                        Submit Registration
                                    </button>
                                    <Link href="/" className="btn-secondary flex-1 text-center">
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
