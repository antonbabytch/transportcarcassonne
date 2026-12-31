import { getImage } from 'astro:assets';
import furniture from '../assets/box-carcassonne-montreal-mobilier.png';
import vehicles from '../assets/box-carcassonne-montreal-hayon.jpg';

const photos = {
  vehicles: {
    src: vehicles,
    en: 'A lorry with its tail lift lowered and a van by the storage unit in Carcassonne',
    fr: 'Camion avec hayon abaissé et fourgon devant le box de stockage à Carcassonne',
  },
  furniture: {
    src: furniture,
    en: 'Two people moving an armchair inside the storage unit in Carcassonne',
    fr: 'Deux personnes déplacent un fauteuil dans le box à Carcassonne',
  },
};

export async function storagePhoto(subject: keyof typeof photos, lang: 'fr' | 'en') {
  const photo = photos[subject];
  const image = await getImage({
    src: photo.src, width: 960, widths: [320, 420, 640, 840, 960], format: 'webp', quality: 82,
  });
  return { src: image.src, srcset: image.srcSet.attribute, alt: photo[lang], lang };
}
