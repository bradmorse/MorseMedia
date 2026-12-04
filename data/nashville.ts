// Brad's Nashville photographs (Update 9.8, December 4, 2026). They lead the home page right under the hero,
// open the portfolio header and back the Downtown & Midtown area page, because they show the city the business
// is based in. Web copies only (2048 px long side, WebP q84, no camera metadata); print masters stay separate.

export type NashvillePhoto = {
  slug: string;
  title: string;
  place: string; // short caption line
  image: string;
  alt: string;
  width: number;
  height: number;
  position?: string; // CSS object-position when a tile crops the photo
};

export const nashvillePhotos: NashvillePhoto[] = [
  {
    slug: 'nashville-skyline-from-the-bridge',
    title: 'Skyline from the bridge',
    place: 'Downtown & the Cumberland River',
    image: '/images/photos/nashville-skyline-from-the-bridge.webp',
    alt: 'The downtown Nashville skyline at sunset across the Cumberland River, framed by the steel truss and railing of the pedestrian bridge',
    width: 2048,
    height: 1365,
    position: '45% 50%',
  },
  {
    slug: 'parthenon-in-autumn',
    title: 'The Parthenon in autumn',
    place: 'Centennial Park',
    image: '/images/photos/parthenon-in-autumn.webp',
    alt: 'The Parthenon in Centennial Park framed by orange autumn leaves and a tree trunk',
    width: 2048,
    height: 1365,
    position: '45% 50%',
  },
  {
    slug: 'tower-through-the-leaves',
    title: 'Tower through the leaves',
    place: 'Nashville',
    image: '/images/photos/tower-through-the-leaves.webp',
    alt: 'A Gothic brick and limestone tower against a blue sky, framed by golden autumn oak leaves',
    width: 1602,
    height: 2048,
    position: '50% 30%',
  },
];

export const nashvillePhoto = (slug: string) => nashvillePhotos.find((photo) => photo.slug === slug);
