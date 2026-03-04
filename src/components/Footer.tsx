'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Présentation', href: '#presentation' },
      { label: 'Nos équipements', href: '#equipements' },
      { label: 'Nos partenaires', href: '#partenaires' },
      { label: 'Nous retrouver', href: '#contact' },
    ],
    services: [
      { label: 'Kinésithérapie', href: '#' },
      { label: 'Rééducation', href: '#' },
      { label: 'Sport', href: '#' },
      { label: 'Pédiatrie', href: '#' },
    ],
    legal: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'Politique de confidentialité', href: '/confidentialite' },
      { label: 'CGU', href: '/cgu' },
    ],
  };

  return (
    <footer className="bg-kinee-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center mb-6">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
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
              <span className="ml-2 text-2xl font-bold">kinee</span>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants 
              en activité physique adaptée (EAPA).
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-kinee-lightblue transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-kinee-lightblue transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-kinee-lightblue transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-lg mb-6">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Nos services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-kinee-lightblue flex-shrink-0 mt-0.5" />
                <div className="text-blue-200 text-sm">
                  <p>34 Boulevard Paul Montel</p>
                  <p>06200 Nice</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-kinee-lightblue flex-shrink-0" />
                <a
                  href="tel:+33483660303"
                  className="text-blue-200 hover:text-white transition-colors text-sm"
                >
                  +33 4 83 66 03 03
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-kinee-lightblue flex-shrink-0" />
                <a
                  href="mailto:contact@kinee.fr"
                  className="text-blue-200 hover:text-white transition-colors text-sm"
                >
                  contact@kinee.fr
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-200 text-sm">
              © Copyright Kinee {currentYear}. All Rights Reserved
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-blue-200 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
