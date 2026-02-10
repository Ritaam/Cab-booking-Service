'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiMapPin, FiCalendar, FiDollarSign, FiClock, FiUsers } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

interface Ride {
    id: number;
    from: string;
    to: string;
    date: string;
    time: string;
    price: number;
    vehicle: string;
    seats: number;
    driver: string;
    rating: number;
}

export default function SearchPage() {
    const [filters, setFilters] = useState({
        from: '',
        to: '',
        date: '',
    });

    // Mock data - in real app, this would come from API
    const mockRides: Ride[] = [
        {
            id: 1,
            from: 'Kolkata',
            to: 'Siliguri',
            date: '2026-02-15',
            time: '08:00 AM',
            price: 1500,
            vehicle: 'Sedan',
            seats: 3,
            driver: 'Rajesh Kumar',
            rating: 4.8,
        },
        {
            id: 2,
            from: 'Kolkata',
            to: 'Digha',
            date: '2026-02-15',
            time: '09:30 AM',
            price: 800,
            vehicle: 'SUV',
            seats: 5,
            driver: 'Amit Sharma',
            rating: 4.9,
        },
        {
            id: 3,
            from: 'Kolkata',
            to: 'Durgapur',
            date: '2026-02-15',
            time: '10:00 AM',
            price: 1200,
            vehicle: 'Sedan',
            seats: 2,
            driver: 'Suresh Patel',
            rating: 4.7,
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    {/* Search Header */}
                    <div className="mb-8 animate-fade-in">
                        <h1 className="mb-4">
                            Search <span className="gradient-text">Available Rides</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Find the perfect one-way ride at the best price
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Filters Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="glass-card p-6 sticky top-24 animate-fade-in">
                                <h3 className="font-bold text-lg mb-6 text-gray-800 dark:text-white">Filters</h3>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2 text-blue-600" />
                                            From
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Pickup location"
                                            value={filters.from}
                                            onChange={(e) => setFilters({ ...filters, from: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiMapPin className="inline mr-2 text-purple-600" />
                                            To
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Drop location"
                                            value={filters.to}
                                            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            <FiCalendar className="inline mr-2" />
                                            Date
                                        </label>
                                        <input
                                            type="date"
                                            value={filters.date}
                                            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                                        />
                                    </div>

                                    <button className="btn-primary w-full">
                                        Apply Filters
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Rides List */}
                        <div className="lg:col-span-3 space-y-6">
                            {mockRides.map((ride, index) => (
                                <div
                                    key={ride.id}
                                    className="glass-card p-6 hover:shadow-xl transition-all animate-fade-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex flex-col md:flex-row justify-between gap-6">
                                        {/* Left: Route Info */}
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="bg-gradient-primary p-3 rounded-lg">
                                                    <FaCar className="text-white text-2xl" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-xl text-gray-800 dark:text-white">
                                                        {ride.from} → {ride.to}
                                                    </h3>
                                                    <p className="text-gray-600 dark:text-gray-400">{ride.vehicle}</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                    <FiCalendar className="text-blue-600" />
                                                    <span>{new Date(ride.date).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                    <FiClock className="text-purple-600" />
                                                    <span>{ride.time}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                    <FiUsers className="text-green-600" />
                                                    <span>{ride.seats} seats available</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                    <span>⭐ {ride.rating}</span>
                                                    <span>{ride.driver}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right: Price & Action */}
                                        <div className="flex flex-col items-end justify-between">
                                            <div className="text-right">
                                                <div className="text-3xl font-bold gradient-text mb-1">
                                                    ₹{ride.price}
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">One-way fare</p>
                                                <p className="text-xs text-green-600 dark:text-green-400 font-semibold">
                                                    Save 50%
                                                </p>
                                            </div>
                                            <Link href="/booking" className="btn-primary">
                                                Book Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* No Results */}
                            {mockRides.length === 0 && (
                                <div className="glass-card p-12 text-center">
                                    <p className="text-xl text-gray-600 dark:text-gray-400">
                                        No rides found. Try adjusting your filters or{' '}
                                        <Link href="/booking" className="text-blue-600 hover:underline">
                                            book an enquiry
                                        </Link>
                                        .
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
