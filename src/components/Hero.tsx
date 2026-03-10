"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PatientModal from "./PatientModal";
import PraticienModal from "./PraticienModal";
import { Button } from "./ui/button";

const Hero = () => {
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isPraticienModalOpen, setIsPraticienModalOpen] = useState(false);

  return (
    <section id="presentation" className="relative h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_0%,#ffffff_44%,#8E9FB9_100%)]" />

      <div className="relative mx-auto h-full max-w-7xl px-4 pt-56 sm:px-6 lg:px-8">
        <div className="grid h-full items-start gap-12 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-20 text-center lg:text-left"
          >
            <h1 className="mb-6 mt-10 inline-block w-full max-w-[614px] whitespace-nowrap align-middle [font-family:'Schibsted_Grotesk','Inter',system-ui,sans-serif] text-[80px] font-bold leading-[1.14] tracking-[-0.06em] text-[#435572] antialiased max-[640px]:whitespace-normal">
              Par les <span className="text-[#8E9FB9]">kinés</span>
              <span className="[font-family:'Schibsted_Grotesk'] text-[1.5em] font-normal leading-none">
                ,
              </span>
              <br />
              pour les{" "}
              <span className="relative inline-block text-[#435572]">
                patient
                <img
                  src="/images/Frame 2147224526.png"
                  alt="Decoration"
                  className="absolute left-full top-5 ml-2 h-[36.05px] w-[35px]"
                />
              </span>
            </h1>

            <p className="-mt-4 mb-8 inline-block w-full max-w-[700px] align-middle [font-family:'Montserrat',sans-serif] text-[14px] font-bold leading-5 text-[#8E9FB9] max-[640px]:text-[12px] max-[640px]:leading-4">
              Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et
              enseignants en activité physique adaptée (EAPA), inspirés par vous
              pour des soins qui vous ressemblent.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsPatientModalOpen(true)}
                className="shrink-0"
              >
                Je suis patient
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => setIsPraticienModalOpen(true)}
                className="shrink-0"
              >
                Je suis praticien
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex h-full min-h-[80vh] items-end justify-end"
          >
            <img
              src="/images/9b73cf06976fb85fba93b31f601a1ded85bf94d2.png"
              alt="Kinésithérapeutes professionnels"
              className="absolute bottom-0 right-[-8vw] z-10 h-[90vh] w-auto max-w-none object-contain object-bottom"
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
