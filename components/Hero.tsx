'use client';

import Link from 'next/link';
import { FiSearch, FiMapPin, FiCalendar } from 'react-icons/fi';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Content */}
            <div className="container-custom relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 mb-6 glass-card animate-fade-in">
                        <span className="text-sm font-semibold gradient-text">🚗 Cheapest Fare Ever</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="mb-6 animate-slide-in-left">
                        <span className="gradient-text">One Way Journey,</span>
                        <br />
                        <span className="text-gray-800 dark:text-white">One Way Fare</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-in-right">
                        No more double payment for one-sided trips! Connect with cars returning empty and save up to 50% on your journey.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
                        <Link href="/search" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
                            <FiSearch size={20} />
                            Search Rides Now
                        </Link>
                        <Link href="/how-it-works" className="btn-secondary text-lg px-8 py-4">
                            How It Works
                        </Link>
                    </div>

                    {/* Quick Search Card */}
                    <div className="glass-card p-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Quick Search</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="relative">
                                <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600" size={20} />
                                <input
                                    type="text"
                                    placeholder="Pickup Location"
                                    className="pl-10 w-full"
                                />
                            </div>
                            <div className="relative">
                                <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-600" size={20} />
                                <input
                                    type="text"
                                    placeholder="Drop Location"
                                    className="pl-10 w-full"
                                />
                            </div>
                            <div className="relative">
                                <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-600" size={20} />
                                <input
                                    type="date"
                                    className="pl-10 w-full"
                                />
                            </div>
                        </div>
                        <Link href="/search" className="btn-primary w-full mt-6 text-lg">
                            Find Your Ride
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
                        <div className="text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            <div className="text-4xl font-bold gradient-text mb-2">50%</div>
                            <div className="text-gray-600 dark:text-gray-400">Save on Fares</div>
                        </div>
                        <div className="text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
                            <div className="text-4xl font-bold gradient-text mb-2">1000+</div>
                            <div className="text-gray-600 dark:text-gray-400">Daily Rides</div>
                        </div>
                        <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
                            <div className="text-4xl font-bold gradient-text mb-2">100%</div>
                            <div className="text-gray-600 dark:text-gray-400">Verified Drivers</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-gradient-primary rounded-full"></div>
                </div>
            </div>
        </section>
    );
}
