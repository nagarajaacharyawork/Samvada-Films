# Samvada Films website

Stack: Vite, React 18, TypeScript, Tailwind CSS 3, Framer Motion.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Edit content
- `src/config.ts`: email, Instagram link (replace the placeholder email).
- `src/data.ts`: posters, filters, services. Add images to `public/posters/` (webp or jpg) and one `p(...)` line in `posters`. Order matters: Hero, Services and Why pick posters by index.
- `tailwind.config.js`: brand colours and fonts.

## Deploy
Push to GitHub and import into Vercel or Netlify (build command `npm run build`, output `dist`).
