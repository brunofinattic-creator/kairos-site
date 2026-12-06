# Kairos website

Static, no dependencies: `node build.mjs` writes `dist/` (Portuguese at the root, English under
`en/`) and fails on a missing translation, a broken link or a forbidden word. A push to `main`
publishes it with GitHub Pages (also deployed to Cloudflare Pages, project `kairos-browser`: `npx wrangler pages deploy dist --project-name kairos-browser --branch main --force`).

`site.config.json`:

- `api`: the address of the Kairos server. Empty: the game request form is closed.
- `discord`: the invite link. Empty: the site says it is coming.
- `noindex`: keeps search engines away until the legal drafts are reviewed.
- `releases`: the repository the download button reads.

Before launch: review `privacy`, `terms` and `refunds`, fill in the controller and the contact
e-mail (in `content/pt.mjs` and `content/en.mjs`), add the screenshots, set `noindex` to false.
A custom domain: add a `CNAME` file to `static/` and set it in the repository's Pages settings.
