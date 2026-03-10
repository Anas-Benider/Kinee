"use client";

import { motion } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  visitDate: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sage Nicodema",
    visitDate: "Visite en avril 2024",
    content:
      "Je suis suivie par Swane depuis maintenant 3 mois.\n\nC'est une personne formidable, très à l'écoute et très professionnelle. Le personnel de ce centre est sympathique.\n\nJe le recommande.",
  },
  {
    id: 2,
    name: "Jacques Sadry",
    visitDate: "Visite en avril 2024",
    content:
      "\"Félicitations !\n\nJe n'étais que de passage mais aucune différence n'a jamais été faite entre patients réguliers et moi. J'admire cette équipe jeune, compétente et polyglotte qui vous fait vous sentir bien même avec vos faiblesses... accueil du secrétariat compris !\n\nBravo à tous et merci.\"",
  },
  {
    id: 3,
    name: "Herve Sandier",
    visitDate: "Visite en avril 2024",
    content:
      '"Holà, toi qui recherche un bon centre kinésithérapeute, ne cherche plus tu viens de le trouver!!\n\nEt encore merci à l\'équipe vous êtes toutes et tous au top."',
  },
];

const baseCards = Array.from(
  { length: 12 },
  (_, index) => testimonials[index % testimonials.length]
);
const loopCards = [...baseCards, ...baseCards];

const Testimonials = () => {
  return (
    <section className="w-full bg-white" aria-labelledby="testimonials-heading">
      <div className="testimonials-frame">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative my-8 mt-16"
        >
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "40px" }}
          >
            <div
              style={{
                paddingLeft: "clamp(24px, 4.4vw, 84px)",
                minWidth: "200px",
              }}
            >
              <h2
                id="testimonials-heading"
                style={{
                  fontFamily: "'Schibsted Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "40px",
                  letterSpacing: "-0.8px",
                  color: "#435572",
                }}
              >
                Témoignages
              </h2>
            </div>
            <div style={{ marginLeft: "10px", marginTop: "12.5px", flex: 1 }}>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: "20px",
                  color: "#8e9fb9",
                }}
              >
                Avis de nos clients : consultez nos témoignages et découvrez nos
                prestations.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden px-2 pb-8 pt-6 sm:px-4">
          <motion.div
            className="flex w-max items-start gap-8 py-2"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 65,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {loopCards.map((testimonial, index) => {
              const uniqueId = `${testimonial.id}-${index}`;

              return (
                <motion.div
                  key={uniqueId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                  whileHover={{ y: -8, transition: { duration: 0.25 } }}
                  className="w-[606px] flex-shrink-0"
                >
                  {/* Bubble card — true speech-bubble SVG shape */}
                  <div
                    style={{
                      position: "relative",
                      width: "606px",
                      height: "258px",
                      filter: "drop-shadow(0 2px 20px rgba(67, 85, 114, 0.6))",
                    }}
                  >
                    <svg
                      width="606"
                      height="258"
                      viewBox="0 0 606 258"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ position: "absolute", top: 0, left: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id={`grad-${uniqueId}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#435572" />
                          <stop offset="100%" stopColor="#B0B9BC" />
                        </linearGradient>
                        <filter
                          id={`noise-${uniqueId}`}
                          x="0%"
                          y="0%"
                          width="100%"
                          height="100%"
                        >
                          <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.5"
                            numOctaves="4"
                            stitchTiles="stitch"
                            result="noiseOut"
                          />
                          <feColorMatrix
                            type="saturate"
                            values="0"
                            in="noiseOut"
                            result="grayNoise"
                          />
                          <feBlend
                            in="SourceGraphic"
                            in2="grayNoise"
                            mode="soft-light"
                          />
                        </filter>
                        <clipPath id={`clip-${uniqueId}`}>
                          <path d="M45 0 L561 0 Q606 0 606 45 L606 192.95 Q606 237.95 561 237.95 L168 237.95 L146 257.95 L124 237.95 L45 237.95 Q0 237.95 0 192.95 L0 45 Q0 0 45 0 Z" />
                        </clipPath>
                      </defs>
                      {/* Base fill */}
                      <path
                        d="M45 0 L561 0 Q606 0 606 45 L606 192.95 Q606 237.95 561 237.95 L168 237.95 L146 257.95 L124 237.95 L45 237.95 Q0 237.95 0 192.95 L0 45 Q0 0 45 0 Z"
                        fill={`url(#grad-${uniqueId})`}
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                      {/* Noise overlay clipped to bubble shape */}
                      <rect
                        width="606"
                        height="258"
                        clipPath={`url(#clip-${uniqueId})`}
                        fill="white"
                        opacity="0.25"
                        filter={`url(#noise-${uniqueId})`}
                      />
                    </svg>

                    {/* Text content */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "606px",
                        height: "237.95px",
                        padding: "28px 32px",
                        boxSizing: "border-box",
                      }}
                    >
                      <p
                        className="leading-relaxed whitespace-pre-line"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontWeight: 500,
                          color: "#ffffff",
                          fontSize: "13px",
                        }}
                      >
                        {testimonial.content}
                      </p>
                    </div>
                  </div>

                  {/* Author info */}
                  <div style={{ marginTop: "28px", paddingLeft: "4px" }}>
                    <p
                      style={{
                        fontFamily: "'Schibsted Grotesk', sans-serif",
                        fontWeight: 600,
                        fontSize: "18px",
                        color: "#435572",
                      }}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: "16px",
                        color: "#0c1119",
                      }}
                    >
                      {testimonial.visitDate}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
