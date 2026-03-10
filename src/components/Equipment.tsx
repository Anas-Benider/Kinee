'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface EquipmentItem {
  id: number;
  name: string;
  brand: string;
  description: string[];
  image: string;
}

const equipments: EquipmentItem[] = [
  {
    id: 1,
    name: "Vélo semi-allongé RS 29",
    brand: "SALTER",
    description: [
      "SALTER a pensé au confort des utilisateurs du vélo semi-allongé RS 29. Un fauteuil ergonomique, un design soigné et résistant pour la rééducation et la réathlétisation.",
      "Son cadre abaissé au niveau de l'entre-jambes est bien pensé pour faciliter l'accès aux personnes à mobilité réduite."
    ],
    image: "/images/cardiostrong-bc60-01_1600 1.png"
  },
  {
    id: 2,
    name: "Tapis de course RS10 Line",
    brand: "SALTER",
    description: [
      "SALTER a conçu le RS 10, un tapis de course qui allie esthétisme et fonctionnalité.",
      "Il dispose d'un moteur puissant proposant une vitesse variable de 1 à 20 km/h. Pour intensifier les séances, son inclinaison est réglable jusqu'à 15 positions possibles."
    ],
    image: "/images/tapis-rs10-01 1.png"
  },
  {
    id: 3,
    name: "Vélo droit RS 24",
    brand: "SALTER",
    description: [
      "SALTER a conçu le RS 24, un vélo droit fonctionnel, ergonomique et adapté à tous les profils !",
      "Facile à utiliser, il offre un pédalage doux, progressif et fluide grâce à sa roue d'inertie de 22 kg."
    ],
    image: "/images/salter-rs24-01.jpg"
  },
  {
    id: 4,
    name: "CELLU M6® Alliance Médical",
    brand: "LPG",
    description: [
      "Le CELLU M6 Alliance Médical de LPG est un appareil d'endermologie utilisé en kinésithérapie pour traiter des problèmes circulatoires, musculaires et cutanés.",
      "Il utilise une combinaison d'aspiration et de rouleaux motorisés pour stimuler les tissus, réduisant les œdèmes, soulageant les douleurs, améliorant la cicatrisation."
    ],
    image: "/images/OIP.webp"
  },
  {
    id: 5,
    name: "DIACARE 7000 - Tecarthérapie",
    brand: "GLOBUS",
    description: [
      "Le DiaCaRe 7000 de GLOBUS, utilisé en tecarthérapie, génère de la chaleur endogène pour favoriser la guérison des tissus.",
      "Il améliore la circulation sanguine, réduit l'inflammation et soulage la douleur, accélérant ainsi la guérison des tendinites, entorses, douleurs lombaires et tensions musculaires."
    ],
    image: "/images/0621-p-diacare-7000-6-500x500.webp"
  },
  {
    id: 6,
    name: "INTELECT® RPW 2 - Ondes de choc radiales",
    brand: "CHATTANOOGA",
    description: [
      "L'INTELECT RPW2 de CHATTANOOGA utilise des ondes de pression radiales pour traiter les affections musculo-squelettiques.",
      "Il favorise la guérison, améliore la circulation sanguine, réduit la douleur et l'inflammation, et est particulièrement efficace pour les tendinopathies et les douleurs myofasciales."
    ],
    image: "/images/intelect-rpw-2.jpg"
  },
  {
    id: 7,
    name: "Pressothérapie",
    brand: "BTL",
    description: [
      "La pressothérapie de BTL, utilisée en kinésithérapie, améliore la circulation, réduit les œdèmes et accélère la récupération musculaire grâce à des manchons gonflables qui stimulent le drainage lymphatique.",
      "Elle est efficace pour traiter les troubles circulatoires et les douleurs post-exercice."
    ],
    image: "/images/Pressotherapie-full.png"
  },
  {
    id: 8,
    name: "Réalité virtuelle",
    brand: "KINEQUANTUM",
    description: [
      "KINEQUANTUM utilise la réalité virtuelle pour améliorer la rééducation en kinésithérapie, en proposant des exercices interactifs qui ciblent l'équilibre, la coordination, la proprioception et la mobilité.",
      "Grâce à des programmes personnalisés et des feedbacks en temps réel, elle facilite la récupération et améliore les résultats fonctionnels."
    ],
    image: "/images/Patient en réalité virtuelle avec KineQuantum Liberté.avif"
  },
  {
    id: 9,
    name: "MHPI 75 - Laserthérapie",
    brand: "ASA LASER",
    description: [
      "Le MPHI 75 est un appareil de thérapie laser haute puissance utilisant la technologie MLS pour pénétrer les tissus en profondeur.",
      "Il stimule la régénération cellulaire, réduit la douleur et l'inflammation, et améliore la circulation sanguine. Efficace pour traiter les tendinites, entorses, douleurs articulaires et inflammations chroniques, il accélère la guérison et restaure la fonction, offrant une thérapie rapide et non invasive."
    ],
    image: "/images/laser.jpeg"
  },
  {
    id: 10,
    name: "Barres parallèles avec socle",
    brand: "FERROX",
    description: [
      "Les barres parallèles sont des équipements essentiels pour les kinésithérapeutes, utilisés pour la rééducation de la marche des patients.",
      "Avec ses barres et son plancher antidérapants, elles garantissent une sécurité optimale, tout en optimisant les résultats de rééducation."
    ],
    image: "/images/Barres-paralle-les-avec-socle-Pro-zoom.png"
  },
  {
    id: 11,
    name: "DUOLITH® SD1 T-TOP - Ondes de choc focales",
    brand: "STORZ MEDICAL",
    description: [
      "Le DUOLITH SD1 traite les pathologies musculo-squelettiques avec des ondes de choc focales, réduisant la douleur, l'inflammation, et améliorant la récupération de la mobilité.offrant une alternative non invasive à la chirurgie."
    ],
    image: "/images/dualith.webp"
  },
  {
    id: 12,
    name: "Biostim 2",
    brand: "MAZET",
    description: [
      "Le BioStim 2 de MAZET SANTE, utilisé en rééducation périnéale, stimule les muscles du plancher pelvien avec des courants électriques spécifiques.",
      "Il renforce le périnée, traite l'incontinence urinaire et les prolapsus, et aide en réhabilitation post-partum ou post-chirurgie pelvienne."
    ],
    image: "/images/biostim.png"
  }
];

