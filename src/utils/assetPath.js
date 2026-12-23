/**
 * Resolves a public asset path relative to Vite's BASE_URL so assets load
 * reliably at both the domain root and sub-paths.
 *
 * @param {string} p - Asset path relative to the public directory.
 * @returns {string} Resolved asset path.
 */
export function assetPath(p) {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = p.replace(/^(\.\/|\/)+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
