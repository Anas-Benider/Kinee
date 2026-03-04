'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#presentation', label: 'Présentation' },
    { href: '#equipements', label: 'Nos équipements' },
    { href: '#partenaires', label: 'Nos partenaires' },
    { href: '#contact', label: 'Nous retrouver' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-kinee-blue"
              >
                <path
                  d="M20 5C15 5 12 10 12 15C12 20 15 25 20 30C25 25 28 20 28 15C28 10 25 5 20 5Z"
                  fill="currentColor"
                  opacity="0.3"
                />
                <path
                  d="M8 20C8 25 12 32 20 38C28 32 32 25 32 20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="12" r="4" fill="currentColor" />
              </svg>
              <span className="ml-2 text-2xl font-bold text-kinee-navy">kinee</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-kinee-navy hover:text-kinee-lightblue transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/auth"
              className="text-kinee-navy hover:text-kinee-lightblue transition-colors duration-200 font-medium"
            >
              Se connecter
            </Link>
            <Link
              href="#rendez-vous"
              className="bg-kinee-lightblue text-white px-6 py-2.5 rounded-full font-medium hover:bg-kinee-blue transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Prendre un RDV
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-kinee-navy"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg py-4 animate-slide-up">
            <nav className="flex flex-col space-y-4 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-kinee-navy hover:text-kinee-lightblue transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/auth"
                className="text-kinee-navy hover:text-kinee-lightblue transition-colors duration-200 font-medium py-2 text-center border border-kinee-lightblue rounded-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Se connecter
              </Link>
              <Link
                href="#rendez-vous"
                className="bg-kinee-lightblue text-white px-6 py-3 rounded-full font-medium text-center hover:bg-kinee-blue transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Prendre un RDV
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
