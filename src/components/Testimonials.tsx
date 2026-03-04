'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

// Speech bubble component with tail
const SpeechBubble = ({ testimonial, isCenter = false }: { testimonial: Testimonial; isCenter?: boolean }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Bubble */}
      <div 
        className={`relative bg-[#8a9fb4] rounded-3xl p-6 ${isCenter ? 'min-h-[200px]' : 'min-h-[160px]'}`}
        style={{ 
          maxWidth: isCenter ? '380px' : '320px',
          width: '100%'
        }}
      >
        <p className="text-white text-sm leading-relaxed whitespace-pre-line">
          {testimonial.content}
        </p>
        
        {/* Tail/Triangle */}
        <div 
          className="absolute -bottom-4 left-1/2 -translate-x-1/2"
          style={{
            width: 0,
            height: 0,
            borderLeft: '15px solid transparent',
            borderRight: '15px solid transparent',
            borderTop: '20px solid #8a9fb4',
          }}
        />
      </div>
      
      {/* Author info */}
      <div className="mt-8 text-center">
        <p className="font-semibold text-kinee-navy">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.visitDate}</p>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-kinee-navy">Témoignages</h2>
          <p className="text-gray-600 max-w-xl">
            Avis de nos clients : consultez nos témoignages et découvrez nos prestations.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex"
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={20} className="text-kinee-navy" />
          </button>

          {/* Testimonials Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0"
                style={{ width: index === 1 ? '380px' : '320px' }}
              >
                <SpeechBubble testimonial={testimonial} isCenter={index === 1} />
              </motion.div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex"
            aria-label="Next testimonials"
          >
            <ChevronRight size={20} className="text-kinee-navy" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
