
const MOCK_CARS = [
  {
    id: 1, slug: 'ferrari-sf90-lyon', brand: 'Ferrari', model: 'SF90 Stradale',
    category: 'supercar', city: 'lyon', price: 1800, priceWeek: 10500,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900&q=80',
    year: 2023, seats: 2, transmission: 'Automatique', fuel: 'Hybride', power: '1000 ch',
    agency: 'Lyon Prestige', agencySlug: 'lyon-prestige', rating: 4.9, reviews: 47,
    available: true, featured: true,
    description: 'La Ferrari SF90 Stradale est le summum de la technologie Ferrari. Hybride rechargeable développant 1000 chevaux, cette hypercar offre des performances de course avec le confort d\'une grand tourisme. Chaque détail est pensé pour sublimer l\'expérience de conduite.',
    specs: { '0–100 km/h': '2.5 s', 'Vitesse max': '340 km/h', 'Moteur': 'V8 + 3 élec.', 'Couple': '800 Nm', 'Boîte': '8 DCT', 'Traction': '4RM' },
    tags: ['supercar', 'hybride'],
  },
  {
    id: 2, slug: 'lamborghini-huracan-lyon', brand: 'Lamborghini', model: 'Huracán EVO',
    category: 'supercar', city: 'lyon', price: 1500, priceWeek: 9000,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80',
    year: 2022, seats: 2, transmission: 'Automatique', fuel: 'Essence', power: '640 ch',
    agency: 'Exotic Lyon', agencySlug: 'exotic-lyon', rating: 4.8, reviews: 63,
    available: true, featured: true,
    description: 'L\'Huracán EVO est l\'icône Lamborghini par excellence. Propulsée par un V10 atmosphérique de 640 chevaux, elle offre une symphonie mécanique et des sensations à l\'état pur.',
    specs: { '0–100 km/h': '2.9 s', 'Vitesse max': '325 km/h', 'Moteur': 'V10 5.2L NA', 'Couple': '600 Nm', 'Boîte': '7 DCT', 'Traction': '4RM' },
    tags: ['supercar'],
  },
  {
    id: 3, slug: 'porsche-911-turbo-lyon', brand: 'Porsche', model: '911 Turbo S',
    category: 'sport', city: 'lyon', price: 750, priceWeek: 4500,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    year: 2024, seats: 4, transmission: 'PDK', fuel: 'Essence', power: '650 ch',
    agency: 'Lyon Prestige', agencySlug: 'lyon-prestige', rating: 4.9, reviews: 112,
    available: true, featured: true,
    description: 'La 911 Turbo S représente l\'apogée de la 911. Performances de supercar, confort quotidien, polyvalence absolue. La voiture parfaite pour avaler les kilomètres en première classe.',
    specs: { '0–100 km/h': '2.7 s', 'Vitesse max': '330 km/h', 'Moteur': 'Flat-6 3.8T', 'Couple': '800 Nm', 'Boîte': '8 PDK', 'Traction': '4RM' },
    tags: ['sport', 'berlinette'],
  },
  {
    id: 4, slug: 'rolls-royce-ghost-lyon', brand: 'Rolls-Royce', model: 'Ghost',
    category: 'berline-luxe', city: 'lyon', price: 2200, priceWeek: 13000,
    image: 'https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=900&q=80',
    year: 2023, seats: 5, transmission: 'Automatique', fuel: 'Essence', power: '563 ch',
    agency: 'Prestige Lyon VIP', agencySlug: 'prestige-lyon-vip', rating: 5.0, reviews: 28,
    available: true, featured: true,
    description: 'La Ghost incarne l\'excellence britannique. Architecture of Luxury, quiétude absolue, étoiles au plafond — une expérience au-delà de la simple conduite.',
    specs: { '0–100 km/h': '4.8 s', 'Vitesse max': '250 km/h', 'Moteur': 'V12 6.75L', 'Couple': '820 Nm', 'Boîte': '8 Auto', 'Traction': 'RWD' },
    tags: ['berline', 'luxe', 'chauffeur'],
  },
  {
    id: 5, slug: 'bentley-continental-lyon', brand: 'Bentley', model: 'Continental GT',
    category: 'gt', city: 'lyon', price: 980, priceWeek: 5800,
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c16f5e5d?w=900&q=80',
    year: 2023, seats: 4, transmission: 'Automatique', fuel: 'Essence', power: '542 ch',
    agency: 'Exotic Lyon', agencySlug: 'exotic-lyon', rating: 4.7, reviews: 39,
    available: true, featured: false,
    description: 'Le Continental GT est la définition du Grand Tourisme. Luxe artisanal britannique, W12 de 542 ch et confort incomparable pour vos routes les plus belles.',
    specs: { '0–100 km/h': '3.7 s', 'Vitesse max': '318 km/h', 'Moteur': 'W12 6.0L', 'Couple': '770 Nm', 'Boîte': '8 DCT', 'Traction': '4RM' },
    tags: ['gt', 'luxe'],
  },
  {
    id: 6, slug: 'mclaren-720s-lyon', brand: 'McLaren', model: '720S',
    category: 'supercar', city: 'lyon', price: 1200, priceWeek: 7000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
    year: 2022, seats: 2, transmission: 'Automatique', fuel: 'Essence', power: '720 ch',
    agency: 'Lyon Prestige', agencySlug: 'lyon-prestige', rating: 4.8, reviews: 22,
    available: false, featured: false,
    description: 'La 720S repousse les limites du possible. Carrosserie en carbone, V8 biturbo de 720 ch — pour les conducteurs qui exigent le summum.',
    specs: { '0–100 km/h': '2.8 s', 'Vitesse max': '341 km/h', 'Moteur': 'V8 4.0T', 'Couple': '770 Nm', 'Boîte': '7 SSG', 'Traction': 'RWD' },
    tags: ['supercar'],
  },
  {
    id: 7, slug: 'aston-martin-db11-lyon', brand: 'Aston Martin', model: 'DB11',
    category: 'gt', city: 'lyon', price: 850, priceWeek: 5000,
    image: 'https://images.unsplash.com/photo-1605559424843-9073c6e382a2?w=900&q=80',
    year: 2023, seats: 4, transmission: 'Automatique', fuel: 'Essence', power: '503 ch',
    agency: 'Prestige Lyon VIP', agencySlug: 'prestige-lyon-vip', rating: 4.6, reviews: 31,
    available: true, featured: false,
    description: 'La DB11 est l\'ambassadrice du style britannique. V8 AMG biturbo, design intemporel et grand confort pour vos voyages les plus mémorables.',
    specs: { '0–100 km/h': '3.9 s', 'Vitesse max': '300 km/h', 'Moteur': 'V8 4.0T AMG', 'Couple': '675 Nm', 'Boîte': '8 Auto', 'Traction': 'RWD' },
    tags: ['gt', 'luxe'],
  },
  {
    id: 8, slug: 'bmw-m8-lyon', brand: 'BMW', model: 'M8 Compétition',
    category: 'gt', city: 'lyon', price: 620, priceWeek: 3600,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80',
    year: 2023, seats: 4, transmission: 'M-DCT', fuel: 'Essence', power: '625 ch',
    agency: 'Exotic Lyon', agencySlug: 'exotic-lyon', rating: 4.7, reviews: 58,
    available: true, featured: false,
    description: 'La M8 Compétition est la berline-GT ultime de BMW. Performances M, luxe grand tourisme — l\'équilibre parfait entre sport et raffinement.',
    specs: { '0–100 km/h': '3.3 s', 'Vitesse max': '305 km/h', 'Moteur': 'V8 4.4T', 'Couple': '750 Nm', 'Boîte': '8 M-DCT', 'Traction': '4RM' },
    tags: ['gt', 'sport'],
  },
];

const CITIES = [
  { slug: 'lyon', name: 'Lyon', active: true, count: 47, lat: 45.75, lng: 4.85 },
  { slug: 'paris', name: 'Paris', active: true, count: 124, lat: 48.86, lng: 2.35 },
  { slug: 'marseille', name: 'Marseille', active: true, count: 38, lat: 43.30, lng: 5.37 },
  { slug: 'bordeaux', name: 'Bordeaux', active: true, count: 22, lat: 44.84, lng: -0.58 },
  { slug: 'nice', name: 'Nice', active: true, count: 56, lat: 43.71, lng: 7.26 },
  { slug: 'toulouse', name: 'Toulouse', active: false, count: 0, lat: 43.60, lng: 1.44 },
  { slug: 'nantes', name: 'Nantes', active: false, count: 0, lat: 47.22, lng: -1.55 },
];

const CATEGORIES = [
  { slug: 'supercar', label: 'Supercar', count: 12 },
  { slug: 'sport', label: 'Sport', count: 18 },
  { slug: 'gt', label: 'Grand Tourisme', count: 9 },
  { slug: 'berline-luxe', label: 'Berline Luxe', count: 7 },
  { slug: 'suv-luxe', label: 'SUV Luxe', count: 6 },
  { slug: 'cabriolet', label: 'Cabriolet', count: 8 },
];

const BRANDS = ['Ferrari','Lamborghini','Porsche','Rolls-Royce','Bentley','McLaren','Aston Martin','Bugatti','Maserati','Koenigsegg'];

const AGENCIES = [
  { slug: 'lyon-prestige', name: 'Lyon Prestige', city: 'lyon', rating: 4.9, count: 18, verified: true, since: '2019', response: '< 1h' },
  { slug: 'exotic-lyon', name: 'Exotic Lyon', city: 'lyon', rating: 4.7, count: 14, verified: true, since: '2020', response: '< 2h' },
  { slug: 'prestige-lyon-vip', name: 'Prestige Lyon VIP', city: 'lyon', rating: 4.8, count: 9, verified: true, since: '2021', response: '< 1h' },
];

