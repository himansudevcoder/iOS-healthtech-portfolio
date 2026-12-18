# Himansu Naik — portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn/ui-style components · Framer Motion

## Run
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your domain
npm run dev
```

## Edit your content (no component changes needed)
| What | File |
| --- | --- |
| Name, email, LinkedIn, GitHub, Substack, photo | `src/data/site.ts` |
| Apps, projects, status (published / upcoming / coming-soon) | `src/data/apps.ts` |
| App case studies (the page "Learn more" opens) | `src/data/case-studies.ts` |
| Articles (Substack cards + on-site posts with images, Loom, coloured text) | `src/data/articles.ts` |
| Legal pages | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |

- Photo: drop `himansu.jpg` into `/public` and set `photo: "/himansu.jpg"`.
- Published app: set `status: "published"` and add `appStoreUrl`. The "Apps shipped" number updates by itself.
- Add a shadcn component: `npx shadcn@latest add accordion` (config is in `components.json`).

## SEO / GEO / AEO included
Metadata + Open Graph, canonical URLs, `sitemap.xml`, `robots.txt` (AI crawlers allowed), `llms.txt`, JSON-LD (Person, WebSite, FAQPage, SoftwareApplication, Blog, Article), answer-first copy and FAQ.

## Deploy
Push to GitHub and import into Vercel. Set `NEXT_PUBLIC_SITE_URL`.

## Fonts
Inter loads through `next/font`. SF Pro is used on Apple devices through the system font stack (Apple's licence does not allow hosting it on the web).
