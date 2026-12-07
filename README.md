# Seijaku Tech — Plataforma Editorial de Servicio Técnico

Plataforma web y catálogo técnico interactivo de **Seijaku Tech** (`SERVICIOTECNICO`), diseñada bajo una estética minimalista, editorial y de bajo cansancio visual (estilo archivo digital limpio) con espacio de color **OKLCH**, arquitectura modular en **Astro** y **Tailwind CSS v4.3** nativo.

---

## Características principales

- **Identidad visual serena (OKLCH + WCAG AA)**: paleta en papel cálido (`oklch(0.985 0.004 85)`), superficies limpias (`oklch(1 0 0)` / `oklch(0.965 0.005 85)`), divisores de 1px (`oklch(0.90 0.008 85)`), tipografía carbón suave (`oklch(0.22 0.015 260)`) y acento único sobrio en verde salvia / azul pizarra (`oklch(0.52 0.08 165)`).
- **Tailwind CSS v4.3 nativo**: tokens configurados exclusivamente con `@import "tailwindcss";` y `@theme { ... }` en `src/styles/global.css`, integrado vía `@tailwindcss/vite`, sin configuración heredada de v3 ni estilos inline.
- **Arquitectura modular en Astro (6 rutas principales + 12 fichas dinámicas)**:
  - `/` — Inicio editorial con propuesta de valor, métricas de taller, acceso por categoría y servicios destacados.
  - `/servicios` — Catálogo general interactivo con filtrado cruzado por categoría, búsqueda instantánea, ordenamiento, sincronización de URL y estado vacío explícito.
  - `/servicios/[slug]` — Fichas de detalle generadas dinámicamente mediante `getStaticPaths()`, con alcances, síntomas, garantías, **fallas frecuentes asociadas** y **servicios relacionados**.
  - `/diagnostico` — Guía interactiva y estimador preliminar de diagnóstico con códigos `DX-01` a `DX-08` enlazados al catálogo y al formulario de contacto.
  - `/nosotros` — Metodología en 4 etapas y tabla de garantías transparentes.
  - `/contacto` — Canales directos (`+56 9 4028 0422`, `seijakutech@gmail.com`, `@seijakutech_79`) y formulario accesible con preselección automática por servicio o diagnóstico.
- **Datos estructurados e interconectados**: Astro Content Collections (`src/content.config.ts`) con validación estricta mediante Zod sobre `src/data/servicios.json` y `src/data/fallas.json`, incluyendo respaldos defensivos ante datos faltantes.
- **Diseño responsive mobile-first**: sin desbordamiento horizontal en `360px`, `768px` y `1440px+`, navegación móvil accesible con soporte de teclado (`Escape`) y respeto por `prefers-reduced-motion`.

---

## Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Framework SSG | [Astro](https://astro.build/) v7 |
| Estilos | [Tailwind CSS](https://tailwindcss.com/) v4.3 (`@tailwindcss/vite` + `@theme` OKLCH) |
| Datos y validación | Astro Content Collections + Zod (`src/content.config.ts`) |
| Tipografía | Inter (sans-serif editorial) + JetBrains Mono (códigos, tiempos y precios) |
| Despliegue | GitHub Pages (`site` y `base: '/SERVICIOTECNICO-2.0'` en `astro.config.mjs`) |

---

## Estructura del proyecto

```text
├── index.html                    # Punto de entrada raíz listo para abrir o publicar en GitHub Pages
├── style.css                     # Hoja de estilos Tailwind v4.3 compilada en la raíz
├── favicon.svg                   # Ícono minimalista de marca en la raíz
├── 404.html                      # Página 404 editorial en la raíz
├── servicios/                    # Catálogo y 12 fichas estáticas exportadas en raíz
├── diagnostico/                  # Guía interactiva exportada en raíz
├── nosotros/                     # Metodología y garantías exportadas en raíz
├── contacto/                     # Canales y formulario exportados en raíz
├── scripts/
│   └── sync-root.mjs             # Sincroniza automáticamente la compilación Astro a la raíz
├── .github/workflows/
│   └── deploy.yml                # Despliegue automático a GitHub Pages
├── astro.config.mjs              # Configuración Astro, @tailwindcss/vite y base URL
├── package.json                  # Scripts dev, build, preview y watch
├── tsconfig.json                 # Configuración TypeScript estricta
├── public/
│   └── favicon.svg               # Ícono fuente para Astro
└── src/
    ├── content.config.ts         # Esquemas Zod de las colecciones servicios y fallas
    ├── data/
    │   ├── servicios.json        # 12 servicios técnicos categorizados e interconectados
    │   └── fallas.json           # 8 códigos de diagnóstico (DX-01..DX-08)
    ├── lib/
    │   ├── paths.ts              # Resolución segura de rutas con base URL
    │   └── catalog.ts            # Formateo CLP, categorías y utilidades defensivas
    ├── styles/
    │   └── global.css            # @import "tailwindcss" + @theme OKLCH
    ├── layouts/
    │   └── BaseLayout.astro      # Layout base, metadatos, skip-link y estructura semántica
    ├── components/
    │   ├── Navbar.astro          # Barra de navegación sticky + menú móvil accesible
    │   ├── Footer.astro          # Índice editorial y canales directos
    │   ├── PageHeader.astro      # Cabecera uniforme con breadcrumbs
    │   ├── ServiceCard.astro     # Tarjeta de catálogo estilo archivo digital
    │   ├── FilterBar.astro       # Filtros de categoría, buscador y ordenamiento
    │   ├── EmptyState.astro      # Estado vacío con botón de reinicio
    │   ├── DiagnosisTool.astro   # Guía interactiva y estimador de diagnóstico
    │   └── ContactForm.astro     # Formulario accesible con validación inline
    └── pages/
        ├── index.astro           # /
        ├── servicios/
        │   ├── index.astro       # /servicios
        │   └── [slug].astro      # /servicios/[slug]
        ├── diagnostico.astro     # /diagnostico
        ├── nosotros.astro        # /nosotros
        ├── contacto.astro        # /contacto
        └── 404.astro             # Página 404 editorial
```

---

## Instalación y comandos

Requisitos previos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (incluye compilación en tiempo real)
npm run dev

# 3. Compilar sitio estático para producción (carpeta ./dist)
npm run build

# 4. Previsualizar la compilación de producción localmente
npm run preview

# 5. Compilar estilos Tailwind en modo observación independiente (opcional)
npm run watch
```

### Nota sobre rutas en GitHub Pages

El proyecto está preconfigurado en `astro.config.mjs` con:
- `site: 'https://simonandresvera-sketch.github.io'`
- `base: '/SERVICIOTECNICO-2.0'`
- `trailingSlash: 'always'`

Al ejecutar `npm run dev`, Astro servirá el sitio en `http://localhost:4321/SERVICIOTECNICO-2.0/`. Para GitHub Pages, el archivo `public/.nojekyll` asegura que la carpeta `_astro/` no sea ignorada por Jekyll.
