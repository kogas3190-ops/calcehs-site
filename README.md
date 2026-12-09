[Uploading README.md…]()
# calcehs-site

Source for calcehs.com: free browser-based calculators for environmental, health and safety work.

The site is generated from two files and has no dependencies.

- `content.mjs` holds all texts, calculators (formulas and input fields) and settings.
- `explain.mjs` holds each calculator's formula as typeset math (MathML), the legend of symbols and a short explanation. `{1}`, `{2}` in the short explanation point to the paragraphs of `how`, which the page shows as numbered notes.
- `build.mjs` turns the content into static pages in `dist/` and checks the result.

## Build

```
node build.mjs
```

The build first tests every calculator against known reference values and stops with a message if one disagrees. It also stops on broken internal links, missing texts or leftover placeholders.

## Cloudflare settings

- Production branch: `main`
- Build command: `node build.mjs`
- Build output directory: `dist`

## German pages

German pages are built but not published while `SITE.enableDe` is `false` in `content.mjs`. Before turning it on, fill in `SITE.impressum` (name, address, e-mail); the build refuses to publish German pages without it.

## Adding a calculator

Add an entry to `CALCS` in `content.mjs` (fields, a pure `compute` function, English and German texts, related calculators, a `sources` list), add its formula, symbol legend and short explanation to `EXPLAIN` in `explain.mjs` (the build stops if it is missing or if a note is never referenced), add its id to one group in `GROUPS` at the end of `content.mjs` (the build stops if a calculator is in no group or in two), and add a reference test for it in `runTests()` in `build.mjs`.

## Verification rules

- Every factual claim (limit values, constants, standards) needs an entry in `sources` that was opened and read, and the page shows the sources with the check date (`SITE.verified`).
- Reference tests must use values from a source or an independent calculation, never values copied from the page itself.
- Claims that could not be verified are removed or phrased as a convention, not as a fact.

## Calculator order

`GROUPS` at the end of `content.mjs` sets the categories shown in the left sidebar (with a search box and, on calculator pages, an "On this page" list) and on the home page, and the order inside them. The order is a hypothesis: stack-testing calculators first, generic conversions last. No keyword-volume data exists yet; replace the order with Search Console data once available.
