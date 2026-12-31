import type { CitySlug } from './cities';
import photos from './villePhotos.json';

export function cityPhoto(slug: CitySlug, lang: 'fr' | 'en') {
  const photo = photos[slug];
  const base = `/images/villes/${slug}`;
  const revision = 'version' in photo ? `?v=${photo.version}` : '';
  const src = `${base}.webp${revision}`;
  const smallWidth = 'smallWidth' in photo ? photo.smallWidth : 720;
  return {
    ...photo,
    src,
    srcset: `${base}-${smallWidth}.webp${revision} ${smallWidth}w, ${src} ${photo.width}w`,
    alt: photo[lang],
    title: 'source' in photo ? decodeURIComponent(photo.source.split('/File:')[1]).replaceAll('_', ' ') : null,
  };
}
