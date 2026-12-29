// Every internal link and public file goes through here, so it respects `base` in
// astro.config.mjs (currently the root).
export function withBase(path: string): string {
  // BASE_URL may or may not end in a slash, so join explicitly.
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${base}/${cleanPath}`;
}
