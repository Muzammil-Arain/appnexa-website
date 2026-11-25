# APPNEXA Website

Premium static marketing site for **APPNEXA**, a mobile app development studio.

**Stack:** HTML5 · CSS3 · Vanilla JavaScript · GSAP · Lucide · Google Fonts · Firebase Hosting

## Local preview

From the project root:

```bash
npx --yes serve .
```

Or with Python:

```bash
python -m http.server 5500
```

Then open `http://localhost:3000` (serve) or `http://localhost:5500`.

## Configuration

Edit [`js/config.js`](js/config.js) before going live:

- `email` — inquiry inbox
- `whatsapp` — `https://wa.me/<countrycode><number>`
- `social` — LinkedIn, Facebook, and other profile URLs
- `siteUrl` — production URL (also update `sitemap.xml`, `robots.txt`, and Open Graph URLs in `index.html`)

## Firebase Hosting

This site uses **Hosting only**. Do not enable Auth, Firestore, Functions, or other products for this project.

### One-time setup (separate Firebase project)

**Current live setup:** Hosting site `appnexa-website` is deployed under Firebase project `testproject-7f851` (a new GCP project could not be created due to account project quota). Smart Dukaan was not modified.

```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use testproject-7f851
```

Live URL: https://appnexa-website.web.app

### Emulate locally

```bash
npx -y firebase-tools@latest emulators:start --only hosting
```

### Deploy (only after approval)

```bash
npx -y firebase-tools@latest deploy --only hosting
```

Production URL (default): `https://appnexa-website.web.app`

## Project structure

```
index.html          Main page
404.html            Custom not-found page
sitemap.xml
robots.txt
favicon/
assets/images/      Logo, cover, OG image, portfolio placeholders
css/                Styles
js/                 config, main, contact, animations
firebase.json
.firebaserc
```

## Notes

- Portfolio items are **demo placeholders**, not real client work.
- Contact form opens a prefilled `mailto:` — no backend.
- Replace placeholder contact/social values and real project case studies when available.
