# Hosting on Cloudflare

Live: https://nativeresortkalash.com (workers.dev is switched off)
Account: Sadevzlabs@gmail.com's Cloudflare account (`9e574458…`, pinned in `wrangler.jsonc`).

A static Astro site: Cloudflare serves `dist/` directly (free, unlimited, no
Worker code runs). All content lives in `src/data/*.json` and `public/`.

Deploy: `npm run cf:deploy` (astro build + wrangler deploy). Wrangler's login
for this project is in `.wrangler-home/` (gitignored); on a new computer run
`XDG_CONFIG_HOME=.wrangler-home npx wrangler login` once.

If you add a custom domain later, change `SITE` in `astro.config.mjs` and the
Sitemap line in `public/robots.txt` to match.
