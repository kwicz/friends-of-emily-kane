# Friends of Emily Kane

Campaign site for Emily Kane, Pittsburgh City Council. Static HTML/CSS, no build step.

## Run locally

```bash
cd friends-of-emily-kane && python3 -m http.server 4321
```

Open http://localhost:4321

## Files

- `index.html`: homepage
- `design-guide/`: internal design guide. Not linked anywhere, `noindex`, disallowed in `robots.txt`. Open at `/design-guide/`.
- `css/tokens.css`: colors + fonts (single source of truth)
- `css/styles.css`: components
- `js/placeholders.js`: shows poster placeholders until real art is in `images/`
- `IMAGE-PROMPTS.md`: what to generate and the filenames to save as

## Canva design guide (collaborative)

The design guide also lives in Canva so non-developers can adjust colors and fonts.
Canva link: https://canva.link/m5thfquaxs120z1 (design ID `DAHfN4j6kjE`)

Canva edits do **not** reach the site automatically. To sync:

1. Make changes in the Canva guide (swatch hex labels + font names are the source).
2. Ask Claude: "sync the design guide from Canva."
3. Claude reads the Canva design and updates `css/tokens.css` and `design-guide/index.html`.

## Analytics (GA4)

- Account: **Friends of Emily Kane** (owner: Katy@solovewicz.com). Property: **Emily Kane for City Council - Website** (ID 572003930).
- Measurement ID: `G-EWTFF5LLGT`, loaded by `js/analytics.js` on the homepage only. Localhost is skipped; add `?ga_debug=1` to test locally (shows in GA DebugView).
- Campaign events: `donate_click` (any `data-track="donate"`, with `amount`), `volunteer_signup` (`form[data-track="volunteer"]`), `outbound_actblue` (any actblue.com link).
- To do: once those events appear in Admin > Events > Recent events (up to 24h after the first live hit), star them as Key events.
- Web stream URL is `https://kwicz.github.io/friends-of-emily-kane`. Update it in Admin > Data streams when the real domain is set.

## AEO (answer engine optimization)

- `index.html` head: canonical, Open Graph tags, and JSON-LD (`WebSite`, `Person`, `Organization`, `FAQPage`).
- Visible FAQ section (`#faq`) mirrors the `FAQPage` JSON-LD word for word. Edit both together.
- `llms.txt`: plain-language summary for AI crawlers. `sitemap.xml`. `robots.txt` explicitly allows AI crawlers and blocks `/design-guide/`.
- `robots.txt` and `llms.txt` only work at a domain root, so they take effect once a custom domain is set.
- Every `[PLACEHOLDER]` and `[VERIFY]` in the FAQ, JSON-LD and `llms.txt` must be filled with real, checked facts before launch. Answer engines quote this text directly.
- When the domain is set, find-and-replace `https://kwicz.github.io/friends-of-emily-kane/` across `index.html`, `sitemap.xml`, `robots.txt` and `llms.txt`.
