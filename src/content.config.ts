import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const categoryEnum = z.enum([
  'notebooks',
  'impresoras',
  'redes-sistemas',
  'mantenimiento'
]);

const servicios = defineCollection({
  loader: file('src/data/servicios.json'),
  schema: z.object({
    id: z.string().min(1),
    slug: z.string().min(1),
    code: z.string().min(1),
    title: z.string().min(1),
    category: categoryEnum,
    summary: z.string().min(1),
    description: z.string().min(1),
    image: z.string().url().optional().default(''),
    imageAlt: z.string().optional().default('Fotografía editorial de servicio técnico Seijaku Tech'),
    priceCLP: z.number().int().nonnegative(),
    priceNote: z.string().optional().default('Mano de obra referencial; repuestos se cotizan aparte.'),
    estimatedTime: z.string().min(1),
    warranty: z.string().optional().default('90 días de garantía sobre mano de obra'),
    modality: z.enum(['Taller', 'Remoto', 'Taller o Remoto', 'Domicilio / Taller']).default('Taller'),
    featured: z.boolean().default(false),
    includes: z.array(z.string()).default([]),
    symptoms: z.array(z.string()).default([]),
    recommendations: z.array(z.string()).optional().default([]),
    relatedSlugs: z.array(z.string()).optional().default([])
  })
});

const fallas = defineCollection({
  loader: file('src/data/fallas.json'),
  schema: z.object({
    id: z.string().min(1),
    code: z.string().min(1),
    title: z.string().min(1),
    deviceType: z.enum(['notebook', 'desktop', 'impresora', 'red']),
    severity: z.enum(['baja', 'media', 'alta']).default('media'),
    summary: z.string().min(1),
    likelyCause: z.string().min(1),
    firstCheck: z.string().min(1),
    estimatedCostMin: z.number().int().nonnegative(),
    estimatedCostMax: z.number().int().nonnegative(),
    estimatedTime: z.string().min(1),
    recommendedServiceSlugs: z.array(z.string()).default([])
  })
});

export const collections = { servicios, fallas };
