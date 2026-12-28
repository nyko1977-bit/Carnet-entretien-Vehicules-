import {
  Expense,
  ExpenseCategory,
  FuelType,
  MaintenanceReminder,
  ReminderCategory,
  TechnicalInspection,
  UrgencyStatus,
  Vehicle,
  VehicleType,
} from '../types/fleet';

export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  berline: 'Berline',
  break: 'Break / SW',
  citadine: 'Citadine',
  suv: 'SUV / 4x4',
  utilitaire: 'Utilitaire',
  moto: 'Moto / Scooter',
};

export const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  essence: 'Essence',
  diesel: 'Diesel',
  hybride: 'Hybride',
  electrique: 'Électrique',
  gpl: 'GPL / Bioéthanol',
};

export const REMINDER_CATEGORY_LABELS: Record<ReminderCategory, string> = {
  vidange: 'Vidange',
  revision: 'Révision complète',
  freins: 'Freinage',
  pneus: 'Pneumatiques',
  courroie: 'Distribution',
  filtres: 'Filtres',
  batterie: 'Batterie',
  autre: 'Autre entretien',
};

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  entretien: 'Entretien',
  controle_technique: 'Contrôle technique',
  carburant: 'Carburant / Recharge',
  assurance: 'Assurance',
  pneus: 'Pneumatiques',
  reparation: 'Réparation',
  peage_parking: 'Péage & parking',
  autre: 'Autre',
};

export const EXPENSE_CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  entretien: '#2563EB',
  controle_technique: '#0891B2',
  carburant: '#F59E0B',
  assurance: '#4F46E5',
  pneus: '#64748B',
  reparation: '#DC2626',
  peage_parking: '#0D9488',
  autre: '#94A3B8',
};

export const QUICK_BRANDS: string[] = [
  'BMW',
  'Mercedes-Benz',
  'Škoda',
  'Volkswagen',
  'Audi',
  'SEAT',
  'Opel',
  'Peugeot',
  'Citroën',
  'Renault',
];

export const POPULAR_BRANDS: string[] = [
  'BMW',
  'Škoda',
  'Volkswagen',
  'Audi',
  'SEAT',
  'Opel',
  'Peugeot',
  'Renault',
  'Citroën',
  'Toyota',
  'Dacia',
  'Mercedes-Benz',
  'Ford',
  'Hyundai',
  'Kia',
  'Tesla',
  'Nissan',
  'Mini',
  'Cupra',
  'Porsche',
  'Volvo',
  'Fiat',
  'Alfa Romeo',
  'Mazda',
  'Honda',
  'Yamaha',
  'Kawasaki',
  'Suzuki',
];

export const BRAND_MODEL_SUGGESTIONS: Record<string, string[]> = {
  bmw: [
    'Série 1 (E81/E87)',
    '130i (E87)',
    '135i Coupé (E82)',
    '1M Coupé (E82)',
    'Série 1 (F20/F21)',
    'M135i / M140i (F20)',
    'Série 1 (F40)',
    'M135i xDrive (F40)',
    'Série 1 (F70)',
    'Série 2 Coupé',
    'M2 (F87)',
    'M2 Competition (F87)',
    'M2 (G87)',
    'M240i',
    'Série 2 Active Tourer',
    'Série 2 Gran Tourer',
    'Série 2 Gran Coupé',
    'Série 3 (E36)',
    '325i / 328i (E36)',
    'M3 (E36)',
    'Série 3 (E46)',
    '330i / 330Ci (E46)',
    'M3 (E46)',
    'M3 CSL (E46)',
    'Série 3 (E90/E91)',
    '335i (E90/E92)',
    'M3 (E90/E92)',
    'Série 3 (F30/F31)',
    'M3 (F80)',
    'Série 3 (G20/G21)',
    'M3 (G80)',
    'M3 Touring (G81 Break)',
    'Série 3 Touring (Break)',
    'Série 3 Touring (E36/E46)',
    'Série 3 Touring (E91)',
    'Série 3 Touring (F31)',
    'Série 3 Touring (G21)',
    'Série 4 Coupé',
    'Série 4 Cabriolet',
    'Série 4 Gran Coupé',
    'M4 (F82)',
    'M4 (G82)',
    'Série 5 (E34)',
    'M5 (E34)',
    'Série 5 (E39)',
    'M5 (E39)',
    'Série 5 (E60/E61)',
    'M5 (E60 V10)',
    'Série 5 (F10/F11)',
    'M5 (F10)',
    'Série 5 (G30/G31)',
    'M5 (F90)',
    'Série 5 (G60/G61)',
    'M5 Touring (Break)',
    'Série 5 Touring (Break)',
    'Série 5 Touring (E61)',
    'Série 5 Touring (F11)',
    'Série 5 Touring (G31)',
    'Série 5 Touring (G61)',
    'Série 6 Coupé / Gran Coupé',
    'M6 (E63/F13)',
    'Série 7',
    'Série 8 (E31)',
    'Série 8 Coupé / Gran Coupé',
    'M8 Competition',
    'X1',
    'X2',
    'X3',
    'X3 M',
    'X4',
    'X4 M',
    'X5',
    'X5 M',
    'X6',
    'X6 M',
    'X7',
    'XM',
    'Z3 / Z3 M',
    'Z4 / Z4 M',
    'Z8',
    'i3',
    'i4 / i4 M50',
    'i5 / i5 M60',
    'i7',
    'iX',
    'iX1',
    'iX2',
    'iX3',
  ],
  'mercedes-benz': [
    '190E (W201)',
    '190E 2.5-16 Evo II',
    'Classe A (W168/W169)',
    'Classe A (W176)',
    'A45 AMG (W176)',
    'Classe A (W177)',
    'A35 AMG / A45 S AMG',
    'Classe B',
    'Classe C (W202)',
    'C36 AMG / C43 AMG (W202)',
    'Classe C (W203)',
    'C32 AMG / C55 AMG (W203)',
    'Classe C (W204)',
    'C63 AMG (W204)',
    'Classe C (W205)',
    'C63 S AMG (W205)',
    'Classe C (W206)',
    'Classe C Break (S204/S205/S206)',
    'CLK (W208/W209)',
    'CLK 55 / CLK 63 AMG',
    'CLA / CLA 45 AMG',
    'CLA Shooting Brake',
    'CLS (C219/C218/C257)',
    'CLS 55 / CLS 63 AMG',
    'Classe E (W124)',
    '500E (W124)',
    'Classe E (W210)',
    'E55 AMG (W210)',
    'Classe E (W211)',
    'E55 AMG / E63 AMG (W211)',
    'Classe E (W212)',
    'E63 AMG (W212)',
    'Classe E (W213)',
    'E63 S AMG (W213)',
    'Classe E (W214)',
    'Classe E Break (S212/S213/S214)',
    'Classe S (W140/W220/W221/W222/W223)',
    'S63 AMG / S65 AMG',
    'SLK / SLC',
    'SL (R129/R230/R231/R232)',
    'SLS AMG',
    'AMG GT / GT R / GT 63 S',
    'GLA / GLA 45 AMG',
    'GLB',
    'GLC / GLC 63 AMG',
    'GLE / GLE 63 AMG',
    'GLS',
    'Classe G / G63 AMG',
    'EQA / EQB / EQE / EQS',
    'Vito / Classe V',
  ],
  citroen: [
    'AX GTI / Sport',
    'Saxo',
    'Saxo VTS 8v / 16v',
    'ZX',
    'ZX Volcane / 16V',
    'BX GTI 16S',
    'Xantia',
    'Xantia Activa V6',
    'XM V6',
    'Xsara',
    'Xsara VTS 167ch',
    'Xsara Break',
    'Xsara Picasso',
    'C1',
    'C2',
    'C2 VTS',
    'C3 I / II / III / IV',
    'C3 Pluriel',
    'C3 Aircross',
    'DS3 / DS3 Racing',
    'C4 I',
    'C4 I VTS 180ch',
    'C4 II / III',
    'C4 Cactus',
    'C4 Picasso / SpaceTourer',
    'C5 I / II',
    'C5 Tourer (Break)',
    'C5 Aircross',
    'C5 X',
    'C6 V6',
    'C8 / Evasion',
    'Berlingo',
    'Jumpy / SpaceTourer',
    'Jumper',
  ],
  skoda: [
    'Citigo',
    'Citigo-e iV',
    'Fabia I',
    'Fabia II (2007–2014)',
    'Fabia 2011',
    'Fabia II RS',
    'Fabia III',
    'Fabia IV',
    'Fabia Combi (Break)',
    'Felicia',
    'Rapid',
    'Rapid Spaceback',
    'Scala',
    'Octavia I (1U)',
    'Octavia II (1Z)',
    'Octavia III (5E)',
    'Octavia 5E',
    'Octavia IV (NX)',
    'Octavia Combi (Break)',
    'Octavia Combi 5E',
    'Octavia 5E vRS Break',
    'Octavia Combi RS',
    'Octavia IV RS Combi',
    'Octavia RS',
    'Superb I',
    'Superb II',
    'Superb III',
    'Superb IV',
    'Superb Combi (Break)',
    'Roomster',
    'Yeti 4x4',
    'Kamiq',
    'Karoq 4x4',
    'Kodiaq',
    'Kodiaq RS 4x4',
    'Enyaq',
    'Enyaq Coupé RS',
    'Elroq',
  ],
  volkswagen: [
    'Up!',
    'e-Up!',
    'Lupo',
    'Fox',
    'Polo IV',
    'Polo V',
    'Polo VI',
    'Polo GTI',
    'Golf Mk1 GTI',
    'Golf Mk2 Phase 1 GTI',
    'Golf Mk2 Phase 2 GTI',
    'Golf Mk3 VR6',
    'Golf IV',
    'Golf 4 GTI',
    'Golf 4 R32',
    'Golf V',
    'Golf 5 (5 portes)',
    'Golf 5 R32',
    'Golf VI',
    'Golf 6 R',
    'Golf VII',
    'Golf 7.5 GTI TCR',
    'Golf VIII',
    'Golf SW (Break)',
    'Golf VII Variant SW',
    'Golf VIII Variant SW',
    'Golf Plus',
    'Golf Sportsvan',
    'Golf GTI',
    'Golf R',
    'Golf GTD',
    'Golf GTE',
    'New Beetle',
    'Coccinelle',
    'Scirocco',
    'Bora',
    'Jetta',
    'Passat B6',
    'Passat R36 Variant (Break)',
    'Passat B7',
    'Passat B8',
    'Passat B9',
    'Passat SW (Break)',
    'Passat Variant B8',
    'Passat Alltrack (Break)',
    'Passat CC',
    'CC',
    'Arteon',
    'Arteon Shooting Brake (Break)',
    'Phaeton',
    'Eos',
    'T-Cross',
    'Taigo',
    'T-Roc',
    'T-Roc Cabriolet',
    'Tiguan I',
    'Tiguan II',
    'Tiguan III',
    'Tiguan R',
    'Tiguan Allspace',
    'Touareg',
    'Touareg R',
    'Touran',
    'Sharan',
    'Caddy',
    'Transporter T4',
    'Transporter T5',
    'Transporter T6',
    'Transporter T6.1',
    'Transporter T7',
    'Multivan',
    'Caravelle',
    'California',
    'Crafter',
    'Amarok',
    'ID.3',
    'ID.4',
    'ID.5',
    'ID.7',
    'ID. Buzz',
  ],
  audi: [
    'A1',
    'A1 Sportback',
    'S1',
    'A2',
    'A3 (8L)',
    'A3 (8P)',
    'A3 (8V)',
    'A3 (8Y)',
    'A3 Sportback',
    'A3 Berline',
    'A3 Cabriolet',
    'S3',
    'S3 (8P)',
    'RS3',
    'A4 (B6)',
    'A4 (B7)',
    'A4 (B8)',
    'A4 (B9)',
    'A4 Avant (Break)',
    'A4 Allroad (Break)',
    'S4 B5 Berline',
    'S4 B5 Avant (Break)',
    'S4 Avant (Break)',
    'RS4 Avant (Break)',
    'S4',
    'RS4',
    'A5 Coupé',
    'A5 Sportback',
    'A5 Cabriolet',
    'S5',
    'RS5',
    'A6 (C6)',
    'A6 (C7)',
    'A6 (C8)',
    'A6 Avant (Break)',
    'A6 Allroad (Break)',
    'S6 Avant (Break)',
    'RS6 Avant (Break)',
    'S6',
    'RS6',
    'A7 Sportback',
    'S7',
    'RS7',
    'A8',
    'S8',
    'Q2',
    'SQ2',
    'Q3',
    'Q3 Sportback',
    'RS Q3',
    'Q4 e-tron',
    'Q4 Sportback e-tron',
    'Q5',
    'Q5 Sportback',
    'SQ5',
    'Q6 e-tron',
    'Q7',
    'SQ7',
    'Q8',
    'Q8 Sportback',
    'Q8 e-tron',
    'SQ8',
    'RS Q8',
    'e-tron',
    'e-tron GT',
    'RS e-tron GT',
    'TT Coupé',
    'TT Roadster',
    'TTS',
    'TT RS',
    'R8',
  ],
  seat: [
    'Mii',
    'Ibiza 6L',
    'Ibiza IV',
    'Ibiza V',
    'Leon 1M',
    'Leon Cupra R 1M',
    'Leon 1P Phase 1',
    'Leon 1P Phase 2',
    'Leon 1P Phase 2 Kit Linea R',
    'Leon 5F',
    'Leon Cupra 5F',
    'Leon KL',
    'Leon ST (Break)',
    'Leon 5F ST',
    'Leon KL Sportstourer',
    'Ibiza ST (Break)',
    'Exeo ST (Break)',
    'Toledo',
    'Altea',
    'Arona',
    'Ateca',
    'Tarraco',
    'Alhambra',
  ],
  opel: [
    'Adam',
    'Corsa D',
    'Corsa E',
    'Corsa F',
    'Corsa OPC',
    'Astra H',
    'Astra H Break',
    'Astra J',
    'Astra J OPC',
    'Astra J Sports Tourer (Break)',
    'Astra K',
    'Astra K Sports Tourer (Break)',
    'Astra L',
    'Astra L Sports Tourer (Break)',
    'Insignia',
    'Insignia OPC',
    'Insignia Sports Tourer (Break)',
    'Meriva',
    'Zafira',
    'Frontera (4x4 / SUV)',
    'Antara 4x4',
    'Crossland',
    'Mokka',
    'Mokka-e',
    'Grandland',
    'Grandland GSe 4x4',
    'Vivaro',
    'Calibra Turbo 4x4',
    'Combo',
  ],
  peugeot: [
    '106',
    '106 Rallye',
    '106 XSi',
    '106 S16',
    '107',
    '108',
    '1007',
    '205 GTI',
    '205 Rallye',
    '205 CTI',
    '206',
    '206 S16',
    '206 RC',
    '206 CC',
    '206 SW (Break)',
    '207 5 portes',
    '207 RC',
    '207 CC',
    '207 SW (Break)',
    '208 I',
    '208 GTi',
    '208 GTi by Peugeot Sport',
    '208 II',
    'e-208',
    '306',
    '306 XSi',
    '306 S16',
    '306 Cabriolet',
    '306 Break',
    '307',
    '307 CC',
    '307 SW (Break)',
    '308 I',
    '308 I GTi',
    '308 II',
    '308 II GT',
    '308 II GTi',
    '308 III',
    '308 SW (Break)',
    'e-308',
    '309 GTI',
    '309 GTI 16',
    '405 Mi16',
    '405 T16',
    '405 Break',
    '406',
    '406 Coupé V6',
    '406 Break',
    '407',
    '407 Coupé',
    '407 SW (Break)',
    '408',
    '508 I',
    '508 I SW (Break)',
    '508 II',
    '508 II SW (Break)',
    '508 PSE (Peugeot Sport Engineered)',
    '605',
    '607',
    '806',
    '807',
    'RCZ',
    'RCZ R',
    '2008 I',
    '2008 II',
    'e-2008',
    '3008 I',
    '3008 II',
    '3008 III',
    'e-3008',
    '4007',
    '4008',
    '5008 I',
    '5008 II',
    '5008 III',
    'Partner',
    'Rifter',
    'Expert',
    'Traveller',
    'Boxer',
  ],
  renault: [
    'Twingo',
    'Clio',
    'Clio Williams',
    'Clio RS',
    'Clio V6',
    'Clio III Estate (Break)',
    'Clio IV Estate (Break)',
    'Megane',
    '21 Turbo',
    'Megane RS Trophy',
    'Megane III Estate (Break)',
    'Megane IV Estate (Break)',
    'Laguna Estate (Break)',
    'Talisman Estate (Break)',
    'Captur',
    'Symbioz',
    'Scenic',
    'Kadjar',
    'Koleos 4x4',
    'Austral',
    'Rafale',
    'Arkana',
    'Espace VI (SUV)',
    'Zoe',
  ],
};

export interface CarColorPreset {
  name: string;
  hex: string;
}

export const CORE_CAR_COLORS: CarColorPreset[] = [
  { name: 'Noir', hex: '#18181B' },
  { name: 'Gris', hex: '#6B7280' },
  { name: 'Rouge', hex: '#DC2626' },
  { name: 'Jaune', hex: '#EAB308' },
  { name: 'Vert', hex: '#16A34A' },
  { name: 'Bleu', hex: '#2563EB' },
];

export const CAR_COLOR_PRESETS: CarColorPreset[] = [
  { name: 'Noir', hex: '#18181B' },
  { name: 'Gris', hex: '#6B7280' },
  { name: 'Rouge', hex: '#DC2626' },
  { name: 'Jaune', hex: '#EAB308' },
  { name: 'Vert', hex: '#16A34A' },
  { name: 'Bleu', hex: '#2563EB' },
  { name: 'Gris Argent', hex: '#CBD5E1' },
  { name: 'Gris Anthracite', hex: '#374151' },
  { name: 'Blanc', hex: '#F8FAFC' },
  { name: 'Bleu Nuit', hex: '#1E3A8A' },
  { name: 'Bordeaux', hex: '#7F1D1D' },
  { name: 'Vert Anglais', hex: '#14532D' },
  { name: 'Orange', hex: '#EA580C' },
  { name: 'Beige / Sable', hex: '#C2B280' },
];

export function inferColorHex(colorName?: string): string {
  if (!colorName) return '#6B7280';
  const c = normalizeText(colorName);
  if (c.includes('noir')) return '#18181B';
  if (c.includes('nardo')) return '#6B7280';
  if (c.includes('anthracite') || c.includes('graphite')) return '#374151';
  if (c.includes('argent') || c.includes('silver')) return '#CBD5E1';
  if (c.includes('gris')) return '#64748B';
  if (c.includes('blanc') || c.includes('nacre')) return '#F8FAFC';
  if (c.includes('bleu nuit') || c.includes('marine')) return '#1E3A8A';
  if (c.includes('bleu')) return '#2563EB';
  if (c.includes('bordeaux')) return '#7F1D1D';
  if (c.includes('rouge')) return '#DC2626';
  if (c.includes('vert anglais') || c.includes('fonce')) return '#14532D';
  if (c.includes('vert')) return '#16A34A';
  if (c.includes('orange')) return '#EA580C';
  if (c.includes('jaune')) return '#EAB308';
  if (c.includes('beige') || c.includes('sable')) return '#C2B280';
  return '#64748B';
}

export interface VehicleCatalogVisual {
  id: string;
  label: string;
  brand: string;
  model: string;
  color: string;
  colorHex: string;
  year: number;
  type: VehicleType;
  keywords: string[];
  brandKeywords?: string[];
  imageUrl: string;
}

export const VEHICLE_VISUAL_CATALOG: VehicleCatalogVisual[] = [
  {
    id: 'bmw_m3_e36',
    label: 'BMW M3 E36 · Jaune Dakar',
    brand: 'BMW',
    model: 'M3 (E36)',
    color: 'Jaune Dakar',
    colorHex: '#EAB308',
    year: 1995,
    type: 'berline',
    keywords: ['bmw', 'm3', 'e36'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m3_e36_yellow_1798444105994.jpg',
  },
  {
    id: 'bmw_m3_e46',
    label: 'BMW M3 E46 · Titan Silver',
    brand: 'BMW',
    model: 'M3 (E46)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2003,
    type: 'berline',
    keywords: ['bmw', 'm3', 'e46'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m3_e46_silver_1798444107291.jpg',
  },
  {
    id: 'bmw_m3_e92',
    label: 'BMW M3 E92 · Blanc Alpin',
    brand: 'BMW',
    model: 'M3 (E90/E92)',
    color: 'Blanc Alpin',
    colorHex: '#F8FAFC',
    year: 2011,
    type: 'berline',
    keywords: ['bmw', 'm3', 'e92'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m3_e92_white_1798446057036.jpg',
  },
  {
    id: 'bmw_sedan',
    label: 'BMW · Berline Argent',
    brand: 'BMW',
    model: 'Série 3 (G20/G21)',
    color: 'Gris Argent',
    colorHex: '#94A3B8',
    year: 2021,
    type: 'berline',
    keywords: ['bmw', 'serie 3'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_sedan_studio_1798402797657.jpg',
  },
  {
    id: 'bmw_m4_g82',
    label: 'BMW M4 Competition · Vert',
    brand: 'BMW',
    model: 'M4 (G82)',
    color: 'Vert Isle of Man',
    colorHex: '#15803D',
    year: 2022,
    type: 'berline',
    keywords: ['bmw', 'm4'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m4_g82_green_1798445228294.jpg',
  },
  {
    id: 'bmw_z4m_coupe',
    label: 'BMW Z4 M Coupé · Rouge Imola',
    brand: 'BMW',
    model: 'Z4 / Z4 M',
    color: 'Rouge Imola',
    colorHex: '#B91C1C',
    year: 2007,
    type: 'berline',
    keywords: ['bmw', 'z4'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_z4m_coupe_red_1798446427800.jpg',
  },
  {
    id: 'bmw_m2_f87',
    label: 'BMW M2 Competition · Bleu',
    brand: 'BMW',
    model: 'M2 Competition (F87)',
    color: 'Bleu Long Beach',
    colorHex: '#0284C7',
    year: 2020,
    type: 'berline',
    keywords: ['bmw', 'm2'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m2_f87_blue_1798445360357.jpg',
  },
  {
    id: 'mercedes_190e_evo2',
    label: 'Mercedes 190E Evo II · Noir',
    brand: 'Mercedes-Benz',
    model: '190E 2.5-16 Evo II',
    color: 'Noir Bleu',
    colorHex: '#18181B',
    year: 1990,
    type: 'berline',
    keywords: ['mercedes', '190e'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_190e_evo2_black_1798444107657.jpg',
  },
  {
    id: 'bmw_m5_e39',
    label: 'BMW M5 E39 · Bleu Le Mans',
    brand: 'BMW',
    model: 'M5 (E39)',
    color: 'Bleu Le Mans',
    colorHex: '#1E40AF',
    year: 2000,
    type: 'berline',
    keywords: ['bmw', 'm5'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m5_e39_blue_1798444326820.jpg',
  },
  {
    id: 'bmw_m5_f90',
    label: 'BMW M5 Competition F90 · Noir',
    brand: 'BMW',
    model: 'M5 (F90)',
    color: 'Noir Saphir',
    colorHex: '#18181B',
    year: 2021,
    type: 'berline',
    keywords: ['bmw', 'm5', 'f90'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_m5_f90_black_1798445810551.jpg',
  },
  {
    id: 'bmw_x5m_f95',
    label: 'BMW X5 M · SUV / 4x4',
    brand: 'BMW',
    model: 'X5 M',
    color: 'Gris Donington',
    colorHex: '#6B7280',
    year: 2022,
    type: 'suv',
    keywords: ['bmw', 'x5'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_x5m_f95_grey_1798444326544.jpg',
  },
  {
    id: 'bmw_x3m',
    label: 'BMW X3 M · SUV Rouge Toronto',
    brand: 'BMW',
    model: 'X3 M',
    color: 'Rouge Toronto',
    colorHex: '#B91C1C',
    year: 2022,
    type: 'suv',
    keywords: ['bmw', 'x3'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_x3m_red_1798444792386.jpg',
  },
  {
    id: 'mercedes_gle63_amg',
    label: 'Mercedes-AMG GLE 63 S · Coupé SUV',
    brand: 'Mercedes-Benz',
    model: 'GLE / GLE 63 AMG',
    color: 'Gris Sélénite',
    colorHex: '#6B7280',
    year: 2022,
    type: 'suv',
    keywords: ['mercedes', 'gle'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_gle63_grey_1798444791984.jpg',
  },
  {
    id: 'mercedes_glc63_amg',
    label: 'Mercedes-AMG GLC 63 S · SUV Rouge',
    brand: 'Mercedes-Benz',
    model: 'GLC / GLC 63 AMG',
    color: 'Rouge Hyacinthe',
    colorHex: '#B91C1C',
    year: 2020,
    type: 'suv',
    keywords: ['mercedes', 'glc'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_glc63_amg_red_1798446057127.jpg',
  },
  {
    id: 'mercedes_g63_amg',
    label: 'Mercedes-AMG G 63 · 4x4 Noir',
    brand: 'Mercedes-Benz',
    model: 'Classe G / G63 AMG',
    color: 'Noir Obsidienne',
    colorHex: '#18181B',
    year: 2022,
    type: 'suv',
    keywords: ['mercedes', 'g63'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_g63_amg_black_1798444327237.jpg',
  },
  {
    id: 'mercedes_a45_amg',
    label: 'Mercedes-AMG A 45 S · Blanc',
    brand: 'Mercedes-Benz',
    model: 'A35 AMG / A45 S AMG',
    color: 'Blanc Digital',
    colorHex: '#F8FAFC',
    year: 2022,
    type: 'berline',
    keywords: ['mercedes', 'a45'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_a45_amg_white_1798444327983.jpg',
  },
  {
    id: 'mercedes_cla45_sb',
    label: 'Mercedes-AMG CLA 45 S · Shooting Brake',
    brand: 'Mercedes-Benz',
    model: 'CLA Shooting Brake',
    color: 'Jaune Soleil',
    colorHex: '#EAB308',
    year: 2022,
    type: 'break',
    keywords: ['mercedes', 'cla'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_cla45_sb_yellow_1798446202517.jpg',
  },
  {
    id: 'mercedes_c63_w204',
    label: 'Mercedes C63 AMG W204 · Blanc',
    brand: 'Mercedes-Benz',
    model: 'C63 AMG (W204)',
    color: 'Blanc Polaire',
    colorHex: '#F8FAFC',
    year: 2012,
    type: 'berline',
    keywords: ['mercedes', 'c63'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_c63_w204_white_1798444108140.jpg',
  },
  {
    id: 'mercedes_e63_w213',
    label: 'Mercedes-AMG E 63 S · Argent',
    brand: 'Mercedes-Benz',
    model: 'E63 S AMG (W213)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2022,
    type: 'berline',
    keywords: ['mercedes', 'e63'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_e63_w213_silver_1798445227754.jpg',
  },
  {
    id: 'mercedes_amg_gtr',
    label: 'Mercedes-AMG GT R · Vert Enfer',
    brand: 'Mercedes-Benz',
    model: 'AMG GT / GT R / GT 63 S',
    color: 'Vert Enfer Magno',
    colorHex: '#15803D',
    year: 2018,
    type: 'berline',
    keywords: ['mercedes', 'gt'],
    brandKeywords: ['mercedes'],
    imageUrl: '/src/assets/images/mercedes_amg_gtr_green_1798445502789.jpg',
  },
  {
    id: 'citroen_bx_gti16s',
    label: 'Citroën BX GTi 16S · Rouge',
    brand: 'Citroën',
    model: 'BX GTI 16S',
    color: 'Rouge Furio',
    colorHex: '#DC2626',
    year: 1991,
    type: 'berline',
    keywords: ['citroen', 'bx'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_bx_gti16s_red_1798444329526.jpg',
  },
  {
    id: 'citroen_ax_gti',
    label: 'Citroën AX GTi · Blanc Meije',
    brand: 'Citroën',
    model: 'AX GTI / Sport',
    color: 'Blanc Meije',
    colorHex: '#F8FAFC',
    year: 1992,
    type: 'citadine',
    keywords: ['citroen', 'ax'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_ax_gti_white_1798446200279.jpg',
  },
  {
    id: 'citroen_saxo_vts',
    label: 'Citroën Saxo VTS · Bleu',
    brand: 'Citroën',
    model: 'Saxo VTS 8v / 16v',
    color: 'Bleu Grand Pavois',
    colorHex: '#2563EB',
    year: 2000,
    type: 'citadine',
    keywords: ['citroen', 'saxo'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_saxo_vts_blue_1798444109042.jpg',
  },
  {
    id: 'citroen_xsara_vts',
    label: 'Citroën Xsara VTS · Jaune',
    brand: 'Citroën',
    model: 'Xsara VTS 167ch',
    color: 'Jaune Naissant',
    colorHex: '#CA8A04',
    year: 2001,
    type: 'berline',
    keywords: ['citroen', 'xsara'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_xsara_vts_yellow_1798444108668.jpg',
  },
  {
    id: 'citroen_c5_aircross',
    label: 'Citroën C5 Aircross · SUV Gris',
    brand: 'Citroën',
    model: 'C5 Aircross',
    color: 'Gris Platinium',
    colorHex: '#6B7280',
    year: 2022,
    type: 'suv',
    keywords: ['citroen', 'aircross'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_c5_aircross_grey_1798444328769.jpg',
  },
  {
    id: 'citroen_c3_aircross',
    label: 'Citroën C3 Aircross · SUV Blanc',
    brand: 'Citroën',
    model: 'C3 Aircross',
    color: 'Blanc Banquise',
    colorHex: '#F8FAFC',
    year: 2022,
    type: 'suv',
    keywords: ['citroen', 'c3', 'aircross'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_c3_aircross_white_1798445359503.jpg',
  },
  {
    id: 'citroen_ds3_racing',
    label: 'Citroën DS3 Racing · Noir & Orange',
    brand: 'Citroën',
    model: 'DS3 / DS3 Racing',
    color: 'Noir Obsidien',
    colorHex: '#18181B',
    year: 2012,
    type: 'citadine',
    keywords: ['citroen', 'ds3'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_ds3_racing_black_1798445505497.jpg',
  },
  {
    id: 'citroen_c4_vts',
    label: 'Citroën C4 I VTS 180 · Rouge',
    brand: 'Citroën',
    model: 'C4 I VTS 180ch',
    color: 'Rouge Lucifer',
    colorHex: '#B91C1C',
    year: 2005,
    type: 'berline',
    keywords: ['citroen', 'c4'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_c4_vts_red_1798445812941.jpg',
  },
  {
    id: 'citroen_zx_16v',
    label: 'Citroën ZX 16V · Vert Véga',
    brand: 'Citroën',
    model: 'ZX Volcane / 16V',
    color: 'Vert Véga',
    colorHex: '#14532D',
    year: 1995,
    type: 'berline',
    keywords: ['citroen', 'zx'],
    brandKeywords: ['citroen'],
    imageUrl: '/src/assets/images/citroen_zx_16v_green_1798446427713.jpg',
  },
  {
    id: 'vw_golf_mk1_gti',
    label: 'VW Golf Mk1 GTI · Rouge',
    brand: 'Volkswagen',
    model: 'Golf Mk1 GTI',
    color: 'Rouge Mars',
    colorHex: '#DC2626',
    year: 1982,
    type: 'citadine',
    keywords: ['volkswagen', 'golf', 'mk1'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk1_gti_red_1798443028654.jpg',
  },
  {
    id: 'vw_golf_mk2_p1_gti',
    label: 'VW Golf Mk2 Ph.1 GTI · Noir',
    brand: 'Volkswagen',
    model: 'Golf Mk2 Phase 1 GTI',
    color: 'Noir',
    colorHex: '#18181B',
    year: 1985,
    type: 'citadine',
    keywords: ['volkswagen', 'golf', 'mk2', 'phase 1'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk2_p1_gti_black_1798443029779.jpg',
  },
  {
    id: 'vw_golf_mk2_p2_gti',
    label: 'VW Golf Mk2 Ph.2 GTI · Noir',
    brand: 'Volkswagen',
    model: 'Golf Mk2 Phase 2 GTI',
    color: 'Noir',
    colorHex: '#18181B',
    year: 1990,
    type: 'citadine',
    keywords: ['volkswagen', 'golf', 'mk2', 'phase 2'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk2_p2_gti_black_1798443155219.jpg',
  },
  {
    id: 'vw_golf_mk3_vr6',
    label: 'VW Golf Mk3 VR6 · Noir',
    brand: 'Volkswagen',
    model: 'Golf Mk3 VR6',
    color: 'Noir',
    colorHex: '#18181B',
    year: 1994,
    type: 'berline',
    keywords: ['volkswagen', 'golf', 'mk3'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk3_vr6_black_1798443030712.jpg',
  },
  {
    id: 'vw_golf_mk4_gti',
    label: 'VW Golf 4 GTI · Noir',
    brand: 'Volkswagen',
    model: 'Golf 4 GTI',
    color: 'Noir',
    colorHex: '#18181B',
    year: 1999,
    type: 'berline',
    keywords: ['volkswagen', 'golf', '4', 'gti'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk4_gti_black_1798443156241.jpg',
  },
  {
    id: 'vw_golf_mk4_r32',
    label: 'VW Golf 4 R32 · Bleu',
    brand: 'Volkswagen',
    model: 'Golf 4 R32',
    color: 'Bleu Deep Pearl',
    colorHex: '#1D4ED8',
    year: 2003,
    type: 'berline',
    keywords: ['volkswagen', 'golf', 'r32', '4'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk4_r32_blue_1798443030272.jpg',
  },
  {
    id: 'vw_golf_mk5_r32',
    label: 'VW Golf 5 R32 · Bleu',
    brand: 'Volkswagen',
    model: 'Golf 5 R32',
    color: 'Bleu Deep Pearl',
    colorHex: '#1D4ED8',
    year: 2007,
    type: 'berline',
    keywords: ['volkswagen', 'golf', 'r32', '5'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk5_r32_blue_1798443031350.jpg',
  },
  {
    id: 'vw_golf_mk5_5d',
    label: 'VW Golf 5 5p · Noir',
    brand: 'Volkswagen',
    model: 'Golf 5 (5 portes)',
    color: 'Noir',
    colorHex: '#18181B',
    year: 2006,
    type: 'berline',
    keywords: ['volkswagen', 'golf', '5', 'portes'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk5_5d_black_1798443155827.jpg',
  },
  {
    id: 'vw_golf_mk6_r',
    label: 'VW Golf 6 R · Bleu',
    brand: 'Volkswagen',
    model: 'Golf 6 R',
    color: 'Bleu Rising',
    colorHex: '#2563EB',
    year: 2011,
    type: 'berline',
    keywords: ['volkswagen', 'golf', '6', 'r'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_mk6_r_blue_1798443030921.jpg',
  },
  {
    id: 'vw_golf7_gti_tcr',
    label: 'VW Golf 7.5 GTI TCR · Gris Pur',
    brand: 'Volkswagen',
    model: 'Golf 7.5 GTI TCR',
    color: 'Gris Pur',
    colorHex: '#6B7280',
    year: 2019,
    type: 'berline',
    keywords: ['volkswagen', 'golf', 'tcr'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf7_gti_tcr_grey_1798446058569.jpg',
  },
  {
    id: 'vw_bora',
    label: 'VW Bora · Noir',
    brand: 'Volkswagen',
    model: 'Bora',
    color: 'Noir',
    colorHex: '#18181B',
    year: 2001,
    type: 'berline',
    keywords: ['volkswagen', 'bora'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_bora_black_1798443156544.jpg',
  },
  {
    id: 'vw_golf',
    label: 'VW · Compacte Blanc/Argent',
    brand: 'Volkswagen',
    model: 'Golf VIII',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2021,
    type: 'berline',
    keywords: ['volkswagen', 'golf'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_studio_1798402798174.jpg',
  },
  {
    id: 'vw_touareg_r',
    label: 'VW Touareg R · SUV Bleu Lapiz',
    brand: 'Volkswagen',
    model: 'Touareg R',
    color: 'Bleu Lapiz',
    colorHex: '#1D4ED8',
    year: 2022,
    type: 'suv',
    keywords: ['volkswagen', 'touareg'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_touareg_r_blue_1798444481648.jpg',
  },
  {
    id: 'vw_tiguan_r',
    label: 'VW Tiguan R · SUV Blanc',
    brand: 'Volkswagen',
    model: 'Tiguan R',
    color: 'Blanc Oryx',
    colorHex: '#F8FAFC',
    year: 2022,
    type: 'suv',
    keywords: ['volkswagen', 'tiguan'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_tiguan_r_white_1798444790425.jpg',
  },
  {
    id: 'vw_scirocco_r',
    label: 'VW Scirocco R · Blanc Oryx',
    brand: 'Volkswagen',
    model: 'Scirocco',
    color: 'Blanc Oryx',
    colorHex: '#F8FAFC',
    year: 2015,
    type: 'berline',
    keywords: ['volkswagen', 'scirocco'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_scirocco_r_white_1798445503295.jpg',
  },
  {
    id: 'audi_s3_8p',
    label: 'Audi S3 8P · Argent',
    brand: 'Audi',
    model: 'S3 (8P)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2009,
    type: 'berline',
    keywords: ['audi', 's3'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_s3_8p_studio_1798443378832.jpg',
  },
  {
    id: 'audi_s4_b5_sedan',
    label: 'Audi S4 B5 · Berline',
    brand: 'Audi',
    model: 'S4 B5 Berline',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2000,
    type: 'berline',
    keywords: ['audi', 's4'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_s4_b5_sedan_1798443378937.jpg',
  },
  {
    id: 'audi_s4_b5_avant',
    label: 'Audi S4 B5 Avant · Break',
    brand: 'Audi',
    model: 'S4 B5 Avant (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2000,
    type: 'break',
    keywords: ['audi', 's4', 'b5'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_s4_b5_avant_1798443379692.jpg',
  },
  {
    id: 'audi_rs6_avant',
    label: 'Audi RS6 Avant · Break Gris',
    brand: 'Audi',
    model: 'RS6 Avant (Break)',
    color: 'Gris Daytona',
    colorHex: '#374151',
    year: 2022,
    type: 'break',
    keywords: ['audi', 'rs6'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_rs6_avant_darkgrey_1798445226346.jpg',
  },
  {
    id: 'audi_rs4_b8_avant',
    label: 'Audi RS4 Avant B8 · Break Bleu',
    brand: 'Audi',
    model: 'RS4 Avant (Break)',
    color: 'Bleu Sepang',
    colorHex: '#1D4ED8',
    year: 2013,
    type: 'break',
    keywords: ['audi', 'rs4'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_rs4_b8_avant_blue_1798446056083.jpg',
  },
  {
    id: 'audi_sportback',
    label: 'Audi · Sportback Argent',
    brand: 'Audi',
    model: 'A3 Sportback',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2022,
    type: 'berline',
    keywords: ['audi', 'a3'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_sportback_studio_1798402798083.jpg',
  },
  {
    id: 'audi_rs3_8y',
    label: 'Audi RS3 Sportback · Jaune',
    brand: 'Audi',
    model: 'RS3',
    color: 'Jaune Python',
    colorHex: '#EAB308',
    year: 2022,
    type: 'berline',
    keywords: ['audi', 'rs3'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_rs3_8y_yellow_1798445361618.jpg',
  },
  {
    id: 'audi_ttrs_8s',
    label: 'Audi TT RS Coupé · Rouge Tango',
    brand: 'Audi',
    model: 'TT RS',
    color: 'Rouge Tango',
    colorHex: '#DC2626',
    year: 2019,
    type: 'berline',
    keywords: ['audi', 'tt'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_ttrs_8s_red_1798445810019.jpg',
  },
  {
    id: 'audi_r8_v10',
    label: 'Audi R8 V10 Plus · Blanc Ibis',
    brand: 'Audi',
    model: 'R8',
    color: 'Blanc Ibis',
    colorHex: '#F8FAFC',
    year: 2018,
    type: 'berline',
    keywords: ['audi', 'r8'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_r8_v10_white_1798446201877.jpg',
  },
  {
    id: 'audi_rs_q8',
    label: 'Audi RS Q8 · SUV Gris Nardo',
    brand: 'Audi',
    model: 'RS Q8',
    color: 'Gris Nardo',
    colorHex: '#6B7280',
    year: 2022,
    type: 'suv',
    keywords: ['audi', 'q8'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_rs_q8_grey_1798444481353.jpg',
  },
  {
    id: 'audi_sq7',
    label: 'Audi SQ7 · 4x4 Bleu Navarre',
    brand: 'Audi',
    model: 'SQ7',
    color: 'Bleu Navarre',
    colorHex: '#1E3A8A',
    year: 2022,
    type: 'suv',
    keywords: ['audi', 'q7'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_sq7_blue_1798444790927.jpg',
  },
  {
    id: 'seat_ibiza_6l',
    label: 'SEAT Ibiza 6L · Noir',
    brand: 'SEAT',
    model: 'Ibiza 6L',
    color: 'Noir',
    colorHex: '#18181B',
    year: 2006,
    type: 'citadine',
    keywords: ['seat', 'ibiza', '6l'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_ibiza_6l_black_1798443378170.jpg',
  },
  {
    id: 'seat_leon_1p_phase1',
    label: 'SEAT Leon 1P Ph.1 · Noir',
    brand: 'SEAT',
    model: 'Leon 1P Phase 1',
    color: 'Noir Inferi',
    colorHex: '#18181B',
    year: 2007,
    type: 'berline',
    keywords: ['seat', 'leon', 'phase 1'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_1p_phase1_black_1798442153652.jpg',
  },
  {
    id: 'seat_leon_1m_cupra',
    label: 'SEAT Leon 1M Cupra R · Jaune',
    brand: 'SEAT',
    model: 'Leon Cupra R 1M',
    color: 'Jaune Ovni',
    colorHex: '#EAB308',
    year: 2003,
    type: 'berline',
    keywords: ['seat', 'leon', '1m'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_1m_cupra_yellow_1798446058083.jpg',
  },
  {
    id: 'seat_leon_1p_linear',
    label: 'SEAT Leon 1P Ph.2 · Kit Linea R Noir',
    brand: 'SEAT',
    model: 'Leon 1P Phase 2 Kit Linea R',
    color: 'Noir Inferi',
    colorHex: '#18181B',
    year: 2011,
    type: 'berline',
    keywords: ['seat', 'leon', 'linea'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_1p_linear_black_1798442410344.jpg',
  },
  {
    id: 'seat_leon_1p',
    label: 'SEAT Leon 1P Ph.2 · Noir',
    brand: 'SEAT',
    model: 'Leon 1P Phase 2',
    color: 'Noir Inferi',
    colorHex: '#18181B',
    year: 2010,
    type: 'berline',
    keywords: ['seat', 'leon', 'phase 2'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_1p_black_1798402317271.jpg',
  },
  {
    id: 'seat_leon_cupra_5f',
    label: 'SEAT Leon Cupra 5F · Bleu',
    brand: 'SEAT',
    model: 'Leon Cupra 5F',
    color: 'Bleu Mystère',
    colorHex: '#1E3A8A',
    year: 2018,
    type: 'berline',
    keywords: ['seat', 'leon', '5f'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_cupra_5f_blue_1798445810290.jpg',
  },
  {
    id: 'seat_ateca_fr',
    label: 'SEAT Ateca FR · SUV Rouge',
    brand: 'SEAT',
    model: 'Ateca',
    color: 'Rouge Velvet',
    colorHex: '#B91C1C',
    year: 2022,
    type: 'suv',
    keywords: ['seat', 'ateca'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_ateca_fr_red_1798444790214.jpg',
  },
  {
    id: 'skoda_octavia_5e',
    label: 'Škoda Octavia 5E · Gris Nardo',
    brand: 'Škoda',
    model: 'Octavia 5E',
    color: 'Gris Nardo',
    colorHex: '#6B7280',
    year: 2016,
    type: 'berline',
    keywords: ['skoda', 'octavia'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_octavia_5e_nardo_1798402318404.jpg',
  },
  {
    id: 'skoda_octavia_5e_vrs_break',
    label: 'Škoda Octavia 5E vRS · Gris Nardo Break',
    brand: 'Škoda',
    model: 'Octavia 5E vRS Break',
    color: 'Gris Nardo',
    colorHex: '#6B7280',
    year: 2016,
    type: 'break',
    keywords: ['skoda', 'octavia', 'vrs'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_octavia_5e_vrs_nardo_break_1798442153759.jpg',
  },
  {
    id: 'skoda_octavia_iv_rs',
    label: 'Škoda Octavia IV RS · Break Vert',
    brand: 'Škoda',
    model: 'Octavia IV RS Combi',
    color: 'Vert Mamba',
    colorHex: '#16A34A',
    year: 2022,
    type: 'break',
    keywords: ['skoda', 'octavia', 'combi', 'rs'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_octavia_iv_rs_green_1798445504350.jpg',
  },
  {
    id: 'opel_astra_j',
    label: 'Opel Astra J · Noir',
    brand: 'Opel',
    model: 'Astra J',
    color: 'Noir Saphir',
    colorHex: '#18181B',
    year: 2012,
    type: 'berline',
    keywords: ['opel', 'astra'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_astra_j_black_1798402319290.jpg',
  },
  {
    id: 'opel_astra_opc',
    label: 'Opel Astra J OPC · Bleu Ardennes',
    brand: 'Opel',
    model: 'Astra J OPC',
    color: 'Bleu Ardennes',
    colorHex: '#2563EB',
    year: 2014,
    type: 'berline',
    keywords: ['opel', 'opc'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_astra_opc_blue_1798445229157.jpg',
  },
  {
    id: 'opel_corsa_opc',
    label: 'Opel Corsa E OPC · Rouge Magma',
    brand: 'Opel',
    model: 'Corsa OPC',
    color: 'Rouge Magma',
    colorHex: '#DC2626',
    year: 2016,
    type: 'citadine',
    keywords: ['opel', 'corsa'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_corsa_opc_red_1798445504795.jpg',
  },
  {
    id: 'opel_insignia_opc',
    label: 'Opel Insignia OPC · Argent',
    brand: 'Opel',
    model: 'Insignia OPC',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2014,
    type: 'berline',
    keywords: ['opel', 'insignia'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_insignia_opc_silver_1798445812473.jpg',
  },
  {
    id: 'opel_calibra_turbo',
    label: 'Opel Calibra Turbo 4x4 · Bleu',
    brand: 'Opel',
    model: 'Calibra Turbo 4x4',
    color: 'Bleu Spectral',
    colorHex: '#1E40AF',
    year: 1994,
    type: 'berline',
    keywords: ['opel', 'calibra'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_calibra_turbo_blue_1798446200807.jpg',
  },
  {
    id: 'opel_grandland_gse',
    label: 'Opel Grandland GSe · SUV Blanc',
    brand: 'Opel',
    model: 'Grandland GSe 4x4',
    color: 'Blanc Nacré',
    colorHex: '#F8FAFC',
    year: 2023,
    type: 'suv',
    keywords: ['opel', 'grandland'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_grandland_gse_white_1798444482094.jpg',
  },
  {
    id: 'opel_mokka_gs',
    label: 'Opel Mokka GS · SUV Vert',
    brand: 'Opel',
    model: 'Mokka',
    color: 'Vert Matcha',
    colorHex: '#16A34A',
    year: 2022,
    type: 'suv',
    keywords: ['opel', 'mokka'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_mokka_gs_green_1798445360435.jpg',
  },
  {
    id: 'skoda_kodiaq_rs',
    label: 'Škoda Kodiaq RS · 4x4 Rouge',
    brand: 'Škoda',
    model: 'Kodiaq RS 4x4',
    color: 'Rouge Velvet',
    colorHex: '#B91C1C',
    year: 2022,
    type: 'suv',
    keywords: ['skoda', 'kodiaq'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_kodiaq_rs_red_1798444481257.jpg',
  },
  {
    id: 'skoda_karoq_sportline',
    label: 'Škoda Karoq Sportline · SUV Bleu',
    brand: 'Škoda',
    model: 'Karoq 4x4',
    color: 'Bleu Race',
    colorHex: '#1D4ED8',
    year: 2022,
    type: 'suv',
    keywords: ['skoda', 'karoq'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_karoq_sportline_blue_1798445359044.jpg',
  },
  {
    id: 'skoda_fabia_2011',
    label: 'Škoda Fabia 2011 · Noir toit blanc',
    brand: 'Škoda',
    model: 'Fabia 2011',
    color: 'Noir / Toit blanc',
    colorHex: '#18181B',
    year: 2011,
    type: 'citadine',
    keywords: ['skoda', 'fabia'],
    imageUrl: '/src/assets/images/skoda_fabia_2011_bw_1798402318975.jpg',
  },
  {
    id: 'skoda_fabia_rs',
    label: 'Škoda Fabia II RS · Jaune Sprint',
    brand: 'Škoda',
    model: 'Fabia II RS',
    color: 'Jaune Sprint',
    colorHex: '#EAB308',
    year: 2011,
    type: 'citadine',
    keywords: ['skoda', 'fabia', 'rs'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_fabia_rs_yellow_1798446201716.jpg',
  },
  {
    id: 'peugeot_205_gti',
    label: 'Peugeot 205 GTI 1.9 · Rouge',
    brand: 'Peugeot',
    model: '205 GTI',
    color: 'Rouge Vallelunga',
    colorHex: '#DC2626',
    year: 1990,
    type: 'citadine',
    keywords: ['peugeot', '205'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_205_gti_red_1798443942095.jpg',
  },
  {
    id: 'peugeot_309_gti16',
    label: 'Peugeot 309 GTI 16 · Bleu Miami',
    brand: 'Peugeot',
    model: '309 GTI 16',
    color: 'Bleu Miami',
    colorHex: '#0284C7',
    year: 1991,
    type: 'berline',
    keywords: ['peugeot', '309'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_309_gti16_blue_1798443944592.jpg',
  },
  {
    id: 'peugeot_405_mi16',
    label: 'Peugeot 405 Mi16 · Argent',
    brand: 'Peugeot',
    model: '405 Mi16',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 1992,
    type: 'berline',
    keywords: ['peugeot', '405'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_405_mi16_red_1798443943499.jpg',
  },
  {
    id: 'peugeot_405_t16',
    label: 'Peugeot 405 T16 · Vert Sorrento',
    brand: 'Peugeot',
    model: '405 T16',
    color: 'Vert Sorrento',
    colorHex: '#14532D',
    year: 1993,
    type: 'berline',
    keywords: ['peugeot', '405', 't16'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_405_t16_green_1798446199753.jpg',
  },
  {
    id: 'peugeot_106_s16',
    label: 'Peugeot 106 S16 · Bleu Maurice',
    brand: 'Peugeot',
    model: '106 S16',
    color: 'Bleu Maurice',
    colorHex: '#1E3A8A',
    year: 1998,
    type: 'citadine',
    keywords: ['peugeot', '106'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_106_s16_blue_1798443618941.jpg',
  },
  {
    id: 'peugeot_306_s16',
    label: 'Peugeot 306 S16 · Bleu',
    brand: 'Peugeot',
    model: '306 S16',
    color: 'Bleu Argent',
    colorHex: '#7BA7C9',
    year: 1998,
    type: 'berline',
    keywords: ['peugeot', '306'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_306_s16_blue_1798443619214.jpg',
  },
  {
    id: 'peugeot_306_cabrio',
    label: 'Peugeot 306 Cabriolet · Jaune',
    brand: 'Peugeot',
    model: '306 Cabriolet',
    color: 'Jaune Vermeer',
    colorHex: '#EAB308',
    year: 1999,
    type: 'berline',
    keywords: ['peugeot', '306', 'cabriolet'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_306_cabrio_yellow_1798446429729.jpg',
  },
  {
    id: 'peugeot_406_coupe',
    label: 'Peugeot 406 Coupé V6 · Argent',
    brand: 'Peugeot',
    model: '406 Coupé V6',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 1999,
    type: 'berline',
    keywords: ['peugeot', '406'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_406_coupe_silver_1798443620035.jpg',
  },
  {
    id: 'peugeot_206_rc',
    label: 'Peugeot 206 RC · Bleu Égée',
    brand: 'Peugeot',
    model: '206 RC',
    color: 'Bleu Égée',
    colorHex: '#2563EB',
    year: 2004,
    type: 'citadine',
    keywords: ['peugeot', '206'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_206_rc_blue_1798443620139.jpg',
  },
  {
    id: 'peugeot_207_rc',
    label: 'Peugeot 207 RC · Noir',
    brand: 'Peugeot',
    model: '207 RC',
    color: 'Noir Obsidien',
    colorHex: '#18181B',
    year: 2008,
    type: 'citadine',
    keywords: ['peugeot', '207', 'rc'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_207_rc_black_1798443944792.jpg',
  },
  {
    id: 'peugeot_207_red',
    label: 'Peugeot 207 5p · Rouge',
    brand: 'Peugeot',
    model: '207 5 portes',
    color: 'Rouge Aden',
    colorHex: '#DC2626',
    year: 2009,
    type: 'citadine',
    keywords: ['peugeot', '207'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_207_red_5d_1798402318926.jpg',
  },
  {
    id: 'peugeot_rcz_r',
    label: 'Peugeot RCZ R · Blanc Opale',
    brand: 'Peugeot',
    model: 'RCZ R',
    color: 'Blanc Opale',
    colorHex: '#F8FAFC',
    year: 2015,
    type: 'berline',
    keywords: ['peugeot', 'rcz'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_rcz_r_white_1798443944839.jpg',
  },
  {
    id: 'peugeot_208_gti',
    label: 'Peugeot 208 GTi · Rouge Rubi',
    brand: 'Peugeot',
    model: '208 GTi',
    color: 'Rouge Rubi',
    colorHex: '#B91C1C',
    year: 2016,
    type: 'citadine',
    keywords: ['peugeot', '208'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_208_gti_red_1798443621409.jpg',
  },
  {
    id: 'peugeot_308_gti',
    label: 'Peugeot 308 GTi · Gris Artense',
    brand: 'Peugeot',
    model: '308 II GTi',
    color: 'Gris Artense',
    colorHex: '#6B7280',
    year: 2018,
    type: 'berline',
    keywords: ['peugeot', '308'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_308_gti_silver_1798443621606.jpg',
  },
  {
    id: 'peugeot_508_pse',
    label: 'Peugeot 508 PSE · Gris Selenium',
    brand: 'Peugeot',
    model: '508 PSE (Peugeot Sport Engineered)',
    color: 'Gris Selenium',
    colorHex: '#6B7280',
    year: 2022,
    type: 'berline',
    keywords: ['peugeot', '508'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_508_pse_grey_1798443944790.jpg',
  },
  {
    id: 'peugeot_3008_gt',
    label: 'Peugeot 3008 GT · SUV Bleu',
    brand: 'Peugeot',
    model: '3008 III',
    color: 'Bleu Obsession',
    colorHex: '#1E40AF',
    year: 2024,
    type: 'suv',
    keywords: ['peugeot', '3008'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_3008_gt_blue_1798444482471.jpg',
  },
  {
    id: 'peugeot_5008_gt',
    label: 'Peugeot 5008 GT · SUV Gris',
    brand: 'Peugeot',
    model: '5008 III',
    color: 'Gris Titane',
    colorHex: '#6B7280',
    year: 2024,
    type: 'suv',
    keywords: ['peugeot', '5008'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_5008_gt_grey_1798444791240.jpg',
  },
  {
    id: 'peugeot_2008_gt',
    label: 'Peugeot 2008 GT · SUV Orange',
    brand: 'Peugeot',
    model: '2008 II',
    color: 'Orange Fusion',
    colorHex: '#EA580C',
    year: 2022,
    type: 'suv',
    keywords: ['peugeot', '2008'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_2008_gt_orange_1798445229492.jpg',
  },
  {
    id: 'renault_megane4_rs',
    label: 'Renault Mégane 4 RS · Jaune Sirius',
    brand: 'Renault',
    model: 'Megane RS Trophy',
    color: 'Jaune Sirius',
    colorHex: '#EAB308',
    year: 2022,
    type: 'berline',
    keywords: ['renault', 'megane', 'rs'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_megane4_rs_yellow_1798445228565.jpg',
  },
  {
    id: 'renault_clio_v6',
    label: 'Renault Clio V6 Ph.2 · Bleu',
    brand: 'Renault',
    model: 'Clio V6',
    color: 'Bleu Iliade',
    colorHex: '#2563EB',
    year: 2004,
    type: 'citadine',
    keywords: ['renault', 'clio', 'v6'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_clio_v6_blue_1798445358418.jpg',
  },
  {
    id: 'renault_clio_williams',
    label: 'Renault Clio Williams · Bleu',
    brand: 'Renault',
    model: 'Clio Williams',
    color: 'Bleu Sports',
    colorHex: '#1E3A8A',
    year: 1993,
    type: 'citadine',
    keywords: ['renault', 'clio', 'williams'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_clio_williams_blue_1798446058288.jpg',
  },
  {
    id: 'renault_clio_rs',
    label: 'Renault Clio IV RS Trophy · Rouge',
    brand: 'Renault',
    model: 'Clio RS',
    color: 'Rouge Flamme',
    colorHex: '#DC2626',
    year: 2017,
    type: 'citadine',
    keywords: ['renault', 'clio'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_clio_rs_red_1798445504489.jpg',
  },
  {
    id: 'renault_21_turbo',
    label: 'Renault 21 Turbo · Blanc Glacier',
    brand: 'Renault',
    model: '21 Turbo',
    color: 'Blanc Glacier',
    colorHex: '#F8FAFC',
    year: 1990,
    type: 'berline',
    keywords: ['renault', '21'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_21_turbo_white_1798446426799.jpg',
  },
  {
    id: 'renault_megane_hatch',
    label: 'Renault Mégane IV · Berline',
    brand: 'Renault',
    model: 'Megane',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2020,
    type: 'berline',
    keywords: ['renault', 'megane'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_megane_hatch_1798403953986.jpg',
  },
  {
    id: 'renault_rafale',
    label: 'Renault Rafale · SUV Bleu Alpine',
    brand: 'Renault',
    model: 'Rafale',
    color: 'Bleu Satin Alpine',
    colorHex: '#2563EB',
    year: 2024,
    type: 'suv',
    keywords: ['renault', 'rafale'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_rafale_blue_1798444482957.jpg',
  },
  {
    id: 'renault_austral_alpine',
    label: 'Renault Austral Alpine · SUV Gris',
    brand: 'Renault',
    model: 'Austral',
    color: 'Gris Schiste Satin',
    colorHex: '#64748B',
    year: 2023,
    type: 'suv',
    keywords: ['renault', 'austral'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_austral_alpine_grey_1798445811529.jpg',
  },
  // Break / Touring / Combi / SW / Avant / ST / Estate studio visuals
  {
    id: 'bmw_touring_break',
    label: 'BMW Série 3 Touring · Break',
    brand: 'BMW',
    model: 'Série 3 Touring (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2021,
    type: 'break',
    keywords: ['bmw', 'touring'],
    brandKeywords: ['bmw'],
    imageUrl: '/src/assets/images/bmw_touring_break_1798403925364.jpg',
  },
  {
    id: 'skoda_octavia_combi',
    label: 'Škoda Octavia Combi · Break',
    brand: 'Škoda',
    model: 'Octavia Combi (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2021,
    type: 'break',
    keywords: ['skoda', 'combi'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_octavia_combi_1798403925720.jpg',
  },
  {
    id: 'skoda_superb_combi',
    label: 'Škoda Superb III Combi · Blanc',
    brand: 'Škoda',
    model: 'Superb Combi (Break)',
    color: 'Blanc Lune',
    colorHex: '#F8FAFC',
    year: 2020,
    type: 'break',
    keywords: ['skoda', 'superb', 'combi'],
    brandKeywords: ['skoda'],
    imageUrl: '/src/assets/images/skoda_superb_combi_white_1798446429412.jpg',
  },
  {
    id: 'vw_golf_sw',
    label: 'VW Golf VIII SW · Break',
    brand: 'Volkswagen',
    model: 'Golf SW (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2022,
    type: 'break',
    keywords: ['volkswagen', 'sw'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_golf_sw_1798403925947.jpg',
  },
  {
    id: 'vw_passat_r36_variant',
    label: 'VW Passat R36 Variant · Break Bleu',
    brand: 'Volkswagen',
    model: 'Passat R36 Variant (Break)',
    color: 'Bleu Biscay',
    colorHex: '#2563EB',
    year: 2009,
    type: 'break',
    keywords: ['volkswagen', 'passat', 'r36'],
    brandKeywords: ['volkswagen', 'vw'],
    imageUrl: '/src/assets/images/vw_passat_r36_variant_blue_1798446428798.jpg',
  },
  {
    id: 'audi_avant_break',
    label: 'Audi A4 Avant · Break',
    brand: 'Audi',
    model: 'A4 Avant (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2021,
    type: 'break',
    keywords: ['audi', 'avant'],
    brandKeywords: ['audi'],
    imageUrl: '/src/assets/images/audi_avant_break_1798403926315.jpg',
  },
  {
    id: 'seat_leon_st_break',
    label: 'SEAT Leon ST · Break',
    brand: 'SEAT',
    model: 'Leon ST (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2021,
    type: 'break',
    keywords: ['seat', 'st'],
    brandKeywords: ['seat'],
    imageUrl: '/src/assets/images/seat_leon_st_break_1798403938782.jpg',
  },
  {
    id: 'opel_astra_st_break',
    label: 'Opel Astra Sports Tourer · Break',
    brand: 'Opel',
    model: 'Astra K Sports Tourer (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2020,
    type: 'break',
    keywords: ['opel', 'tourer'],
    brandKeywords: ['opel'],
    imageUrl: '/src/assets/images/opel_astra_st_break_1798403938916.jpg',
  },
  {
    id: 'peugeot_308_sw_break',
    label: 'Peugeot 308 SW · Break',
    brand: 'Peugeot',
    model: '308 SW (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2020,
    type: 'break',
    keywords: ['peugeot', 'sw'],
    brandKeywords: ['peugeot'],
    imageUrl: '/src/assets/images/peugeot_308_sw_break_1798403939302.jpg',
  },
  {
    id: 'renault_megane_estate_break',
    label: 'Renault Mégane Estate · Break',
    brand: 'Renault',
    model: 'Megane IV Estate (Break)',
    color: 'Gris Argent',
    colorHex: '#CBD5E1',
    year: 2020,
    type: 'break',
    keywords: ['renault', 'estate'],
    brandKeywords: ['renault'],
    imageUrl: '/src/assets/images/renault_megane_estate_break_1798403940070.jpg',
  },
  {
    id: 'generic_hatch',
    label: 'DeLorean DMC-12 · Retour vers le futur',
    brand: '',
    model: '',
    color: 'Inox Brossé',
    colorHex: '#94A3B8',
    year: 1981,
    type: 'berline',
    keywords: ['delorean'],
    imageUrl: '/src/assets/images/delorean_time_machine_1798446666652.jpg',
  },
  {
    id: 'generic_suv',
    label: 'Tumbler (Scarab) · Batman Begins',
    brand: '',
    model: '',
    color: 'Noir Furtif Mat',
    colorHex: '#18181B',
    year: 2005,
    type: 'suv',
    keywords: ['tumbler'],
    imageUrl: '/src/assets/images/batman_tumbler_suv_1798446667127.jpg',
  },
  {
    id: 'generic_moto',
    label: 'Moto de Kaneda · Akira',
    brand: '',
    model: '',
    color: 'Rouge Carmin',
    colorHex: '#B91C1C',
    year: 1988,
    type: 'moto',
    keywords: ['akira'],
    imageUrl: '/src/assets/images/akira_kaneda_moto_1798446667389.jpg',
  },
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function canonicalizeBrand(brand: string): string {
  const b = normalizeText(brand);
  if (b === 'vw' || b === 'volks wagen' || b === 'volkswagen') return 'volkswagen';
  if (b === 'mercedes' || b === 'merc' || b === 'mercedes benz') return 'mercedes-benz';
  if (b === 'citroen') return 'citroen';
  return b;
}

export function getModelSuggestions(brand: string): string[] {
  const key = canonicalizeBrand(brand);
  return BRAND_MODEL_SUGGESTIONS[key] || [];
}

export function isBreakModelName(model: string): boolean {
  const m = normalizeText(model);
  return /\b(break|touring|combi|avant|sw|variant|estate|sports?\s*tourer|tourer|shooting\s*brake|alltrack|allroad|st)\b/.test(
    m
  );
}

export function isSuvModelName(model: string): boolean {
  const m = normalizeText(model);
  return /\b(suv|4x4|x[1-7]|xm|ix[1-3]?|q[2-8]|sq[2-8]|rs\s*q[38]|classe\s*g|g\s*63|gl[abces]|tiguan|touareg|t-roc|t-cross|taigo|kodiaq|karoq|kamiq|yeti|enyaq|elroq|ateca|arona|tarraco|mokka|crossland|grandland|frontera|antara|2008|3008|4007|4008|5008|aircross|captur|kadjar|koleos|austral|rafale|arkana|symbioz)\b/.test(
    m
  );
}

export function matchCatalogVisual(
  brand: string,
  model: string,
  type?: VehicleType
): VehicleCatalogVisual | undefined {
  const normBrand = canonicalizeBrand(brand);
  const normModel = normalizeText(model);
  const combined = `${normBrand} ${normModel}`.trim();
  const wantsBreak = type === 'break' || isBreakModelName(normModel);
  const wantsSuv = type === 'suv' || (!wantsBreak && isSuvModelName(normModel));

  if (combined) {
    // 1. Exact brand + model keyword match (pick most specific entry with highest keyword count)
    const exactMatches = VEHICLE_VISUAL_CATALOG.filter(
      (entry) =>
        entry.keywords.length > 0 &&
        (!wantsBreak || entry.type === 'break') &&
        (!wantsSuv || entry.type === 'suv') &&
        entry.keywords.every((kw) => combined.includes(kw))
    ).sort((a, b) => b.keywords.length - a.keywords.length);
    if (exactMatches.length > 0) return exactMatches[0];

    // 2. If user chose or typed a break model, prefer the matching brand's break visual
    if (wantsBreak) {
      const brandBreak = VEHICLE_VISUAL_CATALOG.find(
        (entry) =>
          entry.type === 'break' &&
          entry.brandKeywords?.some((bk) => normBrand === bk || normBrand.includes(bk))
      );
      if (brandBreak) return brandBreak;
    }

    // 2b. If user chose or typed an SUV / 4x4 model, prefer the matching brand's SUV visual
    if (wantsSuv) {
      const brandSuv = VEHICLE_VISUAL_CATALOG.find(
        (entry) =>
          entry.type === 'suv' &&
          entry.brandKeywords?.some((bk) => normBrand === bk || normBrand.includes(bk))
      );
      if (brandSuv) return brandSuv;
    }

    // 3. Brand-level fallback matching requested category
    if (type !== 'suv' && type !== 'moto' && type !== 'utilitaire') {
      const brandMatch = VEHICLE_VISUAL_CATALOG.find(
        (entry) =>
          (wantsBreak ? entry.type === 'break' : entry.type !== 'break' && entry.type !== 'suv') &&
          entry.brandKeywords &&
          entry.brandKeywords.some((bk) => normBrand === bk || normBrand.includes(bk))
      );
      if (brandMatch) return brandMatch;
    }
  }

  // 4. Body type fallback
  if (type === 'moto') return VEHICLE_VISUAL_CATALOG.find((e) => e.id === 'generic_moto');
  if (type === 'break' || wantsBreak) {
    return VEHICLE_VISUAL_CATALOG.find((e) => e.id === 'skoda_octavia_combi');
  }
  if (type === 'suv' || type === 'utilitaire') {
    return VEHICLE_VISUAL_CATALOG.find((e) => e.id === 'generic_suv');
  }
  return VEHICLE_VISUAL_CATALOG.find((e) => e.id === 'generic_hatch');
}

const DEFAULT_IMAGES: Record<VehicleType, string> = {
  berline: '/src/assets/images/delorean_time_machine_1798446666652.jpg',
  break: '/src/assets/images/skoda_octavia_combi_1798403925720.jpg',
  citadine: '/src/assets/images/delorean_time_machine_1798446666652.jpg',
  suv: '/src/assets/images/batman_tumbler_suv_1798446667127.jpg',
  utilitaire: '/src/assets/images/batman_tumbler_suv_1798446667127.jpg',
  moto: '/src/assets/images/akira_kaneda_moto_1798446667389.jpg',
};

export function getVehicleDefaultImage(type: VehicleType): string {
  return DEFAULT_IMAGES[type];
}

export function generateId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseISO: string, days: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function addMonthsISO(baseISO: string, months: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1 + months, d);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function diffDaysFromToday(targetISO: string): number {
  const today = todayISO();
  const [ty, tm, td] = today.split('-').map(Number);
  const [y, m, d] = targetISO.split('-').map(Number);
  const a = Date.UTC(ty, tm - 1, td);
  const b = Date.UTC(y, m - 1, d);
  return Math.round((b - a) / 86400000);
}

export function formatKm(value: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(Math.round(value))} km`;
}

export function formatCurrency(value: number, decimals = 0): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatDateFr(iso?: string): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(y, m - 1, d));
}

export function formatPlate(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (/^[A-Z]{2}\d{3}[A-Z]{2}$/.test(cleaned)) {
    return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 5)}-${cleaned.slice(5, 7)}`;
  }
  return raw.toUpperCase().trim();
}

export interface StatusEvaluation {
  status: UrgencyStatus;
  label: string;
  detail: string;
  daysLeft?: number;
  kmLeft?: number;
  urgencyScore: number; // Lower = more urgent
}

export function evaluateReminder(
  reminder: MaintenanceReminder,
  vehicle: Vehicle
): StatusEvaluation {
  let kmStatus: UrgencyStatus = 'ok';
  let dateStatus: UrgencyStatus = 'ok';
  let kmLeft: number | undefined;
  let daysLeft: number | undefined;

  if (typeof reminder.dueMileage === 'number') {
    kmLeft = reminder.dueMileage - vehicle.mileage;
    if (kmLeft <= 0) kmStatus = 'overdue';
    else if (kmLeft <= 1500) kmStatus = 'due_soon';
  }

  if (reminder.dueDate) {
    daysLeft = diffDaysFromToday(reminder.dueDate);
    if (daysLeft < 0) dateStatus = 'overdue';
    else if (daysLeft <= 30) dateStatus = 'due_soon';
  }

  let status: UrgencyStatus = 'ok';
  if (kmStatus === 'overdue' || dateStatus === 'overdue') status = 'overdue';
  else if (kmStatus === 'due_soon' || dateStatus === 'due_soon') status = 'due_soon';

  const parts: string[] = [];
  if (typeof kmLeft === 'number') {
    if (kmLeft <= 0) parts.push(`dépassé de ${formatKm(Math.abs(kmLeft))}`);
    else parts.push(`dans ${formatKm(kmLeft)}`);
  }
  if (typeof daysLeft === 'number') {
    if (daysLeft < 0) parts.push(`en retard de ${Math.abs(daysLeft)} j`);
    else if (daysLeft === 0) parts.push("aujourd'hui");
    else parts.push(`dans ${daysLeft} j`);
  }

  const label =
    status === 'overdue'
      ? 'En retard'
      : status === 'due_soon'
        ? 'Échéance proche'
        : 'À jour';

  // Compute comparable score for sorting
  let urgencyScore = 999999;
  if (typeof daysLeft === 'number') urgencyScore = Math.min(urgencyScore, daysLeft);
  if (typeof kmLeft === 'number') urgencyScore = Math.min(urgencyScore, Math.round(kmLeft / 40));

  return {
    status,
    label,
    detail: parts.length ? parts.join(' · ') : 'Planifié',
    daysLeft,
    kmLeft,
    urgencyScore,
  };
}

export function evaluateInspectionDate(nextInspectionDate?: string): StatusEvaluation {
  if (!nextInspectionDate) {
    return {
      status: 'ok',
      label: 'Non renseigné',
      detail: 'Ajoutez la date du prochain CT',
      urgencyScore: 999999,
    };
  }
  const daysLeft = diffDaysFromToday(nextInspectionDate);
  if (daysLeft < 0) {
    return {
      status: 'overdue',
      label: 'CT dépassé',
      detail: `en retard de ${Math.abs(daysLeft)} j`,
      daysLeft,
      urgencyScore: daysLeft,
    };
  }
  if (daysLeft === 0) {
    return {
      status: 'overdue',
      label: "CT aujourd'hui",
      detail: formatDateFr(nextInspectionDate),
      daysLeft,
      urgencyScore: 0,
    };
  }
  if (daysLeft <= 45) {
    return {
      status: 'due_soon',
      label: 'CT proche',
      detail: `dans ${daysLeft} j · ${formatDateFr(nextInspectionDate)}`,
      daysLeft,
      urgencyScore: daysLeft,
    };
  }
  return {
    status: 'ok',
    label: 'CT valide',
    detail: `dans ${daysLeft} j · ${formatDateFr(nextInspectionDate)}`,
    daysLeft,
    urgencyScore: daysLeft,
  };
}

export function getVehicleOverallStatus(
  vehicle: Vehicle,
  reminders: MaintenanceReminder[]
): {
  status: UrgencyStatus;
  label: string;
  nextItemText: string;
  overdueCount: number;
  soonCount: number;
  ctEval: StatusEvaluation;
  serviceProgress: number; // 0..100 toward next service
} {
  const vehicleReminders = reminders.filter((r) => r.vehicleId === vehicle.id);
  const reminderEvals = vehicleReminders.map((r) => ({
    reminder: r,
    eval: evaluateReminder(r, vehicle),
  }));
  const ctEval = evaluateInspectionDate(vehicle.nextInspectionDate);

  const overdueCount =
    reminderEvals.filter((x) => x.eval.status === 'overdue').length +
    (ctEval.status === 'overdue' ? 1 : 0);
  const soonCount =
    reminderEvals.filter((x) => x.eval.status === 'due_soon').length +
    (ctEval.status === 'due_soon' ? 1 : 0);

  let status: UrgencyStatus = 'ok';
  if (overdueCount > 0) status = 'overdue';
  else if (soonCount > 0) status = 'due_soon';

  const label =
    status === 'overdue'
      ? overdueCount > 1
        ? `${overdueCount} retards`
        : 'En retard'
      : status === 'due_soon'
        ? soonCount > 1
          ? `${soonCount} échéances proches`
          : 'Échéance proche'
        : 'À jour';

  // Pick most urgent next action text
  const candidates: { score: number; text: string }[] = [];
  if (vehicle.nextInspectionDate) {
    candidates.push({
      score: ctEval.urgencyScore,
      text: `CT ${ctEval.detail}`,
    });
  }
  for (const item of reminderEvals) {
    candidates.push({
      score: item.eval.urgencyScore,
      text: `${item.reminder.title} ${item.eval.detail}`,
    });
  }
  candidates.sort((a, b) => a.score - b.score);

  // Estimate progress toward next mileage-based maintenance
  const kmReminder = reminderEvals
    .filter((x) => typeof x.reminder.dueMileage === 'number')
    .sort((a, b) => (a.eval.kmLeft ?? 999999) - (b.eval.kmLeft ?? 999999))[0];

  let serviceProgress = 30;
  if (kmReminder && typeof kmReminder.reminder.dueMileage === 'number') {
    const interval =
      kmReminder.reminder.intervalKm || vehicle.serviceIntervalKm || 15000;
    const kmLeft = kmReminder.reminder.dueMileage - vehicle.mileage;
    const done = Math.max(0, interval - Math.max(0, kmLeft));
    serviceProgress = Math.min(100, Math.max(4, Math.round((done / interval) * 100)));
  } else {
    const interval = vehicle.serviceIntervalKm || 15000;
    serviceProgress = Math.min(
      100,
      Math.max(8, Math.round(((vehicle.mileage % interval) / interval) * 100))
    );
  }

  return {
    status,
    label,
    nextItemText: candidates[0]?.text || 'Aucune échéance planifiée',
    overdueCount,
    soonCount,
    ctEval,
    serviceProgress,
  };
}

export function getVehicleCostPerKm(
  vehicle: Vehicle,
  expenses: Expense[]
): number | null {
  const vExpenses = expenses.filter((e) => e.vehicleId === vehicle.id);
  if (vExpenses.length === 0) return null;
  const total = vExpenses.reduce((s, e) => s + e.amount, 0);
  const kmValues = vExpenses
    .map((e) => e.mileage)
    .filter((v): v is number => typeof v === 'number' && v > 0);
  const minKm =
    typeof vehicle.initialMileage === 'number' && vehicle.initialMileage < vehicle.mileage
      ? vehicle.initialMileage
      : kmValues.length > 0
        ? Math.min(...kmValues)
        : Math.max(0, vehicle.mileage - 10000);
  const driven = vehicle.mileage - minKm;
  if (driven <= 100) return null;
  return total / driven;
}

export function getLatestInspection(
  vehicleId: string,
  inspections: TechnicalInspection[]
): TechnicalInspection | undefined {
  return inspections
    .filter((i) => i.vehicleId === vehicleId)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function getVehicleName(vehicle: Vehicle): string {
  return `${vehicle.brand} ${vehicle.model}`.trim();
}
