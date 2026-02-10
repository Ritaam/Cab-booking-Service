'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiMapPin, FiCalendar, FiClock, FiUser, FiPhone, FiMail } from 'react-icons/fi';

export default function BookingPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        pickup: '',
        drop: '',
        date: '',
        time: '',
        passengers: '1',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data to backend
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-12 animate-fade-in">
                            <h1 className="mb-4">
                                Book Your <span className="gradient-text">Enquiry</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Fill in the details below and we'll get back to you with available rides
                            </p>
                        </div>

                        {/* Form */}
                        <div className="glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            {submitted && (
                                <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded-lg text-green-800 dark:text-green-200">
                                    ✓ Thank you! Your booking enquiry has been submitted. We'll contact you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Personal Information */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiUser className="inline mr-2" />
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter your name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiPhone className="inline mr-2" />
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            placeholder="+91 1234567890"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <FiMail className="inline mr-2" />
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                {/* Trip Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2 text-blue-600" />
                                            Pickup Location *
                                        </label>
                                        <input
                                            type="text"
                                            name="pickup"
                                            value={formData.pickup}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter pickup location"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2 text-purple-600" />
                                            Drop Location *
                                        </label>
                                        <input
                                            type="text"
                                            name="drop"
                                            value={formData.drop}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter drop location"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiCalendar className="inline mr-2" />
                                            Date *
                                        </label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiClock className="inline mr-2" />
                                            Time *
                                        </label>
                                        <input
                                            type="time"
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Passengers *
                                        </label>
                                        <select
                                            name="passengers"
                                            value={formData.passengers}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="1">1 Passenger</option>
                                            <option value="2">2 Passengers</option>
                                            <option value="3">3 Passengers</option>
                                            <option value="4">4 Passengers</option>
                                            <option value="5">5+ Passengers</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Additional Message (Optional)
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="Any special requirements or notes..."
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button type="submit" className="btn-primary flex-1">
                                        Submit Enquiry
                                    </button>
                                    <Link href="/" className="btn-secondary flex-1 text-center">
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </div>

                        {/* Info Box */}
                        <div className="mt-8 glass-card p-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            <h3 className="font-bold text-lg mb-3 text-gray-800 dark:text-white">Important Information</h3>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                                <li>• Minimum booking amount: 5% to 15% of total fare</li>
                                <li>• Remaining amount to be paid in cash to the driver</li>
                                <li>• Cancellation allowed before scheduled departure time</li>
                                <li>• One-way toll tax applicable (if any)</li>
                                <li>• We'll confirm availability within 24 hours</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
