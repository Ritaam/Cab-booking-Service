import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiTarget, FiHeart, FiAward } from 'react-icons/fi';

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16 animate-fade-in">
                            <h1 className="mb-6">
                                About <span className="gradient-text">CabRide</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Revolutionizing intercity travel with affordable one-way cab bookings
                            </p>
                        </div>

                        <div className="glass-card p-8 md:p-12 mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Our Story</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                CabRide was born from a simple observation: thousands of cars travel between cities every day, and most return empty after dropping passengers. This inefficiency meant customers paid double for one-way trips, and drivers wasted fuel on empty returns.
                            </p>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                                We created CabRide to solve this problem. By connecting passengers who need one-way trips with cars that are returning empty, we've created a win-win solution that saves money, reduces environmental impact, and maximizes efficiency.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4">
                                    <FiTarget className="text-white text-2xl" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">Our Mission</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    To make intercity travel affordable and accessible for everyone through innovative ride-sharing solutions.
                                </p>
                            </div>

                            <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4">
                                    <FiHeart className="text-white text-2xl" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">Our Vision</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    A future where every journey is optimized, affordable, and environmentally sustainable.
                                </p>
                            </div>

                            <div className="glass-card p-8 text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full mb-4">
                                    <FiAward className="text-white text-2xl" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">Our Values</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Trust, transparency, and customer satisfaction drive everything we do.
                                </p>
                            </div>
                        </div>

                        <div className="glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Why Choose Us?</h2>
                            <ul className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
                                <li className="flex items-start gap-3">
                                    <span className="text-green-500 text-2xl">✓</span>
                                    <span><strong>Save 50%:</strong> Pay only for your one-way journey, not the return trip</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-500 text-2xl">✓</span>
                                    <span><strong>Verified Drivers:</strong> All drivers and agencies are registered and verified for your safety</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-500 text-2xl">✓</span>
                                    <span><strong>Transparent Pricing:</strong> No hidden charges, all costs displayed upfront</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-500 text-2xl">✓</span>
                                    <span><strong>24/7 Support:</strong> We're always here to help with any questions or concerns</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-500 text-2xl">✓</span>
                                    <span><strong>Eco-Friendly:</strong> Reduce carbon footprint by utilizing empty return trips</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
