// Prefix for files in /public so they work under the GitHub Pages base path.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => `${BASE_PATH}${p}`;
