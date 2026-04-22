# My Gubbi Glow

A Vite + React birthday page with a handwritten letter, floating background animation, and a memory gallery.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

The production files are generated in `dist/`.

## Add or replace photos

1. Open `public/memories/`.
2. Replace these files with your own images and keep the same names:
   - `photo-1.jpg`
   - `photo-2.jpg`
   - `photo-3.jpg`
3. If you want to change the captions, edit `src/content/siteContent.ts`.

The page already falls back to the bundled sample photos if one of those files is missing.

## Deploy

After `npm run build`, upload the contents of `dist/` to any static host such as Netlify, Vercel, GitHub Pages, or Cloudflare Pages.
