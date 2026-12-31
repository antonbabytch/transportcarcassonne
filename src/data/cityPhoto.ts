import type { CitySlug } from './cities';
import photos from './villePhotos.json';

export function cityPhoto(slug: CitySlug, lang: 'fr' | 'en') {
  const photo = photos[slug];
  const base = `/images/villes/${slug}`;
  return {
    ...photo,
    src: `${base}.webp`,
    srcset: `${base}-720.webp 720w, ${base}.webp ${photo.width}w`,
    alt: photo[lang],
    title: decodeURIComponent(photo.source.split('/File:')[1]).replaceAll('_', ' '),
  };
}
