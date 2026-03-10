"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "./ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#presentation", label: "Présentation" },
    { href: "#equipements", label: "Nos équipements" },
    { href: "#partenaires", label: "Nos partenaires" },
    { href: "#contact", label: "Nous retrouver" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6"
      style={{
        background:
          "linear-gradient(90deg, #435572 0%, #435572 60%, #B0B9BC 100%)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
      }}
    >
      <div
        className="mx-auto px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: "clamp(1280px, 88vw, 1760px)" }}
      >
        <div className="relative flex items-center justify-between">
          {/* Logo — coin gauche */}
          <Link
            href="/"
            className="flex items-center"
            aria-label="Kinee - accueil"
          >
            <img
              src="/images/Logo (1).png"
              alt="kinee"
              className="w-[92px] h-auto object-contain"
            />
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
                  fontSize: "16px",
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
              className={buttonVariants({
                variant: "gradient",
                className: "ml-10 shadow-[0_2px_8px_rgba(67,85,114,0.2)]",
              })}
            >
              <span className="pointer-events-none absolute inset-0 opacity-10 [background-image:url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27300%27%3E%3Cfilter id=%27noise%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27300%27 height=%27300%27 filter=%27url(%23noise)%27 opacity=%271%27/%3E%3C/svg%3E')]" />
              <span className="relative">Prendre un RDV</span>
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
