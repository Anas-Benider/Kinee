'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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

// Equipment Card Component
const EquipmentCard = ({ equipment }: { equipment: EquipmentItem }) => {
  return (
    <div className="flex flex-row gap-6 items-start bg-white rounded-[30px] p-5 shadow-sm min-w-[480px] max-w-[520px]">
      {/* Image with white background taking full frame */}
      <div className="w-44 h-44 bg-white rounded-[25px] flex items-center justify-center flex-shrink-0 overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            className="object-contain p-2"
          />
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 pt-2">
        <h3 className="text-base font-bold text-kinee-navy leading-tight">{equipment.name}</h3>
        <p className="text-[#5a9bc7] font-semibold text-sm mb-4">{equipment.brand}</p>
        
        <div className="space-y-3">
          {equipment.description.map((desc, index) => (
            <p key={index} className="text-gray-400 text-xs leading-relaxed">
              {desc}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

const Equipment = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 520;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="equipements" className="py-20 bg-gradient-to-b from-[#e8f0f8] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-kinee-navy mb-4" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            Découvrez nos
            <br />
            équipements
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Grâce aux technologies avancées utilisées par nos équipes, nous optimisons 
            chaque étape du processus de réhabilitation pour des résultats optimaux.
          </p>
        </motion.div>

        {/* Equipment Cards Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex"
            aria-label="Previous equipment"
          >
            <ChevronLeft size={24} className="text-kinee-navy" />
          </button>

          {/* Cards Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {equipments.map((equipment, index) => (
              <motion.div
                key={equipment.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0"
              >
                <EquipmentCard equipment={equipment} />
              </motion.div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors hidden md:flex"
            aria-label="Next equipment"
          >
            <ChevronRight size={24} className="text-kinee-navy" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Equipment;
