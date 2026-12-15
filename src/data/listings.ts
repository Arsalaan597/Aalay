/**
 * Illustrative demo listings and hero slides for Aalay (Sindhudurg).
 * Replace this file when connecting live inventory.
 * All prices, titles, areas, and generated images are illustrative placeholders only
 * and do not depict real properties or exact locations.
 */

export const TALUKAS = [
  'Devgad',
  'Malvan',
  'Vengurla',
  'Vaibhavwadi',
  'Kankavli',
  'Kudal',
  'Sawantwadi',
  'Dodamarg',
] as const;

export type Taluka = (typeof TALUKAS)[number];

export const TALUKA_BELTS: Record<Taluka, 'Coastal' | 'Inland / Ghat'> = {
  Devgad: 'Coastal',
  Malvan: 'Coastal',
  Vengurla: 'Coastal',
  Vaibhavwadi: 'Inland / Ghat',
  Kankavli: 'Inland / Ghat',
  Kudal: 'Inland / Ghat',
  Sawantwadi: 'Inland / Ghat',
  Dodamarg: 'Inland / Ghat',
};

export const TALUKA_NOTES: Record<Taluka, string> = {
  Devgad: 'Coastal plateau & orchards',
  Malvan: 'Coastal town & shore belt',
  Vengurla: 'Southern coast & groves',
  Vaibhavwadi: 'Northern Sahyadri foothills',
  Kankavli: 'Central transit & town hub',
  Kudal: 'Mid-district town & creeks',
  Sawantwadi: 'Southern hills & heritage town',
  Dodamarg: 'Forested ghat & river belt',
};

export const PROPERTY_TYPES = [
  'Independent Home',
  'Apartment',
  'NA Plot',
  'Land / Orchard',
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export type AreaBasis = 'carpet' | 'built-up' | 'plot' | 'land';
export type AreaUnit = 'sq ft' | 'guntha' | 'acre';

export interface GalleryImage {
  src: string;
  position: string;
  caption: string;
}

export interface DemoListing {
  id: string;
  title: string;
  taluka: Taluka;
  propertyType: PropertyType;
  priceInr: number;
  areaValue: number;
  areaUnit: AreaUnit;
  areaBasis: AreaBasis;
  configuration?: string;
  statusNote: string;
  photo: string;
  photoPosition: string;
  gallery: GalleryImage[];
  featured?: boolean;
  isDemo: true;
}

export interface HeroSlide {
  id: string;
  src: string;
  position: string;
  eyebrow: string;
  title: string;
  summary: string;
  filterType?: PropertyType;
}

const IMG = {
  heroCoast: {
    src: '/images/sindhudurg/hero-coast.jpg',
    position: '50% 55%',
    caption: 'Illustrative coastal Konkan home and palm surroundings (not an actual site photo)',
  },
  heroGhats: {
    src: '/images/sindhudurg/hero-ghats.jpg',
    position: '50% 50%',
    caption: 'Illustrative orchard path and Sahyadri foothills (not an actual site photo)',
  },
  heroTown: {
    src: '/images/sindhudurg/hero-town.jpg',
    position: '50% 50%',
    caption: 'Illustrative low-rise town apartment building (not an actual site photo)',
  },
  homeCourtyard: {
    src: '/images/sindhudurg/home-courtyard.jpg',
    position: '50% 50%',
    caption: 'Illustrative Konkan courtyard house with Mangalore tiles (not an actual site photo)',
  },
  homeVilla: {
    src: '/images/sindhudurg/home-villa.jpg',
    position: '50% 48%',
    caption: 'Illustrative contemporary coastal villa and garden (not an actual site photo)',
  },
  homeBungalow: {
    src: '/images/sindhudurg/home-bungalow.jpg',
    position: '50% 52%',
    caption: 'Illustrative foothill bungalow with laterite wall (not an actual site photo)',
  },
  aptVerandah: {
    src: '/images/sindhudurg/apt-verandah.jpg',
    position: '50% 45%',
    caption: 'Illustrative coastal apartment balconies and palms (not an actual site photo)',
  },
  aptTown: {
    src: '/images/sindhudurg/apt-town.jpg',
    position: '50% 45%',
    caption: 'Illustrative town residential apartment exterior (not an actual site photo)',
  },
  plotCoastal: {
    src: '/images/sindhudurg/plot-coastal.jpg',
    position: '50% 55%',
    caption: 'Illustrative level residential NA plot with laterite boundary (not an actual site photo)',
  },
  plotHillside: {
    src: '/images/sindhudurg/plot-hillside.jpg',
    position: '50% 50%',
    caption: 'Illustrative foothill residential plot and access road (not an actual site photo)',
  },
  landMango: {
    src: '/images/sindhudurg/land-mango.jpg',
    position: '50% 50%',
    caption: 'Illustrative Konkan mango orchard plateau (not an actual site photo)',
  },
  landCoconut: {
    src: '/images/sindhudurg/land-coconut.jpg',
    position: '50% 50%',
    caption: 'Illustrative coconut and cashew plantation valley (not an actual site photo)',
  },
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-coast',
    src: IMG.heroCoast.src,
    position: IMG.heroCoast.position,
    eyebrow: 'Coastal Homes',
    title: 'Konkan homes shaped by laterite, timber, and sea breeze',
    summary:
      'Explore independent houses and coastal villas across Devgad, Malvan, and Vengurla.',
    filterType: 'Independent Home',
  },
  {
    id: 'slide-ghats',
    src: IMG.heroGhats.src,
    position: IMG.heroGhats.position,
    eyebrow: 'Plots & Orchards',
    title: 'NA plots and plantation parcels from plateau to Sahyadri foothills',
    summary:
      'Compare land parcel types with guntha, acre, and plot square-foot areas.',
    filterType: 'Land / Orchard',
  },
  {
    id: 'slide-town',
    src: IMG.heroTown.src,
    position: IMG.heroTown.position,
    eyebrow: 'Town Apartments',
    title: 'Low-rise town living across Kankavli, Kudal, and Sawantwadi',
    summary:
      'Browse 2 BHK and 3 BHK apartments with carpet area clearly stated.',
    filterType: 'Apartment',
  },
];

