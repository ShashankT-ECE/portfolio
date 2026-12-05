import type { ImageMetadata } from 'astro';

// Every image under src/assets/, keyed by its path without the extension.
// Lets data files refer to a photo by name and get the tinted placeholder
// box when the file is not there yet.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const name = path.replace('../assets/', '').replace(/\.[^.]+$/, '');
  byName.set(name, mod.default);
}

/** findImage('profile') -> src/assets/profile.(jpg|png|webp|avif), or undefined. */
export function findImage(name: string): ImageMetadata | undefined {
  return byName.get(name);
}
