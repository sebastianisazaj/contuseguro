// Arma los fragmentos para WordPress y la vista previa a partir de src/.
// Uso:  node build.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ICONS from './src/icons.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const exists = (file) => existsSync(join(here, 'src', file));
const read = (file) => readFileSync(join(here, 'src', file), 'utf8').replace(/\r\n/g, '\n').trim();
// {{i:nombre}} o {{i:nombre:clases extra}}. Cada ícono lleva la clase cs-i--nombre para su gesto al pasar el cursor.
const svg = (name, extra) => `<svg class="cs-i cs-i--${name}${extra ? ' ' + extra : ''}" aria-hidden="true" focusable="false"><use href="#cs-i-${name}"></use></svg>`;
const base = read('base.css');

// Sprite con solo los íconos que usa cada fragmento (en el HTML o desde el JS).
function sprite(...chunks) {
  const used = new Set();
  for (const chunk of chunks) {
    for (const m of chunk.matchAll(/#cs-i-([a-z0-9-]+)/g)) used.add(m[1]);
    for (const m of chunk.matchAll(/icon\('([a-z0-9-]+)'\)/g)) used.add(m[1]);
    for (const m of chunk.matchAll(/icon: '([a-z0-9-]+)'/g)) used.add(m[1]);
  }
  const missing = [...used].filter((name) => !ICONS[name]);
  if (missing.length) throw new Error('Íconos sin definir en src/icons.mjs: ' + missing.join(', '));
  const symbols = [...used].sort().map((name) => `<symbol id="cs-i-${name}" viewBox="0 0 24 24">${ICONS[name]}</symbol>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">\n${symbols.join('\n')}\n</svg>`;
}

// Un fragmento = [guion inicial opcional] + estilos + HTML + guion.
// "nombre.antes.js" corre antes de pintar nada (configuración y tema); "nombre.js" corre al final.
function fragment(title, name) {
  const css = read(`${name}.css`);
  const before = exists(`${name}.antes.js`) ? read(`${name}.antes.js`) : '';
  const js = exists(`${name}.js`) ? read(`${name}.js`) : '';
  let html = read(`${name}.html`).replace(/\{\{i:([a-z0-9-]+)(?::([a-z0-9_ -]+))?\}\}/g, (_, icon, extra) => svg(icon, extra));
  html = html.replace('{{sprite}}', sprite(html, js));
  const parts = [`<!-- ContuSeguro · ${title} -->`];
  if (before) parts.push(`<script>\n${before}\n</script>`);
  parts.push(`<style>\n${base}\n\n${css}\n</style>`, html);
  if (js) parts.push(`<script>\n${js}\n</script>`);
  return parts.join('\n') + '\n';
}

// Controles: cosas que WordPress o los parches viejos del sitio podrían dañar.
function check(name, code) {
  const problems = [];
  if (code.includes('\\')) problems.push('contiene barras invertidas (WordPress puede duplicarlas o quitarlas)');
  if (/<select[\s>]/i.test(code)) problems.push('usa <select> nativo');
  if (/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u.test(code)) problems.push('contiene emojis');
  if (/\[(video|audio|embed|gallery|caption|playlist)[\s\]]/i.test(code)) problems.push('contiene texto que WordPress leería como shortcode');
  if (/\{\{(i:|sprite)/.test(code)) problems.push('quedó una marca {{...}} sin reemplazar');
  if (problems.length) throw new Error(`${name}: ${problems.join('; ')}`);
}

const files = {
  '1-encabezado.html': fragment('Encabezado (parte de plantilla "Header")', 'encabezado'),
  '2-inicio.html': fragment('Página de inicio (bloque "HTML personalizado")', 'inicio'),
  '3-pie-de-pagina.html': fragment('Pie de página (parte de plantilla "Footer")', 'pie'),
};

mkdirSync(join(here, 'wordpress'), { recursive: true });
for (const [name, code] of Object.entries(files)) {
  check(name, code);
  writeFileSync(join(here, 'wordpress', name), code);
  console.log(`wordpress/${name}  ${(Buffer.byteLength(code) / 1024).toFixed(1)} KB`);
}

// Vista previa local: imita la estructura que WordPress pone alrededor de los fragmentos
// (incluida la clase "home" del <body>, que es la que habilita el modo oscuro).
const preview = `<!doctype html>
<html lang="es-CO">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ContuSeguro | Seguros para ti y tu familia</title>
<!-- VISTA PREVIA. Este archivo no se pega en WordPress: usa los de la carpeta "wordpress". -->
<!-- Es una demostración: se pide a los buscadores que no la indexen, para no competir con el sitio real. -->
<meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap">
<style>
html{scroll-behavior:smooth}
body{margin:0;background:#fff;font-family:Lato,Arial,sans-serif}
</style>
</head>
<body class="home">
<div class="wp-site-blocks">
<header class="site-header wp-block-template-part">
${files['1-encabezado.html']}</header>
<main>
<div class="entry-content">
${files['2-inicio.html']}</div>
</main>
<footer class="site-footer wp-block-template-part">
${files['3-pie-de-pagina.html']}</footer>
</div>
<script>
/* Solo en la vista previa: los enlaces a otras páginas abren el sitio publicado. */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href^="/"]') : null;
  if (!a || e.defaultPrevented) return;
  e.preventDefault();
  var path = a.getAttribute('href');
  if (path === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
  else window.open('https://contuseguro.com' + path, '_blank', 'noopener');
});
</script>
</body>
</html>
`;
writeFileSync(join(here, 'vista-previa.html'), preview);
// La misma vista previa como portada del enlace público (GitHub Pages sirve index.html).
writeFileSync(join(here, 'index.html'), preview);
console.log(`vista-previa.html e index.html  ${(Buffer.byteLength(preview) / 1024).toFixed(1)} KB`);
