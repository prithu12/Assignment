import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex items-center space-x-2">
              <img 
                src="/Group.png" 
                alt="Company Logo" 
                className="h-8 w-8 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight">COMPANY</span>
                <span className="text-xs text-gray-500 -mt-1">business tagline</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#" className="text-base font-medium text-pink-600">Home</a>
              <a href="#" className="text-base font-medium text-gray-600 hover:text-pink-600 transition">About Us</a>
              <a href="#" className="text-base font-medium text-gray-600 hover:text-pink-600 transition">Our Services</a>
              <a href="#" className="text-base font-medium text-gray-600 hover:text-pink-600 transition">Pricing</a>
              <a href="#" className="text-base font-medium text-gray-600 hover:text-pink-600 transition">FAQ</a>
            </nav>

            {/* CTA Button (Desktop) */}
            <a href="#" className="hidden lg:inline-block bg-[#FF2D55] text-white font-semibold py-3 px-6 rounded-full btn-shadow hover:bg-opacity-90 transition">
              Get A Quote
            </a>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden focus:outline-none"
            >
              <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transform ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden transition-transform duration-300 ease-in-out`}
        onClick={(e) => e.target === e.currentTarget && closeMobileMenu()}
      >
        <div className="absolute top-0 right-0 h-full w-4/5 max-w-sm bg-pink-50 shadow-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            {/* Mobile Menu Logo */}
            <a href="/" className="flex items-center space-x-2">
              <img 
                src="/Group.png" 
                alt="Company Logo" 
                className="h-8 w-8 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight">COMPANY</span>
                <span className="text-xs text-gray-500 -mt-1">business tagline</span>
              </div>
            </a>
            <button 
              onClick={closeMobileMenu}
              className="focus:outline-none"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <nav className="flex flex-col space-y-6">
            <a href="#" className="flex items-center space-x-3 text-lg font-semibold text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Home</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>About Us</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Our Services</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 8v5a2 2 0 002 2h6" />
              </svg>
              <span>Pricing</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>FAQ</span>
            </a>
          </nav>
          
          <a href="#" className="absolute bottom-8 left-6 right-6 block text-center bg-[#FF2D55] text-white font-semibold py-4 px-6 rounded-full btn-shadow hover:bg-opacity-90 transition">
            CONTACT US
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;