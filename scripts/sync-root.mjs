import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BASE_PATH = (process.env.ASTRO_BASE ?? '/SERVICIOTECNICO-2.0').replace(/\/+$/, '');

if (!fs.existsSync(DIST_DIR)) {
  console.error('Error: dist/ directory does not exist. Run "astro build" first.');
  process.exit(1);
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const distFiles = walkFiles(DIST_DIR);

// 1. Exportar CSS compilado de Tailwind v4.3 directamente en la raíz como ./style.css
const cssFiles = distFiles.filter((f) => f.endsWith('.css')).sort();
const combinedCss = cssFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
fs.writeFileSync(path.join(ROOT_DIR, 'style.css'), combinedCss, 'utf8');

// 2. Exportar favicon.svg y .nojekyll en la raíz
const distFavicon = path.join(DIST_DIR, 'favicon.svg');
if (fs.existsSync(distFavicon)) {
  fs.copyFileSync(distFavicon, path.join(ROOT_DIR, 'favicon.svg'));
}
const distNoJekyll = path.join(DIST_DIR, '.nojekyll');
if (fs.existsSync(distNoJekyll)) {
  fs.copyFileSync(distNoJekyll, path.join(ROOT_DIR, '.nojekyll'));
}

// 3. Resolver cualquier enlace interno (con o sin BASE_PATH) a una ruta relativa válida desde el archivo actual
function resolveRelativeHref(rawHref, depth) {
  if (/^(https?:|mailto:|tel:|#|javascript:|\.\.?\/)/i.test(rawHref)) {
    return rawHref;
  }

  const rootPrefix = depth === 0 ? './' : '../'.repeat(depth);

  // Separar query string y hash
  const match = rawHref.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  if (!match) return rawHref;
  let pathname = match[1] || '';
  const query = match[2] || '';
  const hash = match[3] || '';

  if (BASE_PATH && BASE_PATH !== '/' && pathname.startsWith(BASE_PATH)) {
    pathname = pathname.slice(BASE_PATH.length) || '/';
  }

  const trimmed = pathname.replace(/^\/+/, '').replace(/\/+$/, '');

  if (!trimmed) {
    return `${rootPrefix}index.html${query}${hash}`;
  }

  if (trimmed === 'favicon.svg') {
    return `${rootPrefix}favicon.svg`;
  }

  if (trimmed.endsWith('.html') || trimmed.endsWith('.css') || trimmed.endsWith('.svg')) {
    return `${rootPrefix}${trimmed}${query}${hash}`;
  }

  // Verificar si existe como directorio con index.html en dist/
  const asDirIndex = path.join(DIST_DIR, trimmed, 'index.html');
  if (fs.existsSync(asDirIndex)) {
    return `${rootPrefix}${trimmed}/index.html${query}${hash}`;
  }

  return `${rootPrefix}${trimmed}${query}${hash}`;
}

// 4. Copiar y reescribir todas las páginas HTML compiladas hacia la raíz del proyecto
const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));

for (const srcHtmlPath of htmlFiles) {
  const relPath = path.relative(DIST_DIR, srcHtmlPath);
  const parts = relPath.split(path.sep);
  const depth = parts.length - 1;
  const rootPrefix = depth === 0 ? './' : '../'.repeat(depth);

  let html = fs.readFileSync(srcHtmlPath, 'utf8');

  // Reemplazar CSS de _astro por ./style.css (o ../style.css según profundidad)
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="[^"]*\/_astro\/[^"]+\.css"\s*\/?>/gi,
    `<link rel="stylesheet" href="${rootPrefix}style.css">`
  );

  // Inlinear scripts de _astro para evitar carpeta _astro en raíz y funcionar en file:// y GitHub Pages
  html = html.replace(
    /<script\s+type="module"\s+src="([^"]*\/_astro\/([^"]+\.js))"><\/script>/gi,
    (_full, _srcAttr, jsFileName) => {
      const jsDiskPath = path.join(DIST_DIR, '_astro', jsFileName);
      if (!fs.existsSync(jsDiskPath)) return '';
      const code = fs
        .readFileSync(jsDiskPath, 'utf8')
        .replace(/<\/script>/gi, '<\\/script>');
      return `<script>(function(){${code}})();</script>`;
    }
  );

  // Reescribir todos los href="..." y data-*-href="..." internos a rutas relativas portables
  html = html.replace(/(href|data-detail-href|data-contact-href)="([^"]+)"/g, (_match, attr, href) => {
    const resolved = resolveRelativeHref(href, depth);
    return `${attr}="${resolved}"`;
  });

  // Ajustar el payload JSON de la herramienta de diagnóstico para rutas relativas desde raíz
  html = html.replace(
    /(<script type="application\/json" id="dx-payload">)([\s\S]*?)(<\/script>)/i,
    (_match, openTag, jsonText, closeTag) => {
      try {
        const parsed = JSON.parse(jsonText);
        parsed.baseServicesPath = `${rootPrefix}servicios`;
        parsed.serviceLinkSuffix = '/index.html';
        parsed.contactPath = `${rootPrefix}contacto/index.html`;
        return `${openTag}${JSON.stringify(parsed)}${closeTag}`;
      } catch {
        return `${openTag}${jsonText}${closeTag}`;
      }
    }
  );

  const destHtmlPath = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(destHtmlPath), { recursive: true });
  fs.writeFileSync(destHtmlPath, html, 'utf8');
}

console.log(
  `[sync-root] Exportados index.html, style.css, favicon.svg y ${htmlFiles.length} páginas navegables en la raíz del proyecto.`
);
