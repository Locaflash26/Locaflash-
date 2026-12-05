import carSuv from "@/assets/car-suv.jpg";
import carSedan from "@/assets/car-sedan.jpg";
import carElectric from "@/assets/car-electric.jpg";
import heroCar from "@/assets/hero-car.jpg";
import twingoPhoto from "@/assets/coquette-face-noflag.jpg.asset.json";
import twingoLeft from "@/assets/coquette-side-noflag.jpg.asset.json";
import twingoRight from "@/assets/coquette-front-noflag.jpg.asset.json";
import twingoTrunk from "@/assets/coquette-trunk-noflag.jpg.asset.json";
import silverMain from "@/assets/silver-face-noflag.jpg.asset.json";
import silverSide from "@/assets/silver-side-noflag.jpg.asset.json";
import silverTrunk from "@/assets/silver-trunk-near.jpg.asset.json";
import silverFront from "@/assets/silver-front-noflag.jpg.asset.json";

export type Prices = { day: number; week: number; month: number };

export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  nickname?: string;
  category: string;
  image: string;
  gallery: string[];
  uncroppedImages?: string[];
  seats?: number;
  transmission?: string;
  fuel?: string;
  power?: string;
  drivetrain?: string;
  consumption?: string;
  comingSoonLabel?: string;
  gears?: string;
  description: string;
  features: string[];
  featured: boolean;
  comingSoon: boolean;
  prices?: Prices;
};

export const vehicles: Vehicle[] = [
  {
    id: "citadine-twingo",
    brand: "Renault",
    model: "Twingo",
    nickname: "Coquette",
    category: "Citadine",
    image: twingoPhoto.url,
    gallery: [twingoPhoto.url, twingoLeft.url, twingoRight.url, twingoTrunk.url],
    seats: 4,
    transmission: "Manuelle",
    fuel: "Essence",
    power: "95 ch",
    gears: "5 vitesses",
    description:
      "Petite par sa taille, grande par son charme !\n\nCoquette est la citadine idéale pour se déplacer facilement en ville. Compacte, pratique et agréable à conduire, elle se faufile partout et simplifie vos déplacements au quotidien.\n\nParfaite pour vos trajets urbains, vos rendez-vous ou vos petites escapades.",
    features: [
      "❄️ Climatisation",
      "📻 Radio / câble USB",
      "🛣️ Tempomat (régulateur de vitesse)",
      "🌤️ Toit ouvrant panoramique électrique",
      "🔒 Verrouillage centralisé",
      "🎫 Vignettes autoroutières",
      "🪟 Vitres électriques",
    ],
    featured: true,
    comingSoon: false,
  },
  {
    id: "audi-silver",
    brand: "Audi",
    model: "A3 2.0 FSI Ambition",
    nickname: "Silver",
    category: "Compacte",
    transmission: "Manuelle",
    drivetrain: "Traction avant",
    fuel: "Essence",
    power: "150 PS",
    seats: 5,
    gears: "6 vitesses",
    image: silverMain.url,
    gallery: [silverMain.url, silverSide.url, silverFront.url, silverTrunk.url],
    description:
      "Élégante par nature, pratique par caractère !\n\nSilver est une berline qui allie confort, espace et polyvalence. Avec sa robe grise et son allure sobre, elle offre une conduite agréable aussi bien en ville que sur les longs parcours.\n\nParfaite pour vos déplacements professionnels, vos sorties quotidiennes ou vos escapades à travers la Suisse.",
    features: [
      "❄️ Climatisation",
      "📻 Radio / câble USB",
      "🔥 Sièges avant chauffants",
      "🛣️ Tempomat (régulateur de vitesse)",
      "🔒 Verrouillage centralisé",
      "🎫 Vignettes autoroutières",
      "🪟 Vitres électriques",
    ],
    featured: true,
    comingSoon: false,
    prices: { day: 40, week: 35, month: 25 },
  },
  {
    id: "toyota-yaris",
    brand: "Toyota",
    model: "Yaris",
    comingSoonLabel: "Toyota Yaris",
    category: "Citadine",
    image: "",
    gallery: [],
    description: "",
    features: [],
    featured: false,
    comingSoon: true,
  },
  {
    id: "honda-jazz",
    brand: "Honda",
    model: "Jazz",
    comingSoonLabel: "Honda Jazz",
    category: "Citadine",
    image: "",
    gallery: [],
    description: "",
    features: [],
    featured: false,
    comingSoon: true,
  },
  {
    id: "berline-executive",
    brand: "BMW",
    model: "Série 7",
    category: "Berline",
    image: carSedan,
    gallery: [carSedan, heroCar, carElectric],
    seats: 5,
    transmission: "Automatique",
    fuel: "Essence hybride",
    power: "381 ch",
    description:
      "Une berline d'affaires taillée pour les trajets professionnels. Insonorisation remarquable, conduite souple et espace généreux à l'arrière pour vos passagers.",
    features: [
      "Sièges arrière confort",
      "Affichage tête haute",
      "Aide au stationnement",
      "Apple CarPlay / Android Auto",
      "Kilométrage 250 km/jour inclus",
    ],
    featured: true,
    comingSoon: true,
  },
  {
    id: "electrique-gt",
    brand: "Polestar",
    model: "2 Long Range",
    category: "Électrique",
    image: carElectric,
    gallery: [carElectric, carSedan, heroCar],
    seats: 5,
    transmission: "Automatique",
    fuel: "100% électrique",
    power: "299 ch",
    description:
      "L'élégance scandinave au service d'une conduite silencieuse. Jusqu'à 550 km d'autonomie et une recharge rapide sur l'ensemble du réseau suisse.",
    features: [
      "Autonomie jusqu'à 550 km",
      "Carte de recharge incluse",
      "Conduite une pédale",
      "Caméra 360°",
      "Recharge rapide 205 kW",
    ],
    featured: true,
    comingSoon: true,
  },
  {
    id: "berline-prestige",
    brand: "Mercedes-Benz",
    model: "Classe S",
    category: "Prestige",
    image: heroCar,
    gallery: [heroCar, carSedan, carSuv],
    seats: 5,
    transmission: "Automatique",
    fuel: "Essence hybride",
    power: "435 ch",
    description:
      "Notre modèle le plus raffiné, réservé aux occasions qui comptent : mariages, réceptions, déplacements de direction. Livraison et reprise possibles sur demande.",
    features: [
      "Sièges massants",
      "Suspension active",
      "Éclairage d'ambiance",
      "Livraison à l'adresse souhaitée",
      "Chauffeur en option",
    ],
    featured: false,
    comingSoon: true,
  },
];

export const findVehicle = (id: string) => vehicles.find((v) => v.id === id);

// Tarifs par jour par défaut (Coquette) ; un véhicule peut les remplacer avec `prices`.
export const pricing = { day: 35, week: 30, month: 25 };

export const pricingFor = (vehicle: Vehicle): Prices => vehicle.prices ?? pricing;

export const formatCHF = (value: number) =>
  `CHF ${value.toLocaleString("fr-CH").replace(/\u202f|\u00a0/g, " ")}`;

export const company = {
  name: "LocaFlash",
  phone: "+41 79 656 13 18",
  email: "contact@locaflash.ch",
  address: "Renens - Vuarrens",
  locations: ["Renens", "Vuarrens"],
  owner: "Sepe Sandro",
  legalForm: "Entreprise individuelle",
  area: "Genève · Lausanne · Valais",
  instagram: "locaflash.ch",
  instagramUrl: "https://www.instagram.com/locaflash.ch/",
  hours: [
    { label: "Horaires", value: "09:00 – 18:30" },
  ],
};
