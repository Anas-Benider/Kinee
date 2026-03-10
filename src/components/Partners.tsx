'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PartenaireModal from './PartenaireModal';

const Partners = () => {
  const [isPartenaireModalOpen, setIsPartenaireModalOpen] = useState(false);

  return (
    <section
      id="partenaires"
      className="py-20"
      style={{ background: 'linear-gradient(180deg, #f8f9fb 0%, #ffffff 100%)' }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h2
            style={{
              fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
              fontWeight: 700,
              fontSize: '2.25rem',
              color: '#435572',
              marginBottom: '16px',
            }}
          >
            Nos partenaires
          </h2>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 400,
              fontSize: '1rem',
              color: '#8e9fb9',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: '1.6',
            }}
          >
            Rejoignez notre réseau de partenaires et contribuez à offrir des soins de
            kinésithérapie de qualité optimale.<br />
            Ensemble, nous pouvons faire une différence.
          </p>
        </motion.div>

        {/* Partner logos image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center mb-14"
        >
          <img
            src="/images/partenaire.png"
            alt="Nos partenaires"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button
            onClick={() => setIsPartenaireModalOpen(true)}
            style={{
              background: 'linear-gradient(90deg, #94AFB6 12%, #435572 85%)',
              color: '#fff',
              width: '210px',
              height: '50px',
              padding: '0',
              borderRadius: '24px',
              fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              border: 'none',
              cursor: 'pointer',
            }}
            className="transition-all duration-300 hover:opacity-90"
          >
            Collaborons
          </button>
        </motion.div>
      </div>

      <PartenaireModal
        isOpen={isPartenaireModalOpen}
        onClose={() => setIsPartenaireModalOpen(false)}
      />
    </section>
  );
};

export default Partners;
