# Kairos website

Static, no dependencies: `node build.mjs` writes `dist/` (Portuguese at the root, English under
`en/`) and fails on a missing translation, a broken link or anchor, an unknown `{token}`, a bad
Paddle setting or a forbidden word. Hosted only on Cloudflare Pages (project `kairos-browser`, domain https://kairosbrowser.com;
there is no GitHub Pages workflow): `npx wrangler pages deploy dist --project-name kairos-browser --branch main`.
**Not launched yet: don't push or deploy without Bruno's go-ahead.**

Pages: `content/pt.mjs` and `content/en.mjs` (same keys, same section ids; each page has its own
file name per language, e.g. `comprar.html` / `en/buy.html`). Styles in `static/style.css`, the
little JavaScript in `static/site.js` (language switch, newest installer, video slots, checkout,
game requests). Fonts (Inter, Space Grotesk, OFL) are self-hosted in `static/fonts/`.

`site.config.json`:

- `origin`: the site's absolute address, used for canonical, hreflang and og:url.
- `api`: the Kairos server. Empty: the game request form is closed.
- `discord`: the invite link. Empty: the site says it is coming.
- `noindex`: keeps search engines away (robots meta on every page and a `Disallow: /` robots.txt)
  until launch.
- `releases`: the repository the download buttons read.
- `prereleases`: `true` during the closed beta, so the download buttons offer the newest release
  including pre-releases; set it to `false` at public launch (`releases/latest`, stable only).
- `contactEmail`: the official / data-protection contact, shown only on the legal pages through
  `{email}` (support is Discord only). 
- `vip`: the price in BRL (`standard`, R$49,90 for 12 months; there is no founding offer).
- `paddle`: `environment` (`sandbox` or `production`) and the client-side `token`. **Keep the token
  empty in git**; pass it when building for a deploy: `PADDLE_CLIENT_TOKEN=test_… node build.mjs`
  (and `PADDLE_ENV=production` with a `live_…` token). Without a token, `/comprar` says purchases
  aren't open.
- `videos`: `install`, `center`, `scout`: a YouTube id (11 characters) or an `.mp4` address.
  Empty shows the poster with "Em breve". Filling one in is one line.

Screenshots live in `static/shots/<name>.webp`; a `{shot:name|alt}` whose file is missing renders a
marked "Captura em breve" placeholder, so adding a screenshot is dropping the file in. Still
missing (browser screens, to be taken from a test instance with fake data): `tabs`, `profiles`,
`idle`, `mosaic`, `fields`, `panels`. The Battle Center captures come from
`kairos/docs/design/battle-center/*-pt-BR.png` (fixture data), cropped and encoded with
`ffmpeg -i in.png -vf crop=W:H:X:Y -c:v libwebp -quality 78 out.webp`.

VIP purchase (`comprar.html` / `en/buy.html`, plan: `kairos/docs/plans/licensing.md` §3.2): the
page makes a random claim secret, sends only its SHA-256 to `POST /v1/vip/purchase`, opens Paddle's
overlay for the transaction the server created, then asks `POST /v1/vip/claim` with the secret until
the key is ready and shows it once (with Copy). The order is kept in `localStorage` for 7 days, so
coming back to the page shows a paid key again. `?renew=<licence id>` (from the app's Renew button)
renews instead: no new key. Paddle's default payment link can point at this page; a `?_ptxn` it
adds is ignored.

Lost key (`recuperar.html` / `en/recover.html`): the e-mail form asks `POST /v1/vip/recover` (always
the same answer); the e-mailed link `#t=…` makes a new key once (`/v1/vip/recover/confirm`). The
"Paddle receipt" form (`/v1/vip/recover/receipt`) works only while the server has no e-mail set up.

Local test: run the Kairos server (`npm run server` in `kairos`, port 8787), then
`SITE_API=http://127.0.0.1:8787 PADDLE_CLIENT_TOKEN=test_… node build.mjs` and
`python -m http.server 5500 -d dist`, and open `http://127.0.0.1:5500/comprar.html` (the server
answers CORS for that origin by default). Don't commit a build made this way.

Before launch: legal review of `termos`, `privacidade` and `reembolso` (marked PENDING REVIEW), fill
the controller, contact e-mail and governing law (the `[…]` placeholders in both languages), confirm
prices and the refund text, add the screenshots and videos, set `noindex` to false. The domain is
set in Cloudflare Pages (and in the app's `SITE_ORIGINS`, `src/shared/payment.ts`, and the server's `SITE_ORIGIN`).
