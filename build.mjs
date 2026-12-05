// Builds the site into dist/: Portuguese (the default) at the root, English under en/.
// Fails on a missing translation, a broken internal link or a word the site must not use.
//   node build.mjs
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import en from './content/en.mjs'
import pt from './content/pt.mjs'

const root = dirname(fileURLToPath(import.meta.url))
const out = join(root, 'dist')
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'))
const releases = `https://github.com/${config.releases}/releases`
// Trademarks that aren't ours.
const FORBIDDEN = /pok[eé]\s?mon/i

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const file = (slug) => `${slug}.html`

function page(content, other, slug) {
  const english = content.lang === 'en'
  const assets = english ? '../' : ''
  const p = content.pages[slug]
  const s = content.strings
  const link = (id) =>
    `<a href="${file(id)}"${id === slug ? ' aria-current="page"' : ''}>${escape(content.pages[id].nav)}</a>`
  const discord = config.discord
    ? `<a class="btn" href="${escape(config.discord)}" rel="noopener">${escape(s.discordJoin)}</a>`
    : `<p class="note">${escape(s.discordSoon)}</p>`
  const body = p.body
    .replaceAll('{assets}', assets)
    .replaceAll('{releases}', releases)
    .replaceAll('{discord}', discord)
  const switchTo = english ? `../${file(slug)}` : `en/${file(slug)}`
  const data = JSON.stringify({ api: config.api, releases: config.releases, strings: s })
  return `<!doctype html>
<html lang="${content.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(p.title)}</title>
<meta name="description" content="${escape(p.description)}">
${config.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="${assets}icon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="${other.lang}" href="${switchTo}">
<link rel="stylesheet" href="${assets}style.css">
</head>
<body>
<header class="site"><div class="wrap">
<a class="brand" href="index.html"><img src="${assets}logo.svg" alt="" width="32" height="32">Kairos</a>
<nav>${content.nav.map(link).join('')}</nav>
<a class="lang" href="${switchTo}" data-lang="${other.lang}" lang="${other.lang}">${escape(s.other)}</a>
</div></header>
<main class="wrap">
${p.draft ? `<p class="draft">${escape(s.draft)}</p>` : ''}
${body}
</main>
<footer class="site"><div class="wrap">
<nav>${content.footerNav.map(link).join('')}</nav>
<p>${escape(s.footer)}</p>
</div></footer>
<script type="application/json" id="site">${data.replace(/</g, '\\u003c')}</script>
<script src="${assets}site.js"></script>
</body>
</html>
`
}

rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, 'en'), { recursive: true })
cpSync(join(root, 'static'), out, { recursive: true })

const problems = []
const slugs = Object.keys(pt.pages)
if (slugs.join() !== Object.keys(en.pages).join()) problems.push('the languages have different pages')
for (const [content, other, dir] of [
  [pt, en, ''],
  [en, pt, 'en'],
]) {
  for (const slug of slugs) {
    const html = page(content, other, slug)
    writeFileSync(join(out, dir, file(slug)), html)
  }
}

const written = [
  ...readdirSync(out).map((f) => f),
  ...readdirSync(join(out, 'en')).map((f) => `en/${f}`),
]
const exists = new Set(written)
for (const name of written.filter((f) => /\.(html|svg|js|css)$/.test(f))) {
  const text = readFileSync(join(out, name), 'utf8')
  // The logo carries provenance metadata; only what a visitor reads is checked.
  if (FORBIDDEN.test(text.replace(/<metadata>[\s\S]*<\/metadata>/, ''))) {
    problems.push(`${name}: a word the site must not use`)
  }
  if (!name.endsWith('.html')) continue
  for (const [, target] of text.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    const path = new URL(target, `https://x/${name}`).pathname.slice(1)
    if (!exists.has(path)) problems.push(`${name}: broken link ${target}`)
  }
}
if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`Built ${slugs.length * 2} pages into dist/`)
