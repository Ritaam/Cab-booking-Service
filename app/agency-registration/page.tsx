'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiUser, FiMail, FiPhone, FiMapPin, FiBriefcase } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function AgencyRegistrationPage() {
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
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full mb-4">
                                <FiBriefcase className="text-white text-3xl" />
                            </div>
                            <h1 className="mb-4">
                                Travel Agency <span className="gradient-text">Registration</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Partner with us and grow your business
                            </p>
                        </div>

                        <div className="glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            {submitted && (
                                <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded-lg text-green-800 dark:text-green-200">
                                    ✓ Registration submitted! Our team will review and contact you within 24-48 hours.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-4">Agency Information</h3>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <FiBriefcase className="inline mr-2" />
                                        Agency Name *
                                    </label>
                                    <input type="text" required placeholder="Enter agency name" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Registration Number *
                                        </label>
                                        <input type="text" required placeholder="Business registration number" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Years in Business *
                                        </label>
                                        <select required>
                                            <option value="">Select years</option>
                                            <option value="0-1">Less than 1 year</option>
                                            <option value="1-3">1-3 years</option>
                                            <option value="3-5">3-5 years</option>
                                            <option value="5+">5+ years</option>
                                        </select>
                                    </div>
                                </div>

                                <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-4 mt-8">Contact Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiUser className="inline mr-2" />
                                            Contact Person *
                                        </label>
                                        <input type="text" required placeholder="Full name" />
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
                                        <input type="email" required placeholder="agency@example.com" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2" />
                                            City *
                                        </label>
                                        <input type="text" required placeholder="Your city" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <FiMapPin className="inline mr-2" />
                                        Office Address *
                                    </label>
                                    <textarea rows={3} required placeholder="Complete office address"></textarea>
                                </div>

                                <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-4 mt-8">Fleet Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FaCar className="inline mr-2" />
                                            Number of Vehicles *
                                        </label>
                                        <select required>
                                            <option value="">Select range</option>
                                            <option value="1-5">1-5 vehicles</option>
                                            <option value="6-10">6-10 vehicles</option>
                                            <option value="11-20">11-20 vehicles</option>
                                            <option value="20+">20+ vehicles</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Vehicle Types
                                        </label>
                                        <input type="text" placeholder="e.g., Sedan, SUV, Luxury" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Service Areas
                                    </label>
                                    <textarea rows={3} placeholder="List cities/regions you operate in"></textarea>
                                </div>

                                <div className="flex items-start gap-3">
                                    <input type="checkbox" required className="mt-1" />
                                    <label className="text-sm text-gray-600 dark:text-gray-400">
                                        I agree to the{' '}
                                        <Link href="/terms" className="text-blue-600 hover:underline">
                                            Terms & Conditions
                                        </Link>{' '}
                                        and confirm that all information provided is accurate and verifiable.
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
