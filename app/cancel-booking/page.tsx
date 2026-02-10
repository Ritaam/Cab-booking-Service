'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiAlertCircle } from 'react-icons/fi';

export default function CancelBookingPage() {
    const [bookingId, setBookingId] = useState('');
    const [cancelled, setCancelled] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setCancelled(true);
        setTimeout(() => setCancelled(false), 5000);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto">
                        <div className="text-center mb-12 animate-fade-in">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900 rounded-full mb-4">
                                <FiAlertCircle className="text-red-600 dark:text-red-400 text-4xl" />
                            </div>
                            <h1 className="mb-4">
                                Cancel <span className="gradient-text">Booking</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                We're sorry to see you go. Enter your booking ID to cancel.
                            </p>
                        </div>

                        <div className="glass-card p-8 md:p-12 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            {cancelled && (
                                <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded-lg text-green-800 dark:text-green-200">
                                    ✓ Booking cancelled successfully. Refund will be processed within 5-7 business days.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Booking ID *
                                    </label>
                                    <input
                                        type="text"
                                        value={bookingId}
                                        onChange={(e) => setBookingId(e.target.value)}
                                        required
                                        placeholder="Enter your booking ID (e.g., CB123456)"
                                    />
                                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                                        You can find your booking ID in the confirmation email
                                    </p>
                                </div>

                                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                                    <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Important:</h3>
                                    <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                                        <li>• Cancellation is only allowed before scheduled departure time</li>
                                        <li>• After departure time, no refund will be issued</li>
                                        <li>• Refund will be processed within 5-7 business days</li>
                                    </ul>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button type="submit" className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                                        Cancel Booking
                                    </button>
                                    <Link href="/" className="btn-secondary flex-1 text-center">
                                        Go Back
                                    </Link>
                                </div>
                            </form>
                        </div>

                        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            <h3 className="font-bold text-lg mb-3 text-gray-800 dark:text-white">Need Help?</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                If you're having trouble cancelling your booking or have questions about our refund policy, please contact us:
                            </p>
                            <div className="space-y-2 text-gray-600 dark:text-gray-400">
                                <p>📞 Phone: +91 123 456 7890</p>
                                <p>📧 Email: support@cabride.com</p>
                                <p>⏰ Available: 24/7</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
