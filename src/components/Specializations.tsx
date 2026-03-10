"use client";

import { motion } from "framer-motion";

const specializations = [
  "cardiologie",
  "Pédiatrie",
  "Pneumologie",
  "Orthopédie",
  "Vestibulaire",
  "Dos",
  "Traumatologie",
  "Sport",
  "Oncologie",
  "Neurologie",
  "Gériatrie",
];

const loopSpecializations = [
  ...specializations,
  ...specializations,
  ...specializations,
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
          className="mb-12 text-3xl font-bold text-kinee-navy [font-family:'Schibsted_Grotesk',system-ui,sans-serif] md:text-4xl"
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
                className="h-[340px] w-full object-cover"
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
            <p className="[font-family:'Montserrat',sans-serif] text-[20px] font-medium leading-[30px] tracking-normal text-[#8E9FB9]">
              kinee est un ensemble de centres de kinésithérapie offrant des
              soins de qualité dès l'accueil dans un environnement agréable et
              bien équipé.
            </p>

            <p className="[font-family:'Montserrat',sans-serif] text-[20px] font-medium leading-[30px] tracking-normal text-[#8E9FB9]">
              Notre engagement comprend un accompagnement bienveillant dès
              l'accueil, l'expertise d'une équipe professionnelle, des soins
              personnalisés adaptés à vos besoins et votre progression, et des
              outils performants avec plusieurs plateaux techniques.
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
        className="mt-12 overflow-hidden"
      >
        <motion.div
          className="flex h-[72px] w-max flex-row items-center gap-[10px] px-16"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity }}
        >
          {loopSpecializations.map((spec, index) => (
            <button
              key={`${spec}-${index}`}
              className="relative inline-flex h-[56px] w-auto flex-shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-[45px] border border-[#8E9FB9] bg-[linear-gradient(90deg,rgba(67,85,114,0.5)_0%,rgba(176,185,188,0.4)_100%)] px-[65px] py-[20px] [font-family:'Montserrat',system-ui,sans-serif] text-[18px] font-semibold leading-5 text-white hover:brightness-95 after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:opacity-10 after:z-[-1] after:[background-image:url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27300%27%3E%3Cfilter id=%27noise%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27300%27 height=%27300%27 filter=%27url(%23noise)%27 opacity=%271%27/%3E%3C/svg%3E')]"
            >
              <span className="relative">{spec}</span>
            </button>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Specializations;
