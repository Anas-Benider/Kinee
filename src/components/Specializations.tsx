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
          className="text-3xl md:text-4xl font-bold text-kinee-navy mb-12"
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
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-gray-600 leading-relaxed">
              kinee est un ensemble de centres de kinésithérapie offrant des soins de qualité 
              dès l'accueil dans un environnement agréable et bien équipé.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              Notre engagement comprend un accompagnement bienveillant dès l'accueil, 
              l'expertise d'une équipe professionnelle, des soins personnalisés adaptés 
              à vos besoins et votre progression, et des outils performants avec plusieurs 
              plateaux techniques.
            </p>
          </motion.div>
        </div>

        {/* Specializations Tags - Horizontal scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            {specializations.map((spec, index) => (
              <motion.button
                key={spec}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-3 rounded-full bg-[#8a9fb4] text-white font-medium text-sm hover:bg-[#7a8fa4] transition-colors"
              >
                {spec}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Specializations;
