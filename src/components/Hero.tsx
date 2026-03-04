'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PatientModal from './PatientModal';
import PraticienModal from './PraticienModal';

const Hero = () => {
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isPraticienModalOpen, setIsPraticienModalOpen] = useState(false);

  return (
    <section id="presentation" className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f5f8fb 40%, #e8f0f7 70%, #d4e3f0 100%)'
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left z-10"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-kinee-navy leading-tight mb-6">
              Par les <span className="text-kinee-lightblue">kinés</span>,
              <br />
              pour les <span className="text-kinee-lightblue">patients</span>
            </h1>
            
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants en 
              activité physique adaptée (EAPA), inspirés par vous pour des soins qui vous ressemblent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => setIsPatientModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#a8c5d8] hover:bg-[#8fb5cc] text-kinee-navy px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-sm"
              >
                Je suis patient
              </button>
              
              <button
                onClick={() => setIsPraticienModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-kinee-navy text-white px-8 py-4 rounded-full font-medium hover:bg-[#152d47] transition-all duration-300 shadow-sm relative z-20"
              >
                Je suis praticien
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <img 
              src="/images/9b73cf06976fb85fba93b31f601a1ded85bf94d2.png" 
              alt="Kinésithérapeutes professionnels"
              className="w-[170%] max-w-none h-auto object-contain relative z-10"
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
