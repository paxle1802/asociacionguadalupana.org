# Asociacion Guadalupana — Landing Page

Static, bilingual (EN/ES) landing page for **Asociacion Guadalupana**, a 501(c)(3) public charity (EIN 91-1879961) serving El Dorado County, California.

No build step. No backend. Just open `index.html` in a browser.

## Quick Start

```bash
# Option 1: just open the file
open index.html

# Option 2: serve locally (any static server works)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## File Structure

```
.
├── index.html              # The whole page (8 sections)
├── assets/
│   ├── css/styles.css      # Custom palette + utilities
│   ├── js/i18n.js          # EN/ES toggle + translations
│   └── img/
│       ├── logo.svg        # Header / footer mark
│       ├── favicon.svg     # Browser tab icon
│       └── og-image.svg    # Social share preview
└── README.md               # This file
```

External dependencies are loaded from CDNs (no install required):

- **Tailwind CSS** — utility classes
- **Google Fonts** — Playfair Display + Inter
- **Lucide** — icons

## Editing Content

All visible text on the page lives in **`assets/js/i18n.js`** in the `TRANSLATIONS` object.

To update wording, find the key and edit **both** the `en` and `es` versions.

```js
const TRANSLATIONS = {
  en: {
    hero: {
      title: 'Empowering our community through education, health & cultural pride.',
      // ...
    },
  },
  es: {
    hero: {
      title: 'Empoderando a nuestra comunidad mediante educación, salud y orgullo cultural.',
      // ...
    },
  },
};
```

After saving, refresh the page — no build required.

## Editing Leadership

In `assets/js/i18n.js`, update the `leadership` block in both languages:

```js
leadership: {
  silva: { name: 'Jennifer Silva', role: 'President' },
  french: { name: 'Rose French', role: 'Secretary' },
}
```

The two-letter monogram avatar in `index.html` (`<span class="monogram">JS</span>`) is hardcoded — update both the initials there and the name in `i18n.js`.

## Updating the Email

The email address `rose.french@asociacionguadalupana.org` appears in `index.html` in two places:

1. The **Get Involved** button (`mailto:` link)
2. The **Contact** card

Find-and-replace will update both.

## Updating the Address / EIN

- **Address** — edit `contact.address` in `assets/js/i18n.js` (both languages).
- **EIN** — edit `footer.ein` in `assets/js/i18n.js` (and `about.badgeBody` if it changes).

## Deploy

### Option A: Netlify Drop (easiest, free)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag this whole project folder onto the page
3. Done — you get a free `something.netlify.app` URL
4. To use a custom domain (`asociacionguadalupana.org`), follow Netlify's domain instructions

### Option B: GitHub Pages (free, version-controlled)

1. Push this folder to a public GitHub repo
2. Repo → **Settings** → **Pages**
3. Source: **Deploy from a branch** → `main` / root → Save
4. Wait ~1 minute for the URL to come live

### Option C: Custom Domain

After deploying via Netlify or GitHub Pages, point your domain's DNS to the host:

- **Netlify:** Add a CNAME record `www → <site>.netlify.app`, plus an apex A/ALIAS record per Netlify's dashboard.
- **GitHub Pages:** Create a CNAME file containing your domain, then set DNS A records to GitHub Pages IPs (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).

## Language Toggle

The button in the header (`ES` / `EN`) flips the entire page between English and Spanish and stores the choice in `localStorage`. Visitors who chose Spanish once will see Spanish on every future visit — no flicker on reload.

Default language is English.

## CDN Note

Tailwind, Google Fonts, and Lucide are loaded from public CDNs. If those services are unreachable:

- The page still **renders** with browser default styling (text remains readable).
- Layout and icons may degrade until CDNs return.

For production-grade resilience, swap the Tailwind Play CDN for the standalone CLI build (see [tailwindcss.com/docs/installation](https://tailwindcss.com/docs/installation)) — out of scope for v1.

## Accessibility

- Semantic HTML5 landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`)
- Skip-to-content link
- Visible focus rings (keyboard navigation)
- `prefers-reduced-motion` respected
- Color contrast meets WCAG AA
- All decorative icons marked `aria-hidden="true"`
- `<html lang>` updates automatically when toggling languages

## License & Attribution

This page was built for Asociacion Guadalupana. The organization owns the content; the page template may be reused freely.
