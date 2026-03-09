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
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4"
      style={{
        background: 'linear-gradient(90deg, #2B3E52 0%, #8A9497 100%)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center justify-start">
            <Link href="/" className="flex items-center" aria-label="Kinee - accueil">
              <img src="/images/Logo (1).png" alt="kinee" className="w-[92px] h-auto object-contain" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${idx === 0 ? 'text-white font-bold' : 'text-white'}`}
                style={{ fontSize: '1rem' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="#rendez-vous"
              className="font-semibold"
              style={{
                background: 'linear-gradient(135deg, #94AFB6 12%, #435572 85%)',
                color: '#fff',
                width: '186px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                borderRadius: '24px',
                boxShadow: '0 2px 8px rgba(67,85,114,0.2)',
                border: 'none',
              }}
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
