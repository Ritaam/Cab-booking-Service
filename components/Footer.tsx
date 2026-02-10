import Link from 'next/link';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Information */}
                    <div>
                        <h3 className="text-white font-bold text-xl mb-6">Information</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about" className="hover:text-blue-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/how-it-works" className="hover:text-blue-400 transition-colors">
                                    How It Works
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-xl mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/terms" className="hover:text-blue-400 transition-colors">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link href="/refund-policy" className="hover:text-blue-400 transition-colors">
                                    Refund Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/cancel-booking" className="hover:text-blue-400 transition-colors">
                                    Cancel Booking
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h3 className="text-white font-bold text-xl mb-6">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <FiMapPin className="flex-shrink-0 mt-1 text-blue-400" size={18} />
                                <span>Your City, Your State - 700000</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <FiPhone className="flex-shrink-0 text-blue-400" size={18} />
                                <a href="tel:+911234567890" className="hover:text-blue-400 transition-colors">
                                    +91 123 456 7890
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <FiMail className="flex-shrink-0 text-blue-400" size={18} />
                                <a href="mailto:info@cabride.com" className="hover:text-blue-400 transition-colors">
                                    info@cabride.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Attach My Car */}
                    <div>
                        <h3 className="text-white font-bold text-xl mb-6">Attach My Car</h3>
                        <div className="space-y-3 mb-6">
                            <Link
                                href="/agency-registration"
                                className="block px-4 py-2 bg-gradient-primary text-white rounded-lg text-center font-semibold hover:shadow-lg transition-all"
                            >
                                Travel Agent
                            </Link>
                            <Link
                                href="/driver-registration"
                                className="block px-4 py-2 bg-white text-blue-600 rounded-lg text-center font-semibold hover:shadow-lg transition-all"
                            >
                                Individual Driver
                            </Link>
                        </div>

                        {/* Social Media */}
                        <div className="flex gap-4">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                                aria-label="Facebook"
                            >
                                <FiFacebook size={20} className="text-white" />
                            </a>
                            <a
                                href="https://wa.me/1234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp size={20} className="text-white" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                                aria-label="Twitter"
                            >
                                <FiTwitter size={20} className="text-white" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                                aria-label="Instagram"
                            >
                                <FiInstagram size={20} className="text-white" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container-custom py-6">
                    <div className="text-center text-gray-400 text-sm">
                        <p>© {new Date().getFullYear()} CabRide. All rights reserved. | Built with ❤️ for affordable travel</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
