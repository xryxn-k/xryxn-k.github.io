# Aryan Kumar — Portfolio

Premium, futuristic, recruiter-friendly portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind**, **Framer Motion**, **GSAP**, **Lenis**, and modern UI patterns.

## Features

- **Dark by default** with `next-themes`
- **Smooth scrolling** (Lenis)
- **Page transitions** (`src/app/template.tsx` + Framer Motion)
- **Scroll progress indicator**
- **Custom cursor** (desktop)
- **Command palette** (`Ctrl+K`) for navigation
- **Projects modals** (Radix Dialog)
- **Sitemap + robots** for SEO

## Local development

```bash
cd portfolio
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain (recommended), e.g. `https://your-domain.vercel.app`.

## Customize content

Edit:

- `src/content/portfolio.ts`

## Project structure

- `src/app/` – routes + providers + SEO (`sitemap.ts`, `robots.ts`)
- `src/components/site/` – navbar/footer/cursor/command palette
- `src/components/sections/` – page sections
- `src/components/fx/` – visual effects (particles)
- `src/lib/` – utilities (`cn`)

