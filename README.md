# Kairos website

Static, no dependencies: `node build.mjs` writes `dist/` (Portuguese at the root, English under
`en/`) and fails on a missing translation, a broken link or anchor, an unknown `{token}`, a bad
Paddle setting or a forbidden word. A push to `main` publishes it with GitHub Pages (also deployed
to Cloudflare Pages, project `kairos-browser`: `npx wrangler pages deploy dist --project-name kairos-browser --branch main --force`).
**Not launched yet: don't push or deploy without Bruno's go-ahead.**

Pages: `content/pt.mjs` and `content/en.mjs` (same keys, same section ids; each page has its own
file name per language, e.g. `comprar.html` / `en/buy.html`). Styles in `static/style.css`, the
little JavaScript in `static/site.js` (language switch, newest installer, video slots, checkout,
game requests). Fonts (Inter, Space Grotesk, OFL) are self-hosted in `static/fonts/`.

`site.config.json`:

- `api`: the Kairos server. Empty: the game request form is closed.
- `discord`: the invite link. Empty: the site says it is coming.
- `noindex`: keeps search engines away (robots meta on every page and a `Disallow: /` robots.txt)
  until launch.
- `releases`: the repository the download buttons read.
- `vip`: prices in BRL (`standard`, `founding`), `foundingSlots` and `foundingLeft` (the
  "restam X" count, a static text updated by hand; it is not live).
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

Checkout (`comprar.html`): Paddle's default payment link should point at
`https://<site>/comprar`; Paddle appends `?_ptxn=txn_…` for the transaction the Kairos server
created. The page shows the purchase summary first and opens Paddle.js's overlay on click.

Before launch: legal review of `termos`, `privacidade` and `reembolso` (marked PENDING REVIEW), fill
the controller, contact e-mail and governing law (the `[…]` placeholders in both languages), confirm
prices and the refund text, add the screenshots and videos, set `noindex` to false. A custom domain:
add a `CNAME` file to `static/` and set it in the repository's Pages settings (and in the app's
`SITE_CHECKOUT_ORIGINS`).
