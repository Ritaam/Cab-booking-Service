'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiMail, FiLock } from 'react-icons/fi';

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Login attempt:', formData);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900 flex items-center">
                <div className="container-custom">
                    <div className="max-w-md mx-auto">
                        <div className="text-center mb-8 animate-fade-in">
                            <h1 className="mb-4">
                                Welcome <span className="gradient-text">Back</span>
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                Login to access your account
                            </p>
                        </div>

                        <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <FiMail className="inline mr-2" />
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <FiLock className="inline mr-2" />
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                        placeholder="Enter your password"
                                    />
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                        <input type="checkbox" className="w-4 h-4" />
                                        Remember me
                                    </label>
                                    <Link href="#" className="text-blue-600 hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>

                                <button type="submit" className="btn-primary w-full">
                                    Login
                                </button>
                            </form>

                            <div className="mt-6 text-center text-gray-600 dark:text-gray-400">
                                Don't have an account?{' '}
                                <Link href="/driver-registration" className="text-blue-600 hover:underline font-semibold">
                                    Register as Driver
                                </Link>
                                {' or '}
                                <Link href="/agency-registration" className="text-blue-600 hover:underline font-semibold">
                                    Agency
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
