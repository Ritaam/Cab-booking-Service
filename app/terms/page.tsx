import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto glass-card p-8 md:p-12">
                        <h1 className="mb-8">Terms & <span className="gradient-text">Conditions</span></h1>

                        <div className="space-y-6 text-gray-600 dark:text-gray-400">
                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">1. Acceptance of Terms</h2>
                                <p>By accessing and using CabRide's services, you accept and agree to be bound by the terms and provision of this agreement.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">2. Booking and Payment</h2>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Minimum booking amount is 5% to 15% of the total fare</li>
                                    <li>Remaining amount must be paid in cash to the driver</li>
                                    <li>All prices are subject to change based on availability</li>
                                    <li>One-way toll tax is applicable and must be paid by the passenger</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">3. Cancellation Policy</h2>
                                <p>Cancellations are allowed before the scheduled departure time. After departure time, bookings will be treated as no-show and no refund will be issued.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">4. Service Area</h2>
                                <p>We provide only intercity cab services with a minimum distance of 40 km. Local services are not available.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">5. Driver and Vehicle</h2>
                                <p>All drivers and travel agencies are registered with valid documents. We verify all service providers to ensure safety and reliability.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">6. Liability</h2>
                                <p>CabRide acts as a platform connecting passengers with drivers. We are not liable for any incidents during the journey. However, we ensure all drivers are verified and registered.</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">7. Contact</h2>
                                <p>For any questions regarding these terms, please contact us at info@cabride.com or call +91 123 456 7890.</p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