export const DEMO_LISTINGS: DemoListing[] = [
  {
    id: 'sd-01',
    title: 'Coastal Courtyard 3 BHK House',
    taluka: 'Devgad',
    propertyType: 'Independent Home',
    priceInr: 7200000,
    areaValue: 1480,
    areaUnit: 'sq ft',
    areaBasis: 'built-up',
    configuration: '3 BHK',
    statusNote: 'Ready',
    photo: IMG.homeCourtyard.src,
    photoPosition: IMG.homeCourtyard.position,
    gallery: [IMG.homeCourtyard, IMG.heroCoast, IMG.plotCoastal],
    featured: true,
    isDemo: true,
  },
  {
    id: 'sd-02',
    title: 'Plateau Mango Orchard Parcel',
    taluka: 'Devgad',
    propertyType: 'Land / Orchard',
    priceInr: 5400000,
    areaValue: 1.5,
    areaUnit: 'acre',
    areaBasis: 'land',
    statusNote: 'Sample parcel',
    photo: IMG.landMango.src,
    photoPosition: IMG.landMango.position,
    gallery: [IMG.landMango, IMG.heroGhats, IMG.plotCoastal],
    isDemo: true,
  },
  {
    id: 'sd-03',
    title: 'Breezy Verandah 2 BHK Flat',
    taluka: 'Malvan',
    propertyType: 'Apartment',
    priceInr: 4600000,
    areaValue: 890,
    areaUnit: 'sq ft',
    areaBasis: 'carpet',
    configuration: '2 BHK',
    statusNote: 'Ready',
    photo: IMG.aptVerandah.src,
    photoPosition: IMG.aptVerandah.position,
    gallery: [IMG.aptVerandah, IMG.heroTown, IMG.heroCoast],
    isDemo: true,
  },
  {
    id: 'sd-04',
    title: 'Level Residential NA Plot',
    taluka: 'Malvan',
    propertyType: 'NA Plot',
    priceInr: 3200000,
    areaValue: 8,
    areaUnit: 'guntha',
    areaBasis: 'plot',
    statusNote: 'Sample NA plot',
    photo: IMG.plotCoastal.src,
    photoPosition: IMG.plotCoastal.position,
    gallery: [IMG.plotCoastal, IMG.heroCoast, IMG.plotHillside],
    isDemo: true,
  },
  {
    id: 'sd-05',
    title: 'Laterite-Walled 3 BHK Villa',
    taluka: 'Vengurla',
    propertyType: 'Independent Home',
    priceInr: 11500000,
    areaValue: 1820,
    areaUnit: 'sq ft',
    areaBasis: 'built-up',
    configuration: '3 BHK',
    statusNote: 'Ready',
    photo: IMG.homeVilla.src,
    photoPosition: IMG.homeVilla.position,
    gallery: [IMG.homeVilla, IMG.homeCourtyard, IMG.heroCoast],
    featured: true,
    isDemo: true,
  },
  {
    id: 'sd-06',
    title: 'Corner Garden NA Plot',
    taluka: 'Vengurla',
    propertyType: 'NA Plot',
    priceInr: 3900000,
    areaValue: 3600,
    areaUnit: 'sq ft',
    areaBasis: 'plot',
    statusNote: 'Sample NA plot',
    photo: IMG.plotHillside.src,
    photoPosition: IMG.plotHillside.position,
    gallery: [IMG.plotHillside, IMG.plotCoastal, IMG.landCoconut],
    isDemo: true,
  },
  {
    id: 'sd-07',
    title: 'Foothill Quiet 2 BHK Home',
    taluka: 'Vaibhavwadi',
    propertyType: 'Independent Home',
    priceInr: 3750000,
    areaValue: 1050,
    areaUnit: 'sq ft',
    areaBasis: 'built-up',
    configuration: '2 BHK',
    statusNote: 'Ready',
    photo: IMG.homeBungalow.src,
    photoPosition: IMG.homeBungalow.position,
    gallery: [IMG.homeBungalow, IMG.heroGhats, IMG.homeCourtyard],
    isDemo: true,
  },
  {
    id: 'sd-08',
    title: 'Ghat-View Plantation Land',
    taluka: 'Vaibhavwadi',
    propertyType: 'Land / Orchard',
    priceInr: 4200000,
    areaValue: 2,
    areaUnit: 'acre',
    areaBasis: 'land',
    statusNote: 'Sample parcel',
    photo: IMG.landCoconut.src,
    photoPosition: IMG.landCoconut.position,
    gallery: [IMG.landCoconut, IMG.heroGhats, IMG.landMango],
    isDemo: true,
  },
  {
    id: 'sd-09',
    title: 'Town Centre 2 BHK Apartment',
    taluka: 'Kankavli',
    propertyType: 'Apartment',
    priceInr: 4950000,
    areaValue: 940,
    areaUnit: 'sq ft',
    areaBasis: 'carpet',
    configuration: '2 BHK',
    statusNote: 'Ready',
    photo: IMG.aptTown.src,
    photoPosition: IMG.aptTown.position,
    gallery: [IMG.aptTown, IMG.heroTown, IMG.aptVerandah],
    isDemo: true,
  },
  {
    id: 'sd-10',
    title: 'Highway-Access NA Plot',
    taluka: 'Kankavli',
    propertyType: 'NA Plot',
    priceInr: 2900000,
    areaValue: 6,
    areaUnit: 'guntha',
    areaBasis: 'plot',
    statusNote: 'Sample NA plot',
    photo: IMG.plotHillside.src,
    photoPosition: IMG.plotHillside.position,
    gallery: [IMG.plotHillside, IMG.plotCoastal, IMG.heroGhats],
    isDemo: true,
  },
  {
    id: 'sd-11',
    title: 'Creek-Side 3 BHK Apartment',
    taluka: 'Kudal',
    propertyType: 'Apartment',
    priceInr: 6800000,
    areaValue: 1210,
    areaUnit: 'sq ft',
    areaBasis: 'carpet',
    configuration: '3 BHK',
    statusNote: 'Under construction',
    photo: IMG.heroTown.src,
    photoPosition: IMG.heroTown.position,
    gallery: [IMG.heroTown, IMG.aptVerandah, IMG.aptTown],
    isDemo: true,
  },
  {
    id: 'sd-12',
    title: 'Tiled-Roof 2 BHK Bungalow',
    taluka: 'Kudal',
    propertyType: 'Independent Home',
    priceInr: 6100000,
    areaValue: 1320,
    areaUnit: 'sq ft',
    areaBasis: 'built-up',
    configuration: '2 BHK',
    statusNote: 'Ready',
    photo: IMG.heroCoast.src,
    photoPosition: IMG.heroCoast.position,
    gallery: [IMG.heroCoast, IMG.homeBungalow, IMG.homeCourtyard],
    isDemo: true,
  },
  {
    id: 'sd-13',
    title: 'Heritage-Style 4 BHK Residence',
    taluka: 'Sawantwadi',
    propertyType: 'Independent Home',
    priceInr: 15800000,
    areaValue: 2350,
    areaUnit: 'sq ft',
    areaBasis: 'built-up',
    configuration: '4 BHK',
    statusNote: 'Ready',
    photo: IMG.homeVilla.src,
    photoPosition: IMG.homeVilla.position,
    gallery: [IMG.homeVilla, IMG.homeBungalow, IMG.heroGhats],
    isDemo: true,
  },
  {
    id: 'sd-14',
    title: 'Hillside Terrace 2 BHK Flat',
    taluka: 'Sawantwadi',
    propertyType: 'Apartment',
    priceInr: 5200000,
    areaValue: 960,
    areaUnit: 'sq ft',
    areaBasis: 'carpet',
    configuration: '2 BHK',
    statusNote: 'Ready',
    photo: IMG.aptVerandah.src,
    photoPosition: IMG.aptVerandah.position,
    gallery: [IMG.aptVerandah, IMG.aptTown, IMG.heroTown],
    isDemo: true,
  },
  {
    id: 'sd-15',
    title: 'Green-Belt Cashew & Coconut Land',
    taluka: 'Dodamarg',
    propertyType: 'Land / Orchard',
    priceInr: 8600000,
    areaValue: 3,
    areaUnit: 'acre',
    areaBasis: 'land',
    statusNote: 'Sample parcel',
    photo: IMG.landCoconut.src,
    photoPosition: IMG.landCoconut.position,
    gallery: [IMG.landCoconut, IMG.heroGhats, IMG.landMango],
    featured: true,
    isDemo: true,
  },
  {
    id: 'sd-16',
    title: 'Riverside NA Residential Plot',
    taluka: 'Dodamarg',
    propertyType: 'NA Plot',
    priceInr: 2650000,
    areaValue: 10,
    areaUnit: 'guntha',
    areaBasis: 'plot',
    statusNote: 'Sample NA plot',
    photo: IMG.plotCoastal.src,
    photoPosition: IMG.plotCoastal.position,
    gallery: [IMG.plotCoastal, IMG.plotHillside, IMG.heroGhats],
    isDemo: true,
  },
];
