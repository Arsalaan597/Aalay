export const LOCALITIES = [
  'Kalyani Nagar',
  'Baner',
  'Viman Nagar',
  'Bavdhan',
] as const;

export type Locality = (typeof LOCALITIES)[number];

export interface Listing {
  id: string;
  title: string;
  locality: Locality;
  bhk: number;
  price: number;
  carpetArea: number;
  possession: string;
  photo: string;
  photoPosition: string;
}

const PHOTOS = {
  p1: { src: '/images/properties/prop-01/exterior.jpg', pos: '50% 82%' },
  p2: { src: '/images/properties/prop-02/exterior.jpg', pos: '50% 35%' },
  p3: { src: '/images/properties/prop-03/exterior.jpg', pos: '50% 60%' },
  p4: { src: '/images/properties/prop-04/exterior.jpg', pos: '45% 42%' },
} as const;

export const LISTINGS: Listing[] = [
  {
    id: 'al-01',
    title: 'Gulmohar Terrace 3 BHK',
    locality: 'Kalyani Nagar',
    bhk: 3,
    price: 16500000,
    carpetArea: 1290,
    possession: 'Ready to move',
    photo: PHOTOS.p1.src,
    photoPosition: PHOTOS.p1.pos,
  },
  {
    id: 'al-02',
    title: 'Balewadi Highline 2 BHK',
    locality: 'Baner',
    bhk: 2,
    price: 9600000,
    carpetArea: 880,
    possession: 'Dec 2026',
    photo: PHOTOS.p2.src,
    photoPosition: PHOTOS.p2.pos,
  },
  {
    id: 'al-03',
    title: 'Clover East 3 BHK',
    locality: 'Viman Nagar',
    bhk: 3,
    price: 14200000,
    carpetArea: 1180,
    possession: 'Ready to move',
    photo: PHOTOS.p3.src,
    photoPosition: PHOTOS.p3.pos,
  },
  {
    id: 'al-04',
    title: 'Sahyadri Crest 2 BHK',
    locality: 'Bavdhan',
    bhk: 2,
    price: 7850000,
    carpetArea: 810,
    possession: 'Mar 2027',
    photo: PHOTOS.p4.src,
    photoPosition: PHOTOS.p4.pos,
  },
  {
    id: 'al-05',
    title: 'Mula Riverfront 4 BHK',
    locality: 'Kalyani Nagar',
    bhk: 4,
    price: 24500000,
    carpetArea: 1760,
    possession: 'Ready to move',
    photo: PHOTOS.p1.src,
    photoPosition: PHOTOS.p1.pos,
  },
  {
    id: 'al-06',
    title: 'Pancard Road 3 BHK',
    locality: 'Baner',
    bhk: 3,
    price: 13400000,
    carpetArea: 1140,
    possession: 'Jun 2027',
    photo: PHOTOS.p2.src,
    photoPosition: PHOTOS.p2.pos,
  },
  {
    id: 'al-07',
    title: 'Datta Mandir 2 BHK',
    locality: 'Viman Nagar',
    bhk: 2,
    price: 10500000,
    carpetArea: 910,
    possession: 'Ready to move',
    photo: PHOTOS.p3.src,
    photoPosition: PHOTOS.p3.pos,
  },
  {
    id: 'al-08',
    title: 'Pashan Hillview 3 BHK',
    locality: 'Bavdhan',
    bhk: 3,
    price: 11200000,
    carpetArea: 1090,
    possession: 'Dec 2026',
    photo: PHOTOS.p4.src,
    photoPosition: PHOTOS.p4.pos,
  },
  {
    id: 'al-09',
    title: 'Lane 7 Corner 2 BHK',
    locality: 'Kalyani Nagar',
    bhk: 2,
    price: 11800000,
    carpetArea: 940,
    possession: 'Ready to move',
    photo: PHOTOS.p1.src,
    photoPosition: PHOTOS.p1.pos,
  },
  {
    id: 'al-10',
    title: 'Sus Road Corner 3 BHK',
    locality: 'Baner',
    bhk: 3,
    price: 12600000,
    carpetArea: 1120,
    possession: 'Sep 2027',
    photo: PHOTOS.p2.src,
    photoPosition: PHOTOS.p2.pos,
  },
  {
    id: 'al-11',
    title: 'Symbiosis Enclave 3 BHK',
    locality: 'Viman Nagar',
    bhk: 3,
    price: 15800000,
    carpetArea: 1260,
    possession: 'Ready to move',
    photo: PHOTOS.p3.src,
    photoPosition: PHOTOS.p3.pos,
  },
  {
    id: 'al-12',
    title: 'Chandni Chowk 2 BHK',
    locality: 'Bavdhan',
    bhk: 2,
    price: 8400000,
    carpetArea: 845,
    possession: 'Ready to move',
    photo: PHOTOS.p4.src,
    photoPosition: PHOTOS.p4.pos,
  },
];
