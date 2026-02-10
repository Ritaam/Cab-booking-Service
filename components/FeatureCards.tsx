'use client';

import { FiDollarSign, FiShield, FiTrendingDown } from 'react-icons/fi';

export default function FeatureCards() {
    const features = [
        {
            icon: <FiDollarSign size={40} />,
            title: 'Pick your lift at low prices',
            description: 'We guarantee you the lowest fare cab service. Forget up-down cab fare and save up to 50% on every journey.',
            color: 'from-blue-500 to-cyan-500',
        },
        {
            icon: <FiShield size={40} />,
            title: 'Trust is the matter!',
            description: 'All drivers and car agencies are registered with us, providing reliable, safe, transparent, and trusted cabs for every occasion.',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: <FiTrendingDown size={40} />,
            title: 'One way journey, one way fare',
            description: 'Select any pick and drop location and save 50%. Taxi providers are ready for one-way fare as they get another customer for return.',
            color: 'from-indigo-500 to-blue-500',
        },
    ];

    return (
        <section className="section-padding bg-gray-50 dark:bg-gray-900">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="mb-4 animate-fade-in">
                        Why Choose <span className="gradient-text">CabRide</span>?
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Experience the future of affordable and trustworthy cab booking
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 text-center group animate-fade-in"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div
                                className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                            >
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
