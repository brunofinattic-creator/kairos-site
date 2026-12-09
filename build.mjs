// Builds the site into dist/: Portuguese (the default) at the root, English under en/.
// Fails on a missing translation, a broken internal link or anchor, an unknown {token},
// a malformed Paddle setting or a word the site must not use.
//   node build.mjs
// The Paddle client-side token is never committed: leave `paddle.token` empty in
// site.config.json and pass it at deploy time with PADDLE_CLIENT_TOKEN (and PADDLE_ENV).
// A local test against the server's runner: SITE_API=http://127.0.0.1:8787.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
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
const problems = []

// The Kairos server the pages call. SITE_API overrides it for a local test
// (http://127.0.0.1:8787, the server's local runner); never committed.
const api = process.env.SITE_API || config.api || ''
if (api && !/^https:\/\/[^/]+$|^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(api)) {
  problems.push(`api must be an https origin (or a local http one), not ${api}`)
}

// The site's absolute origin: canonical, hreflang and og:url need it.
const origin = config.origin || ''
if (!/^https:\/\/[^/]+$/.test(origin)) problems.push(`origin must be an https origin in site.config.json, not ${origin}`)

// A live checkout must talk to a real https server, never a local test one.
if (/^live_/.test(process.env.PADDLE_CLIENT_TOKEN || '') && !/^https:/.test(api)) {
  problems.push('a live Paddle token needs an https api (unset SITE_API)')
}

const paddle = {
  environment: process.env.PADDLE_ENV || config.paddle?.environment || 'sandbox',
  token: process.env.PADDLE_CLIENT_TOKEN || config.paddle?.token || '',
}
if (!['sandbox', 'production'].includes(paddle.environment)) {
  problems.push(`paddle.environment must be sandbox or production, not ${paddle.environment}`)
}
if (paddle.token) {
  const kind = /^(test|live)_[A-Za-z0-9]+$/.exec(paddle.token)?.[1]
  if (!kind) problems.push('paddle token: not a client-side token (test_… or live_…)')
  else if ((kind === 'test') !== (paddle.environment === 'sandbox')) {
    problems.push(`paddle token: a ${kind}_ token does not belong to ${paddle.environment}`)
  }
}

