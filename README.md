# John Rick Ramos — Portfolio (Next.js)

The original static site (index.html / script.js / style.css) converted to a Next.js App Router app (plain JavaScript + React).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
# or
npm run build && npm start
```

## Layout

- `app/layout.js`, `app/page.js`, `app/globals.css` — shell, page, and the original stylesheet (unchanged)
- `components/` — React components (Loader, Galaxy background, Cursor, Nav, Sidebar, sections, projects, overlay, lightbox)
- `lib/` — content data (`data.js`), tech-stack icons (`skills.js`), globe canvas (`globe.js`), scroll effects (`scrollEffects.js`)
- `public/` — assets (`audio/video.mp4`, `docs/` resume PDF, `images/`, `icons/`)
