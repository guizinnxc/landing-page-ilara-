// Monta a pasta dist/ pronta para publicar: só os arquivos que a página usa, CSS do kit num único arquivo,
// fontes hospedadas junto com a página (sem Google Fonts) e CSS/JS minificados com o esbuild.
// Uso: node build.mjs   (precisa de Node 18+; o esbuild é baixado pelo npx na primeira vez)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OUT = 'dist';
const PAGES = ['index.html', 'privacidade.html'];
// os arquivos do kit que a página carrega (medido com teste-mobile/recursos.mjs)
const KIT_JS = [
  'assets/system.js', 'assets/ui/ui.js', 'assets/motion/motion.js', 'assets/layout/layout.js',
  'assets/moments/moments.js', 'assets/moments/lib.js',
  'assets/moments/pinned-chapters/moment.js', 'assets/moments/pinned-chapters/moment.css',
  'assets/moments/word-highlight/moment.js', 'assets/moments/word-highlight/moment.css',
  'assets/icons/whatsapp.svg',
];
// as folhas do kit, na ordem em que a página as liga, juntadas em css/site.css
const KIT_CSS = ['assets/system.css', 'assets/ui/cards.css', 'assets/motion/motion.css', 'assets/layout/layout.css', 'assets/icons/icon.css'];
const OWN = ['css/fgts.css', 'js/fgts-config.js', 'js/fgts-form.js', 'favicon.png', 'share.jpg'];

const copy = f => { const to = path.join(OUT, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(f, to); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

fs.rmSync(OUT, { recursive: true, force: true });

// 1. páginas, arquivos próprios, kit e todas as imagens que as páginas citam (inclusive cada tamanho do srcset)
const files = new Set([...PAGES, ...OWN, ...KIT_JS, ...walk('img'), ...walk('fonts').filter(f => f.endsWith('.woff2'))]);
for (const p of PAGES) {
  const h = fs.readFileSync(p, 'utf8');
  for (const m of h.matchAll(/(?:src|href)="([^"#:?]+\.(?:webp|png|jpg|svg))"/g)) files.add(m[1]);
  for (const m of h.matchAll(/srcset="([^"]+)"/g)) m[1].split(',').forEach(s => files.add(s.trim().split(' ')[0]));
}
for (const f of files) { if (fs.existsSync(f)) copy(f); else console.warn('falta:', f); }

// 2. as folhas do kit num arquivo só (os caminhos url() relativos são refeitos a partir de css/)
let site = '';
for (const f of KIT_CSS) {
  site += fs.readFileSync(f, 'utf8').replace(/url\((['"]?)(?!data:|https?:|\/|#|%23)([^'")]+)\1\)/g,
    (m, q, u) => `url(${q}${path.posix.relative('css', path.posix.join(path.posix.dirname(f), u))}${q})`) + '\n';
}
// 2b. só as regras do kit que as páginas usam (PurgeCSS lê o HTML e os scripts, que também ligam classes);
// estados que os scripts escrevem como data-* e aria-* ficam sempre
const { PurgeCSS } = await import('purgecss');
const before = site.length;
// PurgeCSS 6 drops every rule written with :where() without reading inside it, and the kit lays out its
// sections that way: those rules go through untouched
const postcss = (await import('postcss')).default;
const root = postcss.parse(site);
root.walkRules(r => { if (r.selector.includes(':where(')) r.before(postcss.comment({ text: 'purgecss ignore' })); });
site = root.toString();
const [purged] = await new PurgeCSS().purge({
  content: [...PAGES, ...KIT_JS.filter(f => f.endsWith('.js')), 'js/fgts-form.js', 'js/fgts-config.js'],
  css: [{ raw: site }],
  safelist: { standard: [/^is-/, /^has-/, /^m-/, /^ly-/, /^section/, /^hero/, /^g2/, 'sem-barra', 'html', 'body'], greedy: [/data-/, /aria-/, /scripting/] },
});
site = purged.css;
console.log(`CSS do kit: ${(before / 1024).toFixed(0)} KB -> ${(site.length / 1024).toFixed(0)} KB`);
fs.mkdirSync(path.join(OUT, 'css'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'css/site.css'), site);

// 3. o <head> de cada página: o CSS juntado no lugar das cinco folhas, as fontes locais no lugar do Google Fonts
const faces = fs.readFileSync('fonts/fonts.css', 'utf8').replace(/\n\s*/g, ' ').trim();
const fontHead = `<link rel="preload" href="fonts/playfair-display-500-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${faces}</style>`;
for (const p of PAGES) {
  let h = fs.readFileSync(path.join(OUT, p), 'utf8');
  for (const f of KIT_CSS) h = h.replace(`<link rel="stylesheet" href="${f}">\n`, '');
  h = h.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\n<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/, fontHead);
  const at = h.indexOf('<!-- start.mjs brand');   // antes do bloco de cores e fontes da página, como no original
  h = h.slice(0, at) + '<link rel="stylesheet" href="css/site.css">\n' + h.slice(at);
  if (p === 'index.html') h = h.replace('<link rel="preload" as="image" href="img/logo-ilara-creme.svg"',
    '<link rel="preload" as="image" href="img/foto/ilara-neves-800.webp" imagesrcset="img/foto/ilara-neves-480.webp 480w, img/foto/ilara-neves-800.webp 800w, img/foto/ilara-neves-1066.webp 1066w" imagesizes="(max-width: 1023px) 100vw, 50vw" fetchpriority="high">\n<link rel="preload" as="image" href="img/logo-ilara-creme.svg"');
  if (/googleapis/.test(h)) throw new Error(`${p}: o link do Google Fonts não foi trocado`);
  fs.writeFileSync(path.join(OUT, p), h);
}

// 4. CSS e JS minificados
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const toMin = walk(OUT).filter(f => /\.(css|js)$/.test(f));
for (const f of toMin) execFileSync(npx, ['--yes', 'esbuild', f, '--minify', `--outfile=${f}`, '--allow-overwrite', '--log-level=error'], { stdio: 'inherit', shell: process.platform === 'win32' });

const total = walk(OUT).reduce((s, f) => s + fs.statSync(f).size, 0);
console.log(`dist/: ${walk(OUT).length} arquivos, ${(total / 1024).toFixed(0)} KB`);
