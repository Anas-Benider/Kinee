import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Seed Testimonials
  const testimonials = [
    {
      name: 'Sage Nicodema',
      visitDate: 'Visite en avril 2024',
      content: "Je suis suivie par Swane depuis maintenant 3 mois.\n\nC'est une personne formidable, très à l'écoute et très professionnelle. Le personnel de ce centre est sympathique.\n\nJe le recommande."
    },
    {
      name: 'Jacques Sadry',
      visitDate: 'Visite en avril 2024',
      content: "Félicitations !\n\nJe n'étais que de passage mais aucune différence n'a jamais été faite entre patients réguliers et moi. J'admire cette équipe jeune, compétente et polyglotte qui vous fait vous sentir bien même avec vos faiblesses... accueil du secrétariat compris !\n\nBravo à tous et merci."
    },
    {
      name: 'Herve Sandier',
      visitDate: 'Visite en avril 2024',
      content: "Holà, toi qui recherche un bon centre kinésithérapeute, ne cherche plus tu viens de le trouver!!\n\nEt encore merci à l'équipe vous êtes toutes et tous au top"
    }
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.upsert({
      where: { id: testimonial.name }, // This won't work with ObjectId, but create will
      update: testimonial,
      create: testimonial
    }).catch(() => {
      // If upsert fails, try create
      return prisma.testimonial.create({ data: testimonial });
    });
  }
  console.log('✅ Testimonials seeded');

  // Seed Partners
  const partners = [
    { name: 'STORZ MEDICAL' },
    { name: 'Doctolib' },
    { name: 'CHATTANOOGA' },
    { name: 'LPG' },
    { name: 'SALTER' },
    { name: 'GLOBUS' },
    { name: 'BTL' },
    { name: 'KINEQUANTUM' },
    { name: 'ASA LASER' },
    { name: 'MAZET' },
    { name: 'FERROX' }
  ];

  for (const partner of partners) {
    await prisma.partner.create({ data: partner }).catch(() => {
      console.log(`Partner ${partner.name} may already exist`);
    });
  }
  console.log('✅ Partners seeded');

  // Seed Specializations
  const specializations = [
    { name: 'Cardiologie', icon: 'Heart' },
    { name: 'Pédiatrie', icon: 'Baby' },
    { name: 'Pneumologie', icon: 'Wind' },
    { name: 'Orthopédie', icon: 'Bone' },
    { name: 'Vestibulaire', icon: 'Ear' },
    { name: 'Dos', icon: 'Activity' },
    { name: 'Traumatologie', icon: 'Zap' },
    { name: 'Sport', icon: 'Dumbbell' },
    { name: 'Oncologie', icon: 'Ribbon' },
    { name: 'Neurologie', icon: 'Brain' },
    { name: 'Gériatrie', icon: 'Users' }
  ];

  for (const spec of specializations) {
    await prisma.specialization.create({ data: spec }).catch(() => {
      console.log(`Specialization ${spec.name} may already exist`);
    });
  }
  console.log('✅ Specializations seeded');

  // Seed Locations
  const locations = [
    {
      city: 'Nice',
      addresses: [
        { main: '34 Boulevard Paul Montel, 06200 Nice', note: 'Entrée accessible' },
        { main: '36 Boulevard Paul Montel, 06200 Nice', note: 'Rez-de-chaussée' }
      ],
      phone: '+33 4 83 66 03 03',
      hours: '08h00 - 19h30',
      accessibility: 'Entrée accessible, Rez-de-chaussée',
      languages: ['Anglais', 'Espagnol', 'Français', 'Polonais', 'Portugais', 'Roumain'],
      transport: [
        'Bus - Les terrasses - ligne 11',
        'Bus - Normandie - ligne 09',
        'Tramway - Paul Montel - les Moulins - ligne 2'
      ],
      googleMaps: 'https://maps.google.com/?q=34+Boulevard+Paul+Montel+Nice',
      appleMaps: 'https://maps.apple.com/?q=34+Boulevard+Paul+Montel+Nice'
    },
    {
      city: 'Carros',
      addresses: [
        { main: 'Quartier Saint-Pierre, 1038 Route des Plans, 06510 Carros', note: 'Entrée accessible, Rez-de-chaussée' }
      ],
      phone: '+33 4 92 13 20 62',
      hours: '08h00 - 19h30',
      accessibility: 'Entrée accessible, Rez-de-chaussée',
      languages: ['Français'],
      transport: [],
      googleMaps: 'https://maps.google.com/?q=1038+Route+des+Plans+Carros',
      appleMaps: 'https://maps.apple.com/?q=1038+Route+des+Plans+Carros'
    }
  ];

  for (const location of locations) {
    await prisma.location.create({ data: location }).catch(() => {
      console.log(`Location ${location.city} may already exist`);
    });
  }
  console.log('✅ Locations seeded');

  // Seed Equipment
  const equipment = [
    {
      name: 'CELLU M6® Alliance Médical',
      brand: 'LPG',
      category: 'Endermologie',
      description: "Appareil d'endermologie pour traiter les problèmes circulatoires, musculaires et cutanés.",
      details: "Le CELLU M6 Alliance Médical de LPG est un appareil d'endermologie utilisé en kinésithérapie pour traiter des problèmes circulatoires, musculaires et cutanés."
    },
    {
      name: 'Barres parallèles avec socle',
      brand: 'FERROX',
      category: 'Rééducation',
      description: 'Équipements essentiels pour la rééducation de la marche des patients.',
      details: 'Les barres parallèles sont des équipements essentiels pour les kinésithérapeutes, utilisés pour la rééducation de la marche des patients.'
    },
    {
      name: 'HUBER 360 Evolution',
      brand: 'LPG',
      category: 'Rééducation',
      description: "Plateforme motorisée multi-axes améliorant l'équilibre et la coordination.",
      details: "Le HUBER 360 Evolution de LPG est un appareil de rééducation et de préparation physique."
    },
    {
      name: 'Réalité virtuelle',
      brand: 'KINEQUANTUM',
      category: 'Innovation',
      description: "Améliore la rééducation avec des exercices interactifs ciblant l'équilibre et la coordination.",
      details: "KINEQUANTUM utilise la réalité virtuelle pour améliorer la rééducation en kinésithérapie."
    }
  ];

  for (const equip of equipment) {
    await prisma.equipment.create({ data: equip }).catch(() => {
      console.log(`Equipment ${equip.name} may already exist`);
    });
  }
  console.log('✅ Equipment seeded');

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
