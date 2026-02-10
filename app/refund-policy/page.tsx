import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RefundPolicyPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto glass-card p-8 md:p-12">
                        <h1 className="mb-8">Refund <span className="gradient-text">Policy</span></h1>

                        <div className="space-y-6 text-gray-600 dark:text-gray-400">
                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Cancellation and Refund</h2>
                                <p className="mb-4">We understand that plans can change. Here's our refund policy:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li><strong>Before Departure:</strong> Full refund of booking amount if cancelled before scheduled departure time</li>
                                    <li><strong>After Departure:</strong> No refund will be issued for no-shows or cancellations after departure time</li>
                                    <li><strong>Service Unavailability:</strong> Full refund if we cannot provide the service due to unavailability</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Refund Process</h2>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Refunds will be processed within 5-7 business days</li>
                                    <li>Amount will be credited to the original payment method</li>
                                    <li>You will receive a confirmation email once refund is processed</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Vehicle Breakdown</h2>
                                <p>If the vehicle breaks down during the journey:</p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li>We will attempt to provide a replacement vehicle based on availability and distance</li>
                                    <li>If replacement is not possible, partial or full refund will be issued</li>
                                    <li>Terms and conditions apply</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Contact for Refunds</h2>
                                <p>For refund requests or queries, please contact:</p>
                                <ul className="list-none pl-0 space-y-2 mt-2">
                                    <li>📧 Email: refunds@cabride.com</li>
                                    <li>📞 Phone: +91 123 456 7890</li>
                                    <li>⏰ Support Hours: 24/7</li>
                                </ul>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
