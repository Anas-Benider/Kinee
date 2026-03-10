'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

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
    content: "Je suis suivie par Swane depuis maintenant 3 mois.\n\nC'est une personne formidable, très à l'écoute et très professionnelle. Le personnel de ce centre est sympathique.\n\nJe le recommande."
  },
  {
    id: 2,
    name: "Jacques Sadry",
    visitDate: "Visite en avril 2024",
    content: "\"Félicitations !\n\nJe n'étais que de passage mais aucune différence n'a jamais été faite entre patients réguliers et moi. J'admire cette équipe jeune, compétente et polyglotte qui vous fait vous sentir bien même avec vos faiblesses... accueil du secrétariat compris !\n\nBravo à tous et merci.\""
  },
  {
    id: 3,
    name: "Herve Sandier",
    visitDate: "Visite en avril 2024",
    content: "\"Holà, toi qui recherche un bon centre kinésithérapeute, ne cherche plus tu viens de le trouver!!\n\nEt encore merci à l'équipe vous êtes toutes et tous au top.\""
  }
];



const Testimonials = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      el.scrollBy({ left: e.deltaY * 2.5, behavior: 'smooth' });
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft ?? 0);
    scrollLeft.current = scrollRef.current?.scrollLeft ?? 0;
    if (scrollRef.current) scrollRef.current.style.cursor = 'grabbing';
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
  };

  return (
    <section className="w-full bg-white" aria-labelledby="testimonials-heading">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 testimonials-frame">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '40px' }}>
            <div style={{ paddingLeft: 'clamp(24px, 4.4vw, 84px)', minWidth: '200px' }}>
              <h2 id="testimonials-heading" style={{ fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 700, fontSize: '40px', letterSpacing: '-0.8px', color: '#435572' }}>Témoignages</h2>
            </div>
            <div style={{ marginLeft: '10px', marginTop: '12.5px', flex: 1 }}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '20px', color: '#8e9fb9' }}>
                Avis de nos clients : consultez nos témoignages et découvrez nos prestations.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative" style={{ height: 'auto', paddingBottom: '20px' }}>
          {/* Testimonials Container */}
          <div
            ref={scrollRef}
            className="cards-frame scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', cursor: 'grab', userSelect: 'none' } as React.CSSProperties}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="flex-shrink-0"
                style={{ width: '606px', height: 'auto' }}
              >
                <div className="w-[606px]">
                  {/* Bubble card — true speech-bubble SVG shape */}
                  <div
                    style={{
                      position: 'relative',
                      width: '606px',
                      height: '258px',
                      filter: 'none',
                    }}
                  >
                    <svg
                      width="606"
                      height="258"
                      viewBox="0 0 606 258"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ position: 'absolute', top: 0, left: 0 }}
                    >
                      <defs>
                        <linearGradient id={`grad-${testimonial.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#435572"/>
                          <stop offset="100%" stopColor="#B0B9BC"/>
                        </linearGradient>
                        <filter id={`noise-${testimonial.id}`} x="0%" y="0%" width="100%" height="100%">
                          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="4" stitchTiles="stitch" result="noiseOut"/>
                          <feColorMatrix type="saturate" values="0" in="noiseOut" result="grayNoise"/>
                          <feBlend in="SourceGraphic" in2="grayNoise" mode="soft-light"/>
                        </filter>
                        <clipPath id={`clip-${testimonial.id}`}>
                          <path d="M45 0 L561 0 Q606 0 606 45 L606 192.95 Q606 237.95 561 237.95 L76 237.95 L52 257.95 L38 237.95 L45 237.95 Q0 237.95 0 192.95 L0 45 Q0 0 45 0 Z"/>
                        </clipPath>
                      </defs>
                      {/* Base fill */}
                      <path
                        d="M45 0 L561 0 Q606 0 606 45 L606 192.95 Q606 237.95 561 237.95 L76 237.95 L52 257.95 L38 237.95 L45 237.95 Q0 237.95 0 192.95 L0 45 Q0 0 45 0 Z"
                        fill={`url(#grad-${testimonial.id})`}
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                      {/* Noise overlay clipped to bubble shape */}
                      <rect
                        width="606"
                        height="258"
                        clipPath={`url(#clip-${testimonial.id})`}
                        fill="white"
                        opacity="0.25"
                        filter={`url(#noise-${testimonial.id})`}
                      />
                    </svg>

                    {/* Text content */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '606px',
                        height: '237.95px',
                        padding: '28px 32px',
                        boxSizing: 'border-box',
                      }}
                    >
                      <p
                        className="leading-relaxed whitespace-pre-line"
                        style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, color: '#ffffff', fontSize: '13px' }}
                      >
                        {testimonial.content}
                      </p>
                    </div>
                  </div>

                  {/* Author info */}
                  <div style={{ marginTop: '28px', paddingLeft: '4px' }}>
                    <p style={{ fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 600, fontSize: '18px', color: '#435572' }}>{testimonial.name}</p>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: '16px', color: '#0c1119' }}>{testimonial.visitDate}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
