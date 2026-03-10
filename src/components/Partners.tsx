"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PartenaireModal from "./PartenaireModal";
import { Button } from "./ui/button";

const partnerLogos = [
  "697c741b517017c845888ea0_logo_ASA 1.png",
  "697c741b517017c845888ea3_logo_BTL 1.png",
  "697c741b517017c845888ea4_logo_Mazet 1.png",
  "697c741b517017c845888ea6_Doctolib_Logo.png",
  "697c741b517017c845888ea8_Logo_LPG 2.png",
  "697c741b517017c845888ea9_Logo_STORMZ 1.png",
  "697c741b517017c845888eaa_logo_Chattanooga 1.png",
];

const marqueeLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

const Partners = () => {
  const [isPartenaireModalOpen, setIsPartenaireModalOpen] = useState(false);

  return (
    <section
      id="partenaires"
      className="bg-[linear-gradient(180deg,#f8f9fb_0%,#ffffff_100%)] py-20"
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
          <h2 className="mb-4 [font-family:'Schibsted_Grotesk',system-ui,sans-serif] text-[64px] font-bold text-[#435572]">
            Nos partenaires
          </h2>
          <p className="mx-auto max-w-[1000px] [font-family:'Montserrat',sans-serif] text-[1rem] font-normal leading-[1.6] text-[#8e9fb9]">
            Rejoignez notre réseau de partenaires et contribuez à offrir des
            soins de kinésithérapie de qualité optimale. Ensemble, nous pouvons
            faire une différence.
          </p>
        </motion.div>

        {/* Partner logos marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-14 overflow-hidden"
        >
          <motion.div
            className="flex w-max items-center gap-6"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex h-[110px] w-[220px] flex-shrink-0 items-center justify-center rounded-2xl border border-[#dfe6ef] bg-white/90 px-6 shadow-[0_8px_22px_rgba(67,85,114,0.08)]"
              >
                <img
                  src={`/partenaires/${logo}`}
                  alt={`Partenaire ${index + 1}`}
                  className="max-h-[64px] w-full object-contain"
                />
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            type="button"
            variant="gradient"
            onClick={() => setIsPartenaireModalOpen(true)}
            className="shadow-[0_2px_8px_rgba(67,85,114,0.2)] hover:opacity-90"
          >
            Collaborons
          </Button>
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