const PLANS = [
  {
    id: 'starter', name: 'Starter', price: 79, priceYear: 69,
    desc: 'Pour démarrer et tester la plateforme',
    features: ['3 annonces actives', 'Photos HD (10/annonce)', 'Profil agence basique', 'Statistiques 30 jours', 'Support email'],
    highlighted: false,
  },
  {
    id: 'pro', name: 'Pro', price: 199, priceYear: 169,
    desc: 'Le plan des agences sérieuses',
    features: ['15 annonces actives', 'Photos HD illimitées', 'Profil agence premium', 'Badge Vérifié', 'Statistiques temps réel', 'Mise en avant catalogue', 'Support prioritaire'],
    highlighted: true,
  },
  {
    id: 'elite', name: 'Elite', price: 449, priceYear: 379,
    desc: 'Visibilité maximale multi-villes',
    features: ['Annonces illimitées', 'Multi-villes inclus', 'Annonces épinglées homepage', 'Intégration calendrier', 'API accès', 'Manager dédié', 'SLA 2h garanti'],
    highlighted: false,
  },
];

const MOCK_LEADS = [
  { id: 1, car: 'Ferrari SF90', client: 'Thomas D.', date: '27 avr', type: 'Demande devis', status: 'new' },
  { id: 2, car: 'Porsche 911 Turbo S', client: 'Sophie M.', date: '26 avr', type: 'Réservation', status: 'confirmed' },
  { id: 3, car: 'Lamborghini Huracán', client: 'Marc L.', date: '25 avr', type: 'Demande devis', status: 'pending' },
];

const MOCK_ANNONCES_PENDING = [
  { id: 101, brand: 'Audi', model: 'R8', agency: 'Speed Rental Paris', city: 'Paris', price: 680, submitted: '27 avr 09:41', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=70' },
  { id: 102, brand: 'Porsche', model: 'Cayenne Turbo GT', agency: 'Lyon Prestige', city: 'Lyon', price: 490, submitted: '26 avr 17:22', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&q=70' },
  { id: 103, brand: 'Mercedes', model: 'AMG GT 63', agency: 'Marseille Luxe Auto', city: 'Marseille', price: 420, submitted: '26 avr 14:05', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=70' },
];

// ── Persistence layer (single-tenant template) ──────────────
const CARS_KEY = 'luxdrive_cars_v1';
const COMPANY_KEY = 'luxdrive_company_v1';
const AUTH_KEY = 'luxdrive_admin_authed_v1';

const DEFAULT_COMPANY = {
  name: 'LuxDrive',
  tagline: 'Location de voitures de prestige',
  city: 'Lyon',
  email: 'contact@luxdrive.fr',
  phone: '+33 4 78 00 00 00',
  address: '12 quai Saint-Antoine, 69002 Lyon',
  adminEmail: 'admin@luxdrive.fr',
  adminPassword: 'admin',
};

// Hydrate cars from localStorage (mutates MOCK_CARS array in place so refs stay valid)
try {
  const stored = localStorage.getItem(CARS_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      MOCK_CARS.length = 0;
      MOCK_CARS.push(...parsed);
    }
  }
} catch (e) { /* noop */ }

function persistCars() {
  try { localStorage.setItem(CARS_KEY, JSON.stringify(MOCK_CARS)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('luxdrive_cars_changed'));
}

function loadCompany() {
  try {
    const stored = localStorage.getItem(COMPANY_KEY);
    if (stored) return { ...DEFAULT_COMPANY, ...JSON.parse(stored) };
  } catch (e) {}
  return { ...DEFAULT_COMPANY };
}

function saveCompany(company) {
  try { localStorage.setItem(COMPANY_KEY, JSON.stringify(company)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('luxdrive_company_changed'));
}

function isAuthed() {
  try { return localStorage.getItem(AUTH_KEY) === 'true'; } catch (e) { return false; }
}
function setAuthed(v) {
  try { localStorage.setItem(AUTH_KEY, v ? 'true' : 'false'); } catch (e) {}
}

// React hooks for live updates
function useCars() {
  const [, force] = React.useState(0);
  React.useEffect(() => {
    const h = () => force(x => x + 1);
    window.addEventListener('luxdrive_cars_changed', h);
    return () => window.removeEventListener('luxdrive_cars_changed', h);
  }, []);
  return MOCK_CARS;
}

function useCompany() {
  const [c, setC] = React.useState(loadCompany);
  React.useEffect(() => {
    const h = () => setC(loadCompany());
    window.addEventListener('luxdrive_company_changed', h);
    return () => window.removeEventListener('luxdrive_company_changed', h);
  }, []);
  return c;
}

Object.assign(window, {
  MOCK_CARS, CITIES, CATEGORIES, BRANDS, AGENCIES, PLANS, MOCK_LEADS, MOCK_ANNONCES_PENDING,
  persistCars, loadCompany, saveCompany, isAuthed, setAuthed, useCars, useCompany,
  DEFAULT_COMPANY,
});
