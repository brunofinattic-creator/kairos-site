# kairos-site handoff (updated 2026-12-09 evening)

Branch `licensing`, nothing pushed or deployed. The app-side handoff is
`kairos/docs/plans/HANDOFF.md`.

## Done on 2026-12-09 evening

- `576a0f7` copy and config:
  - Fixed R$49,90 for 12 months. The founding offer, places-left counter, `{slots}` token and its
    CSS are gone; the pricing section shows one card (`.prices.single`).
  - Free vs VIP: free = the browser + battle capture in the background; VIP opens the whole Battle
    Center (list, reports, opponents, My team, Test a build, compare, scout, CSV), including battles
    captured before buying. Table, buy-page facts, home "also free" line and FAQ updated.
  - Refund: 30-day guarantee requested from Paddle at paddle.net; a full refund revokes the key, a
    partial one keeps VIP.
  - Offline: up to 14 days, asks to connect from day 7.
  - Seller: Bruno Cesar Finatti, sole trader, Ireland (no business name, address or phone).
  - Support: Discord only. The contact page sends payments and refunds to Paddle.
    `site.config.json` → `contactEmail` (kairosbrowser@gmail.com) is shown only on the legal pages
    through `{email}`. Change it there when the domain's e-mail exists.
- `88291cc` legal pages: Terms, Privacy and Refunds hold the three public sections of
  `docs/legal/kairos-legal.md` (PT as written; EN translated from it, noting the Portuguese is the
  original). No draft banners or PENDING REVIEW labels. One change from the file: the privacy line
  "O Google (Gmail) recebe os e-mails de suporte" now says it receives messages sent to the contact
  e-mail, because support is Discord only.
- `docs/legal/kairos-legal.md` and `wrangler.jsonc` are untracked (internal notes; left as they
  were).
- `dist/` (git-ignored) is built for the local server: `SITE_API=http://127.0.0.1:8787`, sandbox
  token.

## Retest

`python -m http.server 5500 -d dist`, then open `http://127.0.0.1:5500/`:
- pricing: one R$49,90 card, no counter
- Free vs VIP table and FAQ (refund, offline, expiry)
- `termos.html`, `privacidade.html`, `reembolso.html` and the `en/` pages
- `comprar.html` facts

## Open

- Domain (canonical, OG, hreflang, `noindex: false`, Paddle website approval).
- Privacy has no row for in-app feedback (sent to Discord through the server).
- Deploy build: `PADDLE_ENV=production PADDLE_CLIENT_TOKEN=live_… node build.mjs`.
