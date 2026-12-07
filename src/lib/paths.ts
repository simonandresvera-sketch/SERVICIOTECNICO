/**
 * Resuelve rutas internas de forma segura respetando `base` y `trailingSlash: 'always'`
 * definidos en astro.config.mjs (compatible con desarrollo local y GitHub Pages).
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  if (!path || path === '/') {
    return normalizedBase;
  }

  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }

  const match = path.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const rawPathname = match?.[1] ?? path;
  const query = match?.[2] ?? '';
  const hash = match?.[3] ?? '';

  const cleanPath = rawPathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanPath) {
    return `${normalizedBase}${query}${hash}`;
  }

  // Archivos estáticos con extensión (ej. favicon.svg) no llevan barra final
  const lastSegment = cleanPath.split('/').pop() ?? '';
  const hasFileExtension = /\.[a-z0-9]+$/i.test(lastSegment);
  const trailing = hasFileExtension ? '' : '/';

  return `${normalizedBase}${cleanPath}${trailing}${query}${hash}`;
}

/**
 * Normaliza una ruta eliminando el prefijo `base` y barras finales
 * para comparar estados activos en la navegación.
 */
export function stripBase(pathname: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const baseNoTrailing = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

  let current = pathname || '/';
  if (baseNoTrailing && baseNoTrailing !== '/' && current.startsWith(baseNoTrailing)) {
    current = current.slice(baseNoTrailing.length) || '/';
  }

  if (current.length > 1 && current.endsWith('/')) {
    current = current.slice(0, -1);
  }

  return current;
}