// Equipment Card Component — dimensions from SVG: 681×393px, rx=45, image area 303×353px
const EquipmentCard = ({ equipment }: { equipment: EquipmentItem }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        background: 'white',
        borderRadius: '45px',
        border: '2px solid #F1F5F9',
        padding: '20px',
        gap: '20px',
        width: '681px',
        height: 'auto',
        flexShrink: 0,
        boxSizing: 'border-box',
        boxShadow: '0 2px 8px rgba(67, 85, 114, 0.08)',
      }}
    >
      {/* Image area — 641×353px */}
      <div
        style={{
          width: '200px',
          height: '130px',
          borderRadius: '45px',
          background: 'white',
          flexShrink: 0,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Image
          src={equipment.image}
          alt={equipment.name}
          fill
          className="object-contain p-4"
        />
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingTop: '16px', overflow: 'hidden' }}>
        <h3
          style={{
            fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: '15px',
            color: '#435572',
            lineHeight: '1.3',
            marginBottom: '4px',
          }}
        >
          {equipment.name}
        </h3>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: '12px',
            color: '#8E9FB9',
            marginBottom: '16px',
          }}
        >
          {equipment.brand}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {equipment.description.map((desc, index) => (
            <p
              key={index}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '12px',
                color: '#8E9FB9',
                lineHeight: '1.6',
              }}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

// Total dot pages: 3 (matching SVG pagination dots)
const TOTAL_DOTS = 3;

const Equipment = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = 701 + 24; // card + gap
      const scrollAmount = cardWidth * 4; // ~4 cards per page
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const dot = Math.round((scrollLeft / maxScroll) * (TOTAL_DOTS - 1));
    setActiveDot(Math.min(dot, TOTAL_DOTS - 1));
  };

  return (
    <section id="equipements" className="py-20" style={{ background: '#FAFDFF' }}>
      <div style={{ maxWidth: '1920px', margin: '0 auto' }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
          style={{ padding: '0 clamp(32px, 4.4vw, 84px)' }}
        >
          <h2
            style={{
              fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
              fontWeight: 700,
              fontSize: '64px',
              lineHeight: '1.1',
              color: '#435572',
              marginBottom: '24px',
            }}
          >
            Découvrez nos<br />équipements
          </h2>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 400,
              fontSize: '18px',
              color: '#8E9FB9',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: '1.6',
            }}
          >
            Grâce aux technologies avancées utilisées par nos équipes, nous optimisons
            chaque étape du processus de réhabilitation pour des résultats optimaux.
          </p>
        </motion.div>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '24px',
            overflowX: 'auto',
            overflowY: 'visible',
            paddingLeft: 'clamp(32px, 4.4vw, 84px)',
            paddingRight: 'clamp(32px, 4.4vw, 84px)',
            paddingBottom: '20px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          } as React.CSSProperties}
        >
          {equipments.map((equipment, index) => (
            <motion.div
              key={equipment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              style={{ flexShrink: 0 }}
            >
              <EquipmentCard equipment={equipment} />
            </motion.div>
          ))}
        </div>

        {/* Bottom controls: left arrow | dots | right arrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '240px',
            marginTop: '32px',
          }}
        >
          {/* Left arrow */}
          <button
            onClick={() => scroll('left')}
            aria-label="Previous equipment"
            style={{
              background: 'none',
              border: 'none',
              cursor: activeDot === 0 ? 'default' : 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke={activeDot === 0 ? '#D1DCE8' : '#435572'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {[0, 1, 2].map((i) => {
              const isActive = activeDot === i;
              return (
                <button
                  key={i}
                  onClick={() => {
                    if (scrollRef.current) {
                      const { scrollWidth, clientWidth } = scrollRef.current;
                      const maxScroll = scrollWidth - clientWidth;
                      scrollRef.current.scrollTo({
                        left: (i / (TOTAL_DOTS - 1)) * maxScroll,
                        behavior: 'smooth',
                      });
                    }
                    setActiveDot(i);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <div
                    style={{
                      width: isActive ? '16px' : '12px',
                      height: isActive ? '16px' : '12px',
                      borderRadius: '50%',
                      background: isActive ? '#435572' : '#E4ECF8',
                      transition: 'all 0.3s ease',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scroll('right')}
            aria-label="Next equipment"
            style={{
              background: 'none',
              border: 'none',
              cursor: activeDot === TOTAL_DOTS - 1 ? 'default' : 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={activeDot === TOTAL_DOTS - 1 ? '#D1DCE8' : '#435572'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Equipment;
