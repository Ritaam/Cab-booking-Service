'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX, FiPhone, FiMail } from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-gray-200/20">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <FaCar className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-bold gradient-text">CabRide</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact Us
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              How It Works
            </Link>
            <Link href="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Login
            </Link>
            <Link href="/booking" className="btn-primary text-sm">
              Book Enquiry
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <Link
                href="/about"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                Contact Us
              </Link>
              <Link
                href="/how-it-works"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                How It Works
              </Link>
              <Link
                href="/login"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                Login
              </Link>
              <Link
                href="/driver-registration"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                Driver Registration
              </Link>
              <Link
                href="/agency-registration"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={toggleMenu}
              >
                Agency Registration
              </Link>
              <Link href="/booking" className="btn-primary text-center" onClick={toggleMenu}>
                Book Enquiry
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
