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
    <section
      id="presentation"
      className="relative overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, #ffffff 0%, #ffffff 44%, #8E9FB9 100%)",
        }}
      />

      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-56"
        style={{ height: "100%" }}
      >
        <div
          className="grid lg:grid-cols-2 gap-12 items-start"
          style={{ height: "100%" }}
        >
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left hero-content-left"
            style={{ position: "relative", zIndex: 20 }}
          >
            <h1
              className="hero-title mb-6"
              style={{ color: "#435572", marginTop: "40px" }}
            >
              Par les <span style={{ color: "#8E9FB9" }}>kinés</span>
              <span
                style={{
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontFamily: "Schibsted Grotesk",
                  fontSize: "1.5em",
                  lineHeight: 0,
                }}
              >
                ,
              </span>
              <br />
              pour les{" "}
              <span
                style={{
                  position: "relative",
                  display: "inline-block",
                  color: "#435572",
                }}
              >
                patient
                <img
                  src="/images/Frame 2147224526.png"
                  alt="Decoration"
                  style={{
                    position: "absolute",
                    top: "20px",
                    left: "100%",
                    marginLeft: "8px",
                    width: "35px",
                    height: "36.05px",
                  }}
                />
              </span>
            </h1>

            <p
              className="hero-subtitle mb-8"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: "20px",
                color: "#8E9FB9",
                marginTop: "-16px",
              }}
            >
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
            className="relative flex justify-end items-end"
            style={{ height: "100%", minHeight: "80vh" }}
          >
            <img
              src="/images/9b73cf06976fb85fba93b31f601a1ded85bf94d2.png"
              alt="Kinésithérapeutes professionnels"
              className="max-w-none relative"
              style={{
                zIndex: 10,
                height: "90vh",
                width: "auto",
                maxWidth: "none",
                position: "absolute",
                bottom: 0,
                right: "-8vw",
                objectFit: "contain",
                objectPosition: "bottom right",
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
