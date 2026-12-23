// Turns a path written in a data file ('src/assets/…') into an optimizable image.
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export function asset(path: string): ImageMetadata {
  const found = images[`/${path.replace(/^\//, '')}`];
  // Fail the build on a typo instead of publishing a broken image.
  if (!found) throw new Error(`Image not found: "${path}". It must be a file under src/assets/.`);
  return found.default;
}
