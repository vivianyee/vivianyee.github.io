# Vivian Yee's Personal Website

#### https://vivianmyee.com/

A pixel-art "start menu" portfolio built with React, TypeScript, Tailwind CSS and Vite. The design comes from the Figma Make file *Pixel Blossom Portfolio*.

## Editing content

All of the site's text lives in [`src/content.ts`](src/content.ts): profile, work experience ("quests"), projects ("side quests"), skills and links. The resume is served from [`public/vivian-resume.pdf`](public/vivian-resume.pdf).

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

The site is fully static: `npm run build` writes everything to `dist/`, which any static host (Vercel, Netlify, GitHub Pages) can serve.