const escape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Width and height of a WebP file (lossy, lossless or extended). */
function webpSize(path) {
  const b = readFileSync(path)
  const chunk = b.toString('ascii', 12, 16)
  if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  if (chunk === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
  throw new Error(`${path}: not a WebP file`)
}

/** Screenshots live in static/shots/<name>.webp; a missing one is a marked placeholder. */
function shot(name, alt, s, assets, eager) {
  const path = join(root, 'static', 'shots', `${name}.webp`)
  if (!existsSync(path)) {
    return `<div class="slot" role="img" aria-label="${escape(`${alt} (${s.shotSoon})`)}"><span>${escape(s.shotSoon)}</span><small>${escape(alt)}</small></div>`
  }
  const [w, h] = webpSize(path)
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"'
  return `<img src="${assets}shots/${name}.webp" alt="${escape(alt)}" width="${w}" height="${h}" ${loading} decoding="async">`
}

/**
 * A video slot. config.videos[key] is a YouTube id, an .mp4 address, or empty (a poster with
 * "coming soon"). Filling a video in is one line in site.config.json.
 */
function video(key, title, poster, s, assets) {
  if (!(key in (config.videos ?? {}))) problems.push(`videos.${key}: not in site.config.json`)
  const source = config.videos?.[key] ?? ''
  const hasPoster = existsSync(join(root, 'static', 'shots', `${poster}.webp`))
  const posterImg = hasPoster
    ? `<img src="${assets}shots/${poster}.webp" alt="" loading="lazy" decoding="async">`
    : ''
  const caption = `<figcaption>${escape(title)}</figcaption>`
  if (!source) {
    return `<figure class="video soon"><div class="frame">${posterImg}<span class="badge">${icon('spark')}${escape(s.videoSoon)}</span></div>${caption}</figure>`
  }
  if (/\.mp4$/i.test(source)) {
    return `<figure class="video"><div class="frame"><video controls preload="none"${hasPoster ? ` poster="${assets}shots/${poster}.webp"` : ''} src="${escape(source)}"></video></div>${caption}</figure>`
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(source)) problems.push(`videos.${key}: not a YouTube id`)
  return `<figure class="video"><div class="frame"><button class="play" type="button" data-youtube="${escape(source)}" data-title="${escape(title)}" aria-label="${escape(`${s.videoPlay}: ${title}`)}">${posterImg}<span class="play-icon" aria-hidden="true"></span></button></div>${caption}</figure>`
}

const ICONS = {
  tabs: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.5 8h1.5M5.5 11h1.5M5.5 14h1.5"/>',
  users:
    '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14c2.4.2 4 1.8 4.5 4.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16M17.5 8h1M17.5 11h1"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2.5 2.5M14.5 8.5l2 2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  offline:
    '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-3-2.1M12 20h.01"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  swords:
    '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 6.5 14 2h3v3l-4.5 4.5M5 14l-2 2 4 4 2-2"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  compare:
    '<rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/><path d="M5.5 9h2.5M16 9h2.5M5.5 13h2.5M16 13h2.5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  file: '<path d="M14 3H6v18h12V7Z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  pc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  chat: '<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 9.5h8M8 12.5h5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  windows:
    '<path d="M3 5.5 10.5 4.5v7H3ZM12 4.3 21 3v8.5h-9ZM3 12.5h7.5v7L3 18.5ZM12 12.5h9V21l-9-1.3Z" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  dash: '<path d="M7 12h10"/>',
  spark: '<path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2Z" fill="currentColor" stroke="none"/>',
  flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  card: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
}
const icon = (name) => {
  if (!ICONS[name]) problems.push(`unknown icon ${name}`)
  return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg>`
}

function price(kind, lang) {
  const value = config.vip?.[kind]
  if (typeof value !== 'number') {
    problems.push(`vip.${kind}: missing price`)
    return '?'
  }
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
    .format(value)
    .replace(/\s/, '\u00a0')
}

/**
 * The way to VIP as three steps (pay, copy the key, paste it in Kairos), with the page's step
 * marked; site.js moves the mark when the page moves on (paid → key shown).
 */
function journey(current, s, variant) {
  if (!(current >= 1 && current <= 3)) problems.push(`journey: no step ${current}`)
  // A friend's invite starts by opening it, not by paying.
  const texts = variant === 'invite' ? [s.journeyInvite, ...s.journey.slice(1)] : s.journey
  const steps = texts
    .map((text, i) => {
      const n = i + 1
      const state = n < current ? ' class="done"' : n === current ? ' aria-current="step"' : ''
      return `<li data-step="${n}"${state}><span class="n" aria-hidden="true">${n}</span><span>${text}</span></li>`
    })
    .join('')
  return `<ol class="journey" aria-label="${escape(s.journeyLabel)}">${steps}</ol>`
}

/**
 * The Content-Security-Policy: our own files, Paddle's checkout (script, frames and its calls),
 * the Kairos server, GitHub's release list and YouTube's player. Also sent as a header where the
 * host allows it (dist/_headers), which adds what a <meta> can't: frame-ancestors.
 */
// Video files come from this site or from the hosts of the .mp4 addresses in site.config.json.
const mediaHosts = [
  ...new Set(
    Object.values(config.videos ?? {})
      .filter((v) => /^https:\/\/.+\.mp4$/i.test(v))
      .map((v) => new URL(v).origin),
  ),
]
/** The page's policy. Only the buy page may load Paddle: the recover and invite pages show a key. */
function cspFor(withPaddle) {
  const paddle = withPaddle ? ' https://*.paddle.com' : ''
  return [
    "default-src 'self'",
    `script-src 'self'${withPaddle ? ' https://cdn.paddle.com' : ''}`,
    // Paddle's overlay styles itself; nothing of ours is inline but one creators' snippet.
    `style-src 'self' 'unsafe-inline'${paddle}`,
    `img-src 'self' data:${paddle}`,
    `font-src 'self'${paddle}`,
    `connect-src 'self'${api ? ` ${api}` : ''} https://api.github.com${paddle}`,
    `frame-src${paddle} https://www.youtube-nocookie.com`,
    `media-src ${["'self'", ...mediaHosts].join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
}

/** Replaces the {tokens} in a page body. */
function fill(text, content, slug, assets) {
  const s = content.strings
  return text.replace(/\{([a-z-]+)(?::([^{}]*))?\}/g, (whole, name, arg = '') => {
    const [a, b, c] = arg.split('|')
    switch (name) {
      case 'assets':
        return assets
      case 'releases':
        return releases
      case 'discord':
        return config.discord
          ? `<a class="btn" href="${escape(config.discord)}" rel="noopener">${icon('chat')}${escape(s.discordJoin)}</a>`
          : `<p class="note">${escape(s.discordSoon)}</p>`
      case 'page':
        if (!content.pages[a]) problems.push(`${slug}: {page:${a}} is not a page`)
        return content.pages[a]?.file ?? '#'
      case 'shot':
        return shot(a, b, s, assets, c === 'eager')
      case 'video':
        return video(a, b, c, s, assets)
      case 'price':
        return price(a, content.lang)
      case 'email':
        // The official contact (legal pages only): one value in site.config.json.
        if (!config.contactEmail) problems.push(`${slug}: {email} without contactEmail`)
        return `<a href="mailto:${escape(config.contactEmail ?? '')}">${escape(config.contactEmail ?? '')}</a>`
      case 'icon':
        return icon(a)
      case 'checkout':
        return fill(paddle.token ? content.checkoutOpen : content.checkoutClosed, content, slug, assets)
      case 'sales':
        // Home pricing: the closed notice until a Paddle token is set, then a buy button.
        return fill(paddle.token ? content.salesOpen : content.salesClosed, content, slug, assets)
      case 'facts':
      case 'slip':
        return fill(content[name], content, slug, assets)
      case 'open-kairos':
        return fill(content.openKairos, content, slug, assets)
      case 'journey':
        return journey(Number(a), s, b)
      case 'sandbox':
        return paddle.token && paddle.environment === 'sandbox'
          ? `<p class="callout warn" role="note">${escape(s.sandbox)}</p>`
          : ''
      default:
        problems.push(`${slug}: unknown token ${whole}`)
        return whole
    }
  })
}

function page(content, other, slug) {
  const english = content.lang === 'en'
  const assets = english ? '../' : ''
  const p = content.pages[slug]
  const s = content.strings
  const switchTo = english ? `../${other.pages[slug].file}` : `en/${other.pages[slug].file}`
  const abs = (c) => `${origin}/${c === pt ? '' : 'en/'}${c.pages[slug].file}`.replace(/index\.html$/, '')
  const selfUrl = abs(content)
  const otherUrl = abs(other)
  const navLink = ([label, target]) =>
    `<a href="${fill(target, content, slug, assets)}">${escape(label)}</a>`
  const footLink = (id) =>
    `<a href="${content.pages[id].file}"${id === slug ? ' aria-current="page"' : ''}>${escape(content.pages[id].nav)}${content.pages[id].draft ? ` <span class="tag">${escape(s.draftTag)}</span>` : ''}</a>`
  let body = fill(p.body, content, slug, assets)
  // No video is set yet: leave the whole section out rather than show empty frames.
  if (!Object.values(config.videos ?? {}).some(Boolean)) {
    body = body.replace(/<section class="section alt" id="videos">[\s\S]*?<\/section>\n*/, '')
  }
  if (p.layout !== 'home') {
    body = `<div class="wrap prose">
${p.draft ? `<p class="draft" role="note"><strong>PENDING REVIEW</strong> · ${escape(s.draft)}</p>` : ''}
${body}
</div>`
  }
  const data = {
    releases: config.releases,
    prereleases: config.prereleases === true,
    api,
    lang: content.lang,
    strings: s.js,
    recover: content.pages.recover.file,
    ...(slug === 'buy' && paddle.token ? { paddle } : {}),
  }
  return `<!doctype html>
<html lang="${content.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(p.layout === 'home' ? p.title : `${p.title} · Kairos`)}</title>
<meta name="description" content="${escape(p.description)}">
${config.noindex || p.noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<meta name="theme-color" content="#121315">
<meta name="color-scheme" content="dark">
<meta http-equiv="Content-Security-Policy" content="${escape(cspFor(slug === 'buy'))}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="${assets}icon.svg" type="image/svg+xml">
<link rel="canonical" href="${selfUrl}">
<link rel="alternate" hreflang="${content.lang}" href="${selfUrl}">
<link rel="alternate" hreflang="${other.lang}" href="${otherUrl}">
<meta property="og:url" content="${selfUrl}">
<link rel="preload" href="${assets}fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${assets}fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets}style.css">
</head>
<body class="${p.layout === 'home' ? 'home' : 'inner'}">
<a class="skip" href="#main">${escape(s.skip)}</a>
<header class="site"><div class="wrap bar">
<a class="brand" href="index.html"><img src="${assets}logo.svg" alt="" width="34" height="34">Kairos</a>
<nav class="main-nav" aria-label="${escape(s.navLabel)}">${content.nav.map(navLink).join('')}</nav>
<div class="bar-end">
<a class="lang" href="${switchTo}" data-lang="${other.lang}" lang="${other.lang}" hreflang="${other.lang}"><span aria-hidden="true">${escape(s.otherShort)}</span><span class="sr">${escape(s.other)}</span></a>
<a class="btn btn-sm" href="${content.pages.download.file}">${icon('download')}${escape(s.downloadShort)}</a>
</div>
</div></header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site"><div class="wrap">
<div class="foot-top">
<a class="brand" href="index.html"><img src="${assets}logo.svg" alt="" width="28" height="28">Kairos</a>
<p>${escape(s.footer)}</p>
</div>
<nav aria-label="${escape(s.footLabel)}">${content.footerNav.map(footLink).join('')}${config.discord ? `<a href="${escape(config.discord)}" rel="noopener">Discord</a>` : ''}</nav>
<p class="fine">${escape(s.fine)}</p>
</div></footer>
<script type="application/json" id="site">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="${assets}site.js" defer></script>
</body>
</html>
`
}

rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, 'en'), { recursive: true })
cpSync(join(root, 'static'), out, { recursive: true })
// Hosts that read _headers (Cloudflare Pages / Workers assets) send these on every file. HSTS is
// ignored on plain http, so local copies are unaffected.
writeFileSync(
  join(out, '_headers'),
  `/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(self "https://buy.paddle.com" "https://sandbox-buy.paddle.com")
  Cross-Origin-Opener-Policy: same-origin-allow-popups
`,
)
// The CSP goes per page (see cspFor), with and without the .html, for hosts with clean URLs.
const pageHeaders = []
// Search engines stay away until launch (the robots meta tag says the same on every page).
writeFileSync(
  join(out, 'robots.txt'),
  config.noindex ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n',
)

const slugs = Object.keys(pt.pages)
if (slugs.join() !== Object.keys(en.pages).join()) problems.push('the languages have different pages')
for (const [content, other, dir] of [
  [pt, en, ''],
  [en, pt, 'en'],
]) {
  const files = new Set()
  for (const slug of slugs) {
    const p = content.pages[slug]
    if (!p.file) problems.push(`${content.lang} ${slug}: no file name`)
    if (files.has(p.file)) problems.push(`${content.lang}: two pages named ${p.file}`)
    files.add(p.file)
    if (Boolean(p.draft) !== Boolean(other.pages[slug]?.draft)) {
      problems.push(`${slug}: draft in one language only`)
    }
    writeFileSync(join(out, dir, p.file), page(content, other, slug))
    const path = `/${dir ? `${dir}/` : ''}${p.file}`
    const paths = [path, path.replace(/\.html$/, ''), ...(p.file === 'index.html' ? [path.slice(0, -'index.html'.length)] : [])]
    for (const at of paths) {
      pageHeaders.push(`${at}\n  Content-Security-Policy: ${cspFor(slug === 'buy')}; frame-ancestors 'none'; upgrade-insecure-requests\n`)
    }
  }
}
writeFileSync(join(out, '_headers'), readFileSync(join(out, '_headers'), 'utf8') + pageHeaders.join(''))

const written = [...readdirSync(out), ...readdirSync(join(out, 'en')).map((f) => `en/${f}`)]
for (const sub of ['shots', 'fonts']) {
  for (const f of readdirSync(join(out, sub))) written.push(`${sub}/${f}`)
}
const exists = new Set(written)
const ids = new Map()
for (const name of written.filter((f) => f.endsWith('.html'))) {
  const text = readFileSync(join(out, name), 'utf8')
  ids.set(name, new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))
}
for (const name of written.filter((f) => /\.(html|svg|js|css)$/.test(f))) {
  const text = readFileSync(join(out, name), 'utf8')
  // The logo carries provenance metadata; only what a visitor reads is checked.
  if (FORBIDDEN.test(text.replace(/<metadata>[\s\S]*<\/metadata>/, ''))) {
    problems.push(`${name}: a word the site must not use`)
  }
  if (!name.endsWith('.html')) continue
  if (/\{[A-Za-z-]+(:[^{}]*)?\}/.test(text.replace(/<script[\s\S]*?<\/script>/g, ''))) {
    problems.push(`${name}: a {token} was left in the page`)
  }
  for (const [, target] of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(target)) continue
    const url = new URL(target, `https://x/${name}`)
    const path = url.pathname.slice(1)
    if (!exists.has(path)) {
      problems.push(`${name}: broken link ${target}`)
      continue
    }
    const anchor = url.hash.slice(1)
    if (anchor && path.endsWith('.html') && !ids.get(path)?.has(anchor)) {
      problems.push(`${name}: no #${anchor} in ${path}`)
    }
  }
}
// Both languages carry the same sections on every page.
for (const slug of slugs) {
  const a = [...(ids.get(pt.pages[slug].file) ?? [])].sort().join()
  const b = [...(ids.get(`en/${en.pages[slug].file}`) ?? [])].sort().join()
  if (a !== b) problems.push(`${slug}: the languages have different section ids`)
}
if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}
const bytes = written
  .filter((f) => !["en", "shots", "fonts"].includes(f))
  .reduce((sum, f) => sum + readFileSync(join(out, f)).length, 0)
console.log(
  `Built ${slugs.length * 2} pages into dist/ (${Math.round(bytes / 1024)} KB in all; Paddle: ${
    paddle.token ? paddle.environment : 'no token, purchases closed'
  }; server: ${api || 'none'})`,
)
