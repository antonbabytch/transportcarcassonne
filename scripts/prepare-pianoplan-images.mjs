import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

// Owner-supplied illustrations. Preserve the full frame and omit metadata.
const input = process.argv[2] ?? 'outputs/pianoplan';
const photos = [
  ['Перевозка сейфа на Pianoplan в подъезде', 'coffre-fort-entree', 1024, 80],
  ['Перевозка пианино по лестнице', 'piano-droit-exterieur', 768, 72],
  ['Подъём пианино по лестнице', 'piano-protege-escalier', 1024, 69],
  ['Перемещение пианино на Pianoplan', 'manutention-pianos', 1024, 80],
];
await mkdir('public/images/equipement', { recursive: true });
for (const [source, name, large, quality] of photos) {
  for (const width of [512, large]) {
    const result = await sharp(join(input, `${source}.png`)).rotate()
      .resize({ width, withoutEnlargement: true }).webp({ quality: width === 512 ? 80 : quality, effort: 6 })
      .toFile(`public/images/equipement/pianoplan-${name}-${width}.webp`);
    console.log(name, result.width, result.height, result.size);
  }
}
