import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { WORK_PHOTOS, workImage } from './workGallery';

// Keep the published URL as the full-size fallback for links and social cards.
// Astro generates only the smaller widths, at build time, without cropping.
const originals = import.meta.glob<ImageMetadata>(
  ['/public/images/*.webp', '!/public/images/transport-piano.webp'],
  { import: 'default' },
);
export async function servicePhoto(src: string) {
  const work = WORK_PHOTOS.find(photo => workImage(photo.id) === src);
  if (work) {
    const width = work.width ?? 1080;
    return { src, width, height: work.height ?? 1440, srcset: `${workImage(work.id, true)} 540w, ${src} ${width}w` };
  }
  const load = originals[`/public${src}`];
  if (!load) throw new Error(`Missing service photo: ${src}`);
  const image = await getImage({
    src: await load(), width: 800, widths: [480, 800], format: 'webp', quality: 82,
  });
  // Read dimensions from the transform metadata so the build doesn't retain
  // another copy of each public original in _astro.
  const { width, height } = image.rawOptions.src as ImageMetadata;
  return { src, width, height, srcset: `${image.srcSet.attribute}, ${src} ${width}w` };
}
