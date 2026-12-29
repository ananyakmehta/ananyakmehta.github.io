# ananyakmehta.github.io

My portfolio, built with Astro. `scripts/publish.sh` builds it and publishes it: GitHub Pages
serves the `gh-pages` branch.

## Run it

```
npm install
npm run dev
```

## Where things are

| What | Where |
|---|---|
| Home page | `src/pages/index.astro` |
| Experience + Projects cards, Teaching, Skills | `src/pages/experience.astro` |
| Timeline entries, current work, design log links | `src/data/site.ts` |
| Project pages | `src/content/blocks/` and `src/assets/blocks/` |
| Photo | `src/assets/hero/photo.jpg` |
| Taekwondo photos (shown as a slideshow once added) | `src/assets/taekwondo/` |
| The paper, shown on the Publications page | `public/papers/speech-emotion.pdf` |
