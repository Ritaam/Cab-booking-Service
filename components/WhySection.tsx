'use client';

import { FiCheckCircle } from 'react-icons/fi';

export default function WhySection() {
    return (
        <section className="section-padding">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="animate-slide-in-left">
                        <h2 className="mb-6">
                            Why <span className="gradient-text">CabRide</span>?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            There are thousands of cars traveling each day between cities. Among these, most cars after dropping customers to their destinations are returning back empty.
                        </p>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            <strong className="text-gray-800 dark:text-white">CabRide</strong> connects those cars to customers who wish to take that one-sided travel and will have to pay only for that one-sided journey.
                        </p>

                        <div className="glass-card p-6 mb-8">
                            <p className="text-2xl font-bold gradient-text text-center">
                                "NO Double Payment For One Sided Trip"
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <FiCheckCircle className="text-green-500 flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Save Up to 50%</h4>
                                    <p className="text-gray-600 dark:text-gray-400">Pay only for your one-way journey, not the return trip</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FiCheckCircle className="text-green-500 flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Verified Drivers</h4>
                                    <p className="text-gray-600 dark:text-gray-400">All drivers and agencies are registered and verified</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FiCheckCircle className="text-green-500 flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Eco-Friendly</h4>
                                    <p className="text-gray-600 dark:text-gray-400">Reduce empty car trips and help the environment</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative animate-slide-in-right">
                        <div className="glass-card p-8">
                            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                                <h3 className="text-3xl font-bold mb-6">How It Works</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                                            1
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Search Your Route</h4>
                                            <p className="text-blue-100 text-sm">Enter pickup and drop locations</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                                            2
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Choose Your Ride</h4>
                                            <p className="text-blue-100 text-sm">Select from available one-way cabs</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white text-blue-600 rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                                            3
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Book & Save</h4>
                                            <p className="text-blue-100 text-sm">Pay only for one-way and save 50%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
