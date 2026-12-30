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
