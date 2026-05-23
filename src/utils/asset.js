// Prepends Vite's configured base (e.g. "/melihatours/" on GitHub Pages, "/" in dev)
// to public-folder assets so they resolve correctly under any deploy path.
export const asset = (path) => {
  const clean = String(path).replace(/^\//, '');
  return `${import.meta.env.BASE_URL}${clean}`;
};
