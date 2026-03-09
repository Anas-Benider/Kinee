'use client';

import { motion } from 'framer-motion';

const specializations = [
  'cardiologie',
  'Pédiatrie',
  'Pneumologie',
  'Orthopédie',
  'Vestibulaire',
  'Dos',
  'Traumatologie',
  'Sport',
  'Oncologie',
  'Neurologie',
  'Gériatrie',
];

const Specializations = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-kinee-navy mb-12 specializations-title"
        >
          Nos spécialisations, adaptées à vos besoins
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-lg">
              <img
                src="/images/image.png"
                alt="Kinésithérapeute avec patient"
                style={{ width: '100%', height: '340px', objectFit: 'cover' }}
              />
            </div>
          </motion.div>

          {/* Right - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 pt-12"
          >
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '20px', lineHeight: '30px', letterSpacing: '0', color: '#8E9FB9' }}>
              kinee est un ensemble de centres de kinésithérapie offrant des soins de qualité
              dès l'accueil dans un environnement agréable et bien équipé.
            </p>

            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '20px', lineHeight: '30px', letterSpacing: '0', color: '#8E9FB9' }}>
              Notre engagement comprend un accompagnement bienveillant dès l'accueil,
              l'expertise d'une équipe professionnelle, des soins personnalisés adaptés
              à vos besoins et votre progression, et des outils performants avec plusieurs
              plateaux techniques.
            </p>
          </motion.div>
        </div>

      </div>

      {/* Specializations Tags - full-width horizontal scroll */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-12"
      >
        <div className="specializations-frame px-16">
          {specializations.map((spec, index) => (
            <motion.button
              key={spec}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="spec-tag flex-shrink-0"
            >
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
                  opacity: 0.1,
                  pointerEvents: 'none',
                }}
              />
              <span style={{ position: 'relative' }}>{spec}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Specializations;
