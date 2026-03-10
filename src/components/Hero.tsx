'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PatientModal from './PatientModal';
import PraticienModal from './PraticienModal';

const Hero = () => {
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isPraticienModalOpen, setIsPraticienModalOpen] = useState(false);

  return (
    <section id="presentation" className="relative overflow-hidden" style={{ height: '100vh' }}>
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, #ffffff 0%, #ffffff 44%, #8E9FB9 100%)'
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20" style={{ height: '100%' }}>
        <div className="grid lg:grid-cols-2 gap-12 items-start" style={{ height: '100%' }}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left hero-content-left"
            style={{ position: 'relative', zIndex: 20 }}
          >
            <h1
              className="hero-title mb-6"
              style={{ color: '#435572', marginTop: '40px' }}
            >
              Par les <span style={{ color: '#8E9FB9' }}>kinés</span><span style={{ fontWeight: 400, fontStyle: 'normal', fontFamily: 'Schibsted Grotesk', fontSize: '1.5em', lineHeight: 0 }}>,</span><br />
              pour les <span style={{ position: 'relative', display: 'inline-block', color: '#435572' }}>
                patient
                <img
                  src="/images/Frame 2147224526.png"
                  alt="Decoration"
                  style={{ position: 'absolute', top: '20px', left: '100%', marginLeft: '8px', width: '35px', height: '36.05px' }}
                />
              </span>
            </h1>
           
            <p
              className="hero-subtitle mb-8"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: '14px', lineHeight: '20px', color: '#8E9FB9', marginTop: '-16px' }}
            >
              Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants en activité physique adaptée (EAPA),<br />
              inspirés par vous pour des soins qui vous ressemblent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-6">
              <button
                onClick={() => setIsPatientModalOpen(true)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#94AFB6',
                  color: '#fff',
                  width: '244px',
                  height: '50px',
                  borderRadius: '24px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: '0 2px 8px rgba(67,85,114,0.08)',
                  borderTop: '1px solid #182232',
                  borderBottom: '3px solid #182232',
                  borderLeft: '2px solid #182232',
                  borderRight: '2px solid #182232',
                  fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                }}
                className="transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '24px',
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
                    opacity: 0.12,
                    pointerEvents: 'none',
                  }}
                />
                <span style={{ position: 'relative' }}>Je suis patient</span>
              </button>
              <button
                onClick={() => setIsPraticienModalOpen(true)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: '#435572',
                  color: '#fff',
                  width: '244px',
                  height: '50px',
                  borderRadius: '24px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: '0 2px 8px rgba(67,85,114,0.08)',
                  borderTop: '1px solid #182232',
                  borderBottom: '3px solid #182232',
                  borderLeft: '2px solid #182232',
                  borderRight: '2px solid #182232',
                  fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                }}
                className="transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '24px',
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
                    opacity: 0.12,
                    pointerEvents: 'none',
                  }}
                />
                <span style={{ position: 'relative' }}>Je suis praticien</span>
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-end items-end"
            style={{ height: '100%', minHeight: '80vh' }}
          >
            <img
              src="/images/9b73cf06976fb85fba93b31f601a1ded85bf94d2.png"
              alt="Kinésithérapeutes professionnels"
              className="max-w-none relative"
              style={{
                zIndex: 10,
                height: '90vh',
                width: 'auto',
                maxWidth: 'none',
                position: 'absolute',
                bottom: 0,
                right: '-8vw',
                objectFit: 'contain',
                objectPosition: 'bottom right',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Patient Modal */}
      <PatientModal 
        isOpen={isPatientModalOpen} 
        onClose={() => setIsPatientModalOpen(false)} 
      />

      {/* Praticien Modal */}
      <PraticienModal 
        isOpen={isPraticienModalOpen} 
        onClose={() => setIsPraticienModalOpen(false)} 
      />
    </section>
  );
};

export default Hero;
