export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface WhyChooseUsPillar {
  index: string;
  title: string;
  description: string;
  iconName: 'dumbbell' | 'award' | 'flame' | 'target';
}

export interface FitnessActivity {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface MembershipPlan {
  id: 'basic' | 'premium' | 'vip';
  name: string;
  tierLabel: string;
  summary: string;
  pricePlaceholder: string;
  periodLabel: string;
  highlighted?: boolean;
  conditionsPlaceholder: string[];
}

export interface AboutFacet {
  id: string;
  label: string;
  title: string;
  body: string;
  secondaryBody: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Intérieur' | 'Musculation' | 'Cardio' | 'Fitness' | 'Collectif & Coaching';
  caption: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Accueil', href: '#accueil', id: 'accueil' },
  { label: 'À propos', href: '#a-propos', id: 'a-propos' },
  { label: 'Nos activités', href: '#activites', id: 'activites' },
  { label: 'Planning', href: '#planning', id: 'planning' },
  { label: 'Abonnements', href: '#abonnements', id: 'abonnements' },
  { label: 'Galerie', href: '#galerie', id: 'galerie' },
  { label: 'Avis Clients', href: '#avis', id: 'avis' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/src/assets/images/hero_club_casablanca_1795704210088.jpg',
    alt: 'Intérieur de la salle de sport furiousboostfit à Casablanca avec racks de musculation et éclairage architectural',
    caption: 'Plateau Principal · Racks & Haltères',
  },
  {
    id: 'slide-2',
    image: '/src/assets/images/hero_gym_strength_floor_1795706592076.jpg',
    alt: 'Zone musculation et barres olympiques chez furiousboostfit Casablanca en soirée',
    caption: 'Espace Force · Charges Libres',
  },
  {
    id: 'slide-3',
    image: '/src/assets/images/hero_gym_cardio_studio_1795706591308.jpg',
    alt: 'Studio cardio training et zone fonctionnelle chez furiousboostfit Casablanca',
    caption: 'Studio Cardio · Entraînement Fonctionnel',
  },
];

export const HERO_MEDIA = HERO_SLIDES[0];

export const WHY_CHOOSE_US: WhyChooseUsPillar[] = [
  {
    index: '01',
    title: 'Équipements modernes',
    description:
      'Des postes de musculation calibrés, des appareils cardio connectés et des zones fonctionnelles entretenues avec rigueur.',
    iconName: 'dumbbell',
  },
  {
    index: '02',
    title: 'Encadrement professionnel',
    description:
      'Une équipe de coachs qualifiés à l’écoute pour corriger vos mouvements, sécuriser votre progression et structurer vos séances.',
    iconName: 'award',
  },
  {
    index: '03',
    title: "Espace d'entraînement motivant",
    description:
      'Une architecture contemporaine sombre, une acoustique maîtrisée et une atmosphère propice à la concentration et au dépassement.',
    iconName: 'flame',
  },
  {
    index: '04',
    title: 'Programmes adaptés à vos objectifs',
    description:
      'Prise de masse, perte de poids, endurance ou remise en forme : chaque parcours s’ajuste à votre niveau et votre rythme.',
    iconName: 'target',
  },
];

export const ACTIVITIES: FitnessActivity[] = [
  {
    id: 'musculation',
    title: 'Musculation',
    subtitle: 'Force & Hypertrophie',
    shortDescription:
      'Plateau complet de charges libres, barres olympiques et machines guidées pour sculpter et renforcer chaque groupe musculaire.',
    fullDescription:
      'Notre espace de musculation à Casablanca réunit haltères calibrés, racks à squat et machines biomécaniques permettant un travail ciblé, progressif et sécurisé pour tous les niveaux.',
    focusAreas: ['Développement de la force', 'Travail en charges libres & guidées', 'Équilibre postural'],
    image: '/src/assets/images/activity_musculation_1795704209730.jpg',
    imageAlt: 'Espace musculation chez furiousboostfit Casablanca avec barres olympiques et haltères',
  },
  {
    id: 'cardio-training',
    title: 'Cardio Training',
    subtitle: 'Endurance & Souffle',
    shortDescription:
      'Tapis de course ergonomiques, rameurs et vélos haute performance pour améliorer votre capacité cardiovasculaire.',
    fullDescription:
      'Équipée d’appareils de cardio-training nouvelle génération, cette zone permet de travailler le souffle, la dépense énergétique et la récupération active dans un cadre structuré.',
    focusAreas: ['Amélioration de l’endurance', 'Travail par intervalles', 'Suivi de la fréquence cardiaque'],
    image: '/src/assets/images/activity_cardio_1795704209803.jpg',
    imageAlt: 'Studio cardio training furiousboostfit Casablanca avec tapis de course et rameurs',
  },
  {
    id: 'fitness',
    title: 'Fitness',
    subtitle: 'Équilibre & Mobilité',
    shortDescription:
      'Séances polyvalentes mêlant renforcement global, gainage et mobilité articulaire pour une condition physique complète.',
    fullDescription:
      'Le pôle Fitness met à disposition kettlebells, pistes fonctionnelles et accessoires de mobilité pour entretenir votre tonus musculaire, votre souplesse et votre vitalité au quotidien.',
    focusAreas: ['Tonification générale', 'Mobilité & gainage profond', 'Condition physique durable'],
    image: '/src/assets/images/activity_fitness_1795704210909.jpg',
    imageAlt: 'Zone fitness fonctionnel avec kettlebells et piste d’entraînement chez furiousboostfit',
  },
  {
    id: 'cross-training',
    title: 'Cross Training',
    subtitle: 'Puissance & Agilité',
    shortDescription:
      'Entraînements athlétiques haute intensité combinant force fonctionnelle, pliométrie et conditionnement métabolique.',
    fullDescription:
      'Conçue autour d’une structure d’entraînement complète avec anneaux, cordes ondulatoires et box pliométriques, la zone Cross Training développe explosivité, résistance et mental.',
    focusAreas: ['Circuits métaboliques', 'Mouvements athlétiques polyvalents', 'Dépassement collectif'],
    image: '/src/assets/images/activity_cross_training_1795704210656.jpg',
    imageAlt: 'Espace Cross Training chez furiousboostfit Casablanca avec structure et anneaux',
  },
  {
    id: 'coaching-personnel',
    title: 'Coaching personnel',
    subtitle: 'Accompagnement Sur-Mesure',
    shortDescription:
      'Suivi individuel avec un coach sportif dédié à Casablanca pour structurer vos séances et optimiser chaque résultat.',
    fullDescription:
      'Bénéficiez d’un bilan initial précis, d’une planification individualisée et d’une supervision technique continue afin d’atteindre vos objectifs physiques en toute sécurité.',
    focusAreas: ['Bilan de forme personnalisé', 'Correction technique en direct', 'Planification évolutive'],
    image: '/src/assets/images/activity_coaching_1795704212096.jpg',
    imageAlt: 'Séance de coaching sportif personnel chez furiousboostfit Casablanca',
  },
  {
    id: 'cours-collectifs',
    title: 'Cours collectifs',
    subtitle: 'Énergie & Cohésion',
    shortDescription:
      'Sessions rythmées en groupe encadrées par nos instructeurs pour entretenir votre motivation semaine après semaine.',
    fullDescription:
      'Nos cours collectifs rassemblent des adhérents de tous horizons autour de formats variés axés sur le renforcement, le cardio et la dynamique de groupe dans un studio dédié.',
    focusAreas: ['Dynamique de groupe motivante', 'Encadrement rythmé par un coach', 'Formats adaptés à tous niveaux'],
    image: '/src/assets/images/activity_cours_collectifs_1795704212298.jpg',
    imageAlt: 'Cours collectif de fitness en studio chez furiousboostfit Casablanca',
  },
];

export const INITIAL_MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    tierLabel: 'Abonnement essentiel',
    summary: 'Accès essentiel au club pour pratiquer votre entraînement en autonomie.',
    pricePlaceholder: '[Tarif à définir]',
    periodLabel: 'MAD / mois',
    conditionsPlaceholder: [
      '[Condition d’accès BASIC à préciser]',
      '[Zones incluses dans la formule à renseigner]',
      '[Modalités d’engagement à compléter]',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    tierLabel: 'Abonnement avancé · Formule phare',
    summary: 'Formule complète conçue pour combiner entraînement libre, cours et progression régulière.',
    pricePlaceholder: '[Tarif à définir]',
    periodLabel: 'MAD / mois',
    highlighted: true,
    conditionsPlaceholder: [
      '[Avantages PREMIUM à préciser]',
      '[Accès aux activités & cours à renseigner]',
      '[Options d’accompagnement à compléter]',
      '[Conditions tarifaires à définir]',
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    tierLabel: 'Abonnement exclusif',
    summary: 'Expérience privilégiée avec services dédiés et accompagnement personnalisé sur mesure.',
    pricePlaceholder: '[Tarif à définir]',
    periodLabel: 'MAD / mois',
    conditionsPlaceholder: [
      '[Privilèges exclusifs VIP à préciser]',
      '[Suivi coaching personnel à renseigner]',
      '[Services additionnels du club à compléter]',
    ],
  },
];

export const ABOUT_FACETS: AboutFacet[] = [
  {
    id: 'philosophie',
    label: 'Notre philosophie',
    title: 'La rigueur sportive alliée au plaisir de progresser',
    body: 'Chez furiousboostfit à Casablanca, nous considérons que la transformation physique durable repose sur trois piliers : la régularité, la qualité du geste et un environnement qui donne envie de revenir s’entraîner.',
    secondaryBody:
      'Chaque espace du club est pensé pour éliminer les distractions et placer votre entraînement au centre de votre routine, quel que soit votre point de départ.',
  },
  {
    id: 'mission',
    label: 'Notre mission',
    title: 'Rendre l’excellence sportive accessible au quotidien',
    body: 'Notre mission est d’offrir aux femmes et aux hommes de Casablanca un club de fitness structuré, accueillant et exigeant sur la qualité de ses installations comme sur son accompagnement.',
    secondaryBody:
      'Que vous visiez la remise en forme, le développement musculaire ou l’amélioration de votre endurance, nous vous donnons les outils concrets pour avancer étape par étape.',
  },
  {
    id: 'vision',
    label: 'Notre vision',
    title: 'Devenir une référence du fitness et du bien-être à Casablanca',
    body: 'furiousboostfit aspire à incarner une vision moderne de la salle de sport au Maroc : un lieu où performance athlétique, esthétique architecturale et santé globale cohabitent naturellement.',
    secondaryBody:
      'Nous faisons évoluer nos méthodes d’encadrement et nos équipements afin d’accompagner durablement les attentes de notre communauté sportive.',
  },
  {
    id: 'bien-etre',
    label: 'Fitness & bien-être',
    title: 'Construire un corps plus fort et un esprit plus serein',
    body: 'Au-delà de l’effort physique, l’entraînement régulier contribue à réduire le stress, améliorer la posture, renforcer l’énergie quotidienne et cultiver la confiance en soi.',
    secondaryBody:
      'Nos programmes équilibrent intensité, récupération et mobilité afin de préserver votre santé articulaire et musculaire sur le long terme.',
  },
  {
    id: 'environnement',
    label: 'Environnement du club',
    title: 'Un cadre architectural sombre, épuré et inspirant',
    body: 'Matériaux bruts, lumière directionnelle soignée, ventilation maîtrisée et circulation fluide entre les zones : l’architecture de furiousboostfit crée une véritable bulle de concentration.',
    secondaryBody:
      'Des espaces dédiés à la musculation, au cardio, au cross training et aux cours collectifs permettent à chacun de s’entraîner avec confort et sérénité.',
  },
];

export const ABOUT_IMAGE = {
  image: '/src/assets/images/about_editorial_gym_1795704208898.jpg',
  alt: 'Espace architectural et zone force du club furiousboostfit à Casablanca',
};

export const GALLERY_CATEGORIES: Array<GalleryItem['category'] | 'Tous'> = [
  'Tous',
  'Intérieur',
  'Musculation',
  'Cardio',
  'Fitness',
  'Collectif & Coaching',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Accueil & Galerie d’entraînement',
    category: 'Intérieur',
    caption: 'Architecture sombre en pierre basaltique et vue directe sur le plateau sportif.',
    image: '/src/assets/images/gallery_club_lounge_1795704213028.jpg',
    alt: 'Réception et espace intérieur du club furiousboostfit Casablanca',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Plateau de Musculation',
    category: 'Musculation',
    caption: 'Zone charges libres équipée de barres olympiques et disques calibrés.',
    image: '/src/assets/images/activity_musculation_1795704209730.jpg',
    alt: 'Séance de soulevé de terre sur le plateau musculation furiousboostfit',
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Studio Cardio Training',
    category: 'Cardio',
    caption: 'Tapis courbes et rameurs alignés dans une ambiance lumineuse maîtrisée.',
    image: '/src/assets/images/activity_cardio_1795704209803.jpg',
    alt: 'Équipements cardio training modernes chez furiousboostfit Casablanca',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Zone Fitness & Mobilité',
    category: 'Fitness',
    caption: 'Piste fonctionnelle, kettlebells et accessoires de préparation physique.',
    image: '/src/assets/images/activity_fitness_1795704210909.jpg',
    alt: 'Zone fitness fonctionnel avec piste synthétique et kettlebells',
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Séances de Cours Collectifs',
    category: 'Collectif & Coaching',
    caption: 'Entraînement collectif synchronisé sous éclairage architectural.',
    image: '/src/assets/images/activity_cours_collectifs_1795704212298.jpg',
    alt: 'Cours collectif de kettlebell dans le studio furiousboostfit',
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Coaching Sportif Individuel',
    category: 'Collectif & Coaching',
    caption: 'Accompagnement technique personnalisé sur les mouvements fondamentaux.',
    image: '/src/assets/images/activity_coaching_1795704212096.jpg',
    alt: 'Coaching personnel au squat chez furiousboostfit Casablanca',
    aspect: 'standard',
  },
  {
    id: 'gal-7',
    title: 'Baie Cross Training',
    category: 'Fitness',
    caption: 'Structure d’entraînement athlétique avec anneaux et box pliométriques.',
    image: '/src/assets/images/activity_cross_training_1795704210656.jpg',
    alt: 'Zone Cross Training équipée chez furiousboostfit Casablanca',
    aspect: 'standard',
  },
  {
    id: 'gal-8',
    title: 'Perspective Plateau Principal',
    category: 'Intérieur',
    caption: 'Alignement de cages à squat et espace libre en soirée.',
    image: '/src/assets/images/hero_club_casablanca_1795704210088.jpg',
    alt: 'Vue d’ensemble de la salle de sport furiousboostfit à Casablanca',
    aspect: 'wide',
  },
];

export const CONTACT_PLACEHOLDERS = {
  city: 'Casablanca, Maroc',
  addressPlaceholder: '[Adresse exacte du club à Casablanca à renseigner]',
  phonePlaceholder: '+212 6 XX XX XX XX [Numéro à renseigner]',
  whatsappPlaceholder: '+212 6 XX XX XX XX',
  hoursPlaceholder: '[Horaires d’ouverture à renseigner — Lundi au Dimanche]',
  emailPlaceholder: '[contact@furiousboostfit-casablanca.example — À définir]',
  mapsNote: '[Emplacement Google Maps — Lien ou coordonnées exactes à insérer]',
};
