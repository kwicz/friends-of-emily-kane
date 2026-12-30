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
