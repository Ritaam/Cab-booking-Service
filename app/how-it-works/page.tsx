import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HowItWorksPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16 animate-fade-in">
                            <h1 className="mb-6">
                                How It <span className="gradient-text">Works</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Book your one-way cab in 3 simple steps
                            </p>
                        </div>

                        {/* For Passengers */}
                        <div className="mb-16">
                            <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">For Passengers</h2>

                            <div className="space-y-8">
                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.1s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        1
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Search Your Route</h3>
                                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                                            Enter your pickup and drop locations along with your travel date. Our system will show you all available one-way cabs for your route.
                                        </p>
                                        <Link href="/search" className="text-blue-600 hover:underline font-semibold">
                                            Search Rides →
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.2s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        2
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Choose Your Ride</h3>
                                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                                            Browse through available rides, compare prices, check driver ratings, and select the one that best fits your needs. If no rides are available, submit an enquiry and we'll find one for you.
                                        </p>
                                        <Link href="/booking" className="text-blue-600 hover:underline font-semibold">
                                            Book Enquiry →
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.3s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        3
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Book & Travel</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Pay a small booking amount (5-15% of fare) online. Pay the remaining amount in cash to the driver. Enjoy your journey and save up to 50% on your travel costs!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* For Drivers */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">For Drivers & Agencies</h2>

                            <div className="space-y-8">
                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.4s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        1
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Register with Us</h3>
                                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                                            Sign up as an individual driver or travel agency. Provide your vehicle details and necessary documents for verification.
                                        </p>
                                        <div className="flex gap-4">
                                            <Link href="/driver-registration" className="text-blue-600 hover:underline font-semibold">
                                                Driver Registration →
                                            </Link>
                                            <Link href="/agency-registration" className="text-blue-600 hover:underline font-semibold">
                                                Agency Registration →
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.5s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        2
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">List Your Return Trips</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            After dropping a customer, list your return trip on our platform. Set your price and availability, and we'll connect you with passengers heading your way.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start animate-fade-in" style={{ animationDelay: '0.6s' }}>
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                        3
                                    </div>
                                    <div className="glass-card p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Earn More</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Turn your empty return trips into earnings! Get paid for journeys that would otherwise be unprofitable. Maximize your income and reduce fuel waste.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
