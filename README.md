# Kinee - Centre de Kinésithérapie

Site web pour Kinee, un ensemble de centres de kinésithérapie offrant des soins de qualité.

## Technologies

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Database**: MongoDB avec Prisma ORM
- **Backend**: Next.js API Routes

## Installation

1. Cloner le repository:
```bash
git clone <repository-url>
cd kinee
```

2. Installer les dépendances:
```bash
npm install
```

3. Configurer les variables d'environnement:
```bash
cp .env.example .env
```

4. **Configurer MongoDB** (choisir une option):

### Option A: MongoDB Atlas (Cloud - Recommandé)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Créez un nouveau cluster (gratuit disponible)
3. Créez un utilisateur de base de données
4. Obtenez la chaîne de connexion
5. Modifiez `.env`:
```
DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/kinee?retryWrites=true&w=majority"
```

### Option B: MongoDB Local

1. Installez [MongoDB Community](https://www.mongodb.com/try/download/community)
2. Démarrez le service MongoDB
3. La configuration par défaut fonctionne:
```
DATABASE_URL="mongodb://localhost:27017/kinee"
```

5. Générer le client Prisma:
```bash
npm run db:generate
```

6. Pousser le schéma vers la base de données:
```bash
npm run db:push
```

7. (Optionnel) Initialiser les données de test:
```bash
npm run db:seed
```

## Développement

Lancer le serveur de développement:
```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarrer le serveur de développement |
| `npm run build` | Construire l'application pour la production |
| `npm run start` | Démarrer le serveur de production |
| `npm run lint` | Lancer le linter |
| `npm run db:push` | Synchroniser le schéma Prisma avec MongoDB |
| `npm run db:studio` | Ouvrir Prisma Studio (GUI pour la base de données) |
| `npm run db:generate` | Générer le client Prisma |
| `npm run db:seed` | Initialiser la base de données avec des données de test |

## Structure du projet

```
kinee/
├── prisma/
│   ├── schema.prisma       # Schéma de base de données
│   └── seed.ts             # Script de seed
├── src/
│   ├── app/
│   │   ├── api/            # API Routes
│   │   │   ├── patient-requests/
│   │   │   ├── praticien-requests/
│   │   │   ├── partenaire-requests/
│   │   │   └── ...
│   │   ├── globals.css     # Styles globaux
│   │   ├── layout.tsx      # Layout principal
│   │   └── page.tsx        # Page d'accueil
│   ├── components/
│   │   ├── Header.tsx      # Navigation
│   │   ├── Hero.tsx        # Section hero
│   │   ├── Testimonials.tsx # Témoignages
│   │   ├── Specializations.tsx # Spécialisations
│   │   ├── Equipment.tsx   # Équipements
│   │   ├── Partners.tsx    # Partenaires
│   │   ├── Contact.tsx     # Contact/Localisation
│   │   ├── Footer.tsx      # Pied de page
│   │   ├── PatientModal.tsx # Formulaire patient
│   │   ├── PraticienModal.tsx # Formulaire praticien
│   │   └── PartenaireModal.tsx # Formulaire partenaire
│   └── lib/
│       └── prisma.ts       # Client Prisma singleton
├── .env                    # Variables d'environnement (non commité)
├── .env.example            # Template des variables d'environnement
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## API Endpoints

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api/patient-requests` | POST | Créer une demande patient |
| `/api/patient-requests` | GET | Lister les demandes patients |
| `/api/praticien-requests` | POST | Créer une candidature praticien |
| `/api/praticien-requests` | GET | Lister les candidatures |
| `/api/partenaire-requests` | POST | Créer une demande partenaire |
| `/api/partenaire-requests` | GET | Lister les demandes partenaires |
| `/api/testimonials` | GET/POST | Gérer les témoignages |
| `/api/equipment` | GET/POST | Gérer les équipements |
| `/api/partners` | GET/POST | Gérer les partenaires |
| `/api/locations` | GET/POST | Gérer les localisations |

## Modèles de données

### PatientRequest
- Motifs de consultation
- Niveau de douleur
- Antécédents médicaux
- Traitements en cours
- Informations personnelles

### PraticienRequest
- Type de poste recherché
- Profession
- Années d'expérience
- Informations personnelles
- CV

### PartenaireRequest
- Informations entreprise
- Proposition de valeur
- Préférence de contact

## Fonctionnalités

- ✅ Design responsive
- ✅ Animations fluides avec Framer Motion
- ✅ Navigation fixe avec effet de scroll
- ✅ Carrousel d'équipements interactif
- ✅ Sections témoignages
- ✅ Cartes des spécialisations
- ✅ Informations de contact pour Nice et Carros
- ✅ Intégration Google Maps et Apple Plans
- ✅ Formulaires multi-étapes (Patient, Praticien, Partenaire)
- ✅ Base de données MongoDB avec Prisma
- ✅ API REST complète

## Licence

© Copyright Kinee 2026. All Rights Reserved
