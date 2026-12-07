export type ServiceCategoryId =
  | 'notebooks'
  | 'impresoras'
  | 'redes-sistemas'
  | 'mantenimiento';

export interface CategoryMeta {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  code: string;
  description: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    id: 'notebooks',
    label: 'Notebooks y PC',
    shortLabel: 'Notebooks',
    code: 'CAT-01',
    description: 'Sistemas operativos, actualizaciones de memoria/SSD, pantalla y diagnóstico de placa.'
  },
  {
    id: 'impresoras',
    label: 'Impresoras',
    shortLabel: 'Impresoras',
    code: 'CAT-02',
    description: 'Mantenimiento de cabezales, sistema continuo, calibración y configuración en red.'
  },
  {
    id: 'redes-sistemas',
    label: 'Redes y Sistemas',
    shortLabel: 'Redes y Sistemas',
    code: 'CAT-03',
    description: 'Conectividad Wi-Fi/Ethernet, desinfección de malware y migración segura de datos.'
  },
  {
    id: 'mantenimiento',
    label: 'Mantenimiento y Hardware',
    shortLabel: 'Mantenimiento',
    code: 'CAT-04',
    description: 'Limpieza interna térmica, optimización preventiva y ensamblaje a medida.'
  }
] as const;

export const CATEGORY_MAP: Record<ServiceCategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
) as Record<ServiceCategoryId, CategoryMeta>;

export const SITE_CONTACT = {
  brand: 'Seijaku Tech',
  legalName: 'Seijaku Tech — Taller de Servicio Técnico',
  tagline: 'Soporte técnico metódico, diagnóstico claro y mantenimiento sin sobresaltos.',
  phoneDisplay: '+56 9 4028 0422',
  phoneHref: 'tel:+56940280422',
  whatsappHref: 'https://wa.me/56940280422',
  email: 'seijakutech@gmail.com',
  emailHref: 'mailto:seijakutech@gmail.com',
  instagramHandle: '@seijakutech_79',
  instagramHref: 'https://instagram.com/seijakutech_79',
  hours: 'Lunes a viernes, 09:30 – 19:00 · Sábados, 10:00 – 14:00',
  location: 'Atención en taller y asistencia remota coordinada (Chile)'
} as const;

/**
 * Formatea precios en pesos chilenos (CLP) con validación defensiva.
 */
export function formatCLP(amount: number | undefined | null): string {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return 'A evaluar';
  }
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Devuelve la etiqueta legible de categoría con respaldo seguro ante datos faltantes.
 */
export function getCategoryLabel(category: string | undefined | null): string {
  if (!category) return 'General';
  return CATEGORY_MAP[category as ServiceCategoryId]?.label ?? 'General';
}

export function getCategoryShortLabel(category: string | undefined | null): string {
  if (!category) return 'General';
  return CATEGORY_MAP[category as ServiceCategoryId]?.shortLabel ?? 'General';
}

/**
 * Garantiza que listas opcionales siempre se rendericen de forma segura.
 */
export function safeList(items: readonly string[] | undefined | null, fallback: string): string[] {
  if (!Array.isArray(items)) return [fallback];
  const cleaned = items.map((item) => String(item).trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned : [fallback];
}

export function safeText(value: string | undefined | null, fallback: string): string {
  const cleaned = typeof value === 'string' ? value.trim() : '';
  return cleaned.length > 0 ? cleaned : fallback;
}
