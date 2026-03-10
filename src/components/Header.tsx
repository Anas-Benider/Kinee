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
        background: 'linear-gradient(90deg, #8E9FB9 0%, #435572 75%, #B0B9BC 100%)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
      }}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: 'clamp(1280px, 88vw, 1760px)' }}>
        <div className="relative flex items-center justify-between">
          {/* Logo — coin gauche */}
          <Link href="/" className="flex items-center" aria-label="Kinee - accueil">
            <img src="/images/Logo (1).png" alt="kinee" className="w-[92px] h-auto object-contain" />
          </Link>

          {/* Desktop Navigation — centré absolument */}
          <nav className="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 text-white"
                style={{
                  fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
                  fontWeight: idx === 0 ? 800 : 500,
                  fontSize: '16px',
                }}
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
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #94AFB6 12%, #435572 85%)',
                marginLeft: '40px',
                color: '#fff',
                width: '186px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                borderRadius: '24px',
                boxShadow: '0 2px 8px rgba(67,85,114,0.2)',
                borderTop: '1px solid #182232',
                borderBottom: '3px solid #182232',
                borderLeft: '2px solid #182232',
                borderRight: '2px solid #182232',
              }}
            >
              <span style={{
                position: 'absolute', inset: 0,
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
                opacity: 0.12, pointerEvents: 'none',
              }} />
              <span style={{ position: 'relative' }}>Prendre un RDV</span>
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
