# sojø

Sparkling soju (5% vol, 250 ml): peach, green grape, yuzu & lime. Good spirits. Shared moments.

Official email: sojoseltzer@gmail.com. It is on the site (footer and privacy page). Use it for company accounts (Cloudflare, suppliers, KvK, STIVA).

## What's here
- `index.html`, `styles.css`, `main.js`: the website (plain HTML/CSS/JS, no build step).
- `brand/aura.md`: the brand rules (direction 10 "aura").
- `functions/api/waitlist.js`: stores waitlist sign-ups (Cloudflare Pages function).
- `privacy.html`: privacy note for the waitlist.
- `assets/sojo-film.*`: the 20-second teaser under the hero (square, no sound; MP4 first, WebM as backup, JPG poster).

## How we work (both founders)
1. Never work on `main` directly. Make a branch: `git checkout -b my-change`.
2. Push the branch and open a pull request on GitHub.
3. Cloudflare Pages builds a preview link for the branch and shows it on the pull request. Check it.
4. The other founder reviews and merges. Merging to `main` puts it live.

## Website on Cloudflare Pages (once)
1. Cloudflare dashboard → Workers & Pages → Create application → Pages → Import an existing Git repository → GitHub.
   If `janheind` is not in the list: Add GitHub account → janheind → Install & Authorize.
   Jan-Hein does this step: the repo is on his GitHub account.
2. Pick the `soju-seltzer` repo → Begin setup. Project name `sojo-drinks`, production branch `main`,
   framework preset None, build command `exit 0`, build output directory `/`. Save and Deploy.
3. The site is then live at https://sojo-drinks.pages.dev. Every merge to `main` updates it.

## Waitlist (Cloudflare)
Sign-ups go to `functions/api/waitlist.js`, which saves them in Cloudflare KV. Switch it on once:
1. Cloudflare dashboard → Storage & Databases → KV → Create namespace, name it `sojo-waitlist`.
2. Workers & Pages → the sojo-drinks project → Settings → Bindings → Add → KV namespace.
   Variable name `WAITLIST`, namespace `sojo-waitlist`. Save, then redeploy.
3. See sign-ups: KV → `sojo-waitlist` → each entry is `signup:<email>`.

Until step 2 is done the form shows "the waitlist is not switched on yet."

## Run it locally
Open `index.html` in a browser, or run `python -m http.server 8000` and go to http://localhost:8000.

## Legal to-do before selling (Netherlands)
- Alcohol: 18+ age check on site and at delivery (NIX18).
- Ads: every alcohol ad aimed at the Netherlands (site, videos, socials) must show the official NIX18 logo (Reclamecode voor Alcoholhoudende Dranken, art. 32). The site and videos show a plain "NIX18" text badge for now: swap in the official logo, sized with the NIX18 calculator, before any paid ads.
- Excise duty (accijns) registration with the Belastingdienst.
- Online alcohol sales: check Alcoholwet rules for distance selling and delivery.
- KvK registration of the company.
