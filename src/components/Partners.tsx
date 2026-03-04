'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PartenaireModal from './PartenaireModal';

const partners = [
  { name: 'STORZ MEDICAL', logo: null },
  { name: 'Doctolib', logo: null },
  { name: 'CHATTANOOGA', logo: null },
  { name: 'LPG', logo: null },
  { name: 'SALTER', logo: null },
  { name: 'GLOBUS', logo: null },
  { name: 'BTL', logo: null },
  { name: 'KINEQUANTUM', logo: null },
  { name: 'ASA LASER', logo: null },
  { name: 'MAZET', logo: null },
  { name: 'FERROX', logo: null },
];

const Partners = () => {
  const [isPartenaireModalOpen, setIsPartenaireModalOpen] = useState(false);

  return (
    <section id="partenaires" className="py-20 bg-kinee-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Nos partenaires</h2>
          <p className="section-subtitle">
            Rejoignez notre réseau de partenaires et contribuez à offrir des soins de 
            kinésithérapie de qualité optimale. Ensemble, nous pouvons faire une différence.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center min-h-[100px]"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 w-auto grayscale hover:grayscale-0 transition-all"
                />
              ) : (
                <span className="font-bold text-kinee-navy text-lg text-center">
                  {partner.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <button
            onClick={() => setIsPartenaireModalOpen(true)}
            className="inline-flex items-center justify-center bg-kinee-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-kinee-navy transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Collaborons
          </button>
        </motion.div>
      </div>

      {/* Partenaire Modal */}
      <PartenaireModal 
        isOpen={isPartenaireModalOpen} 
        onClose={() => setIsPartenaireModalOpen(false)} 
      />
    </section>
  );
};

export default Partners;
