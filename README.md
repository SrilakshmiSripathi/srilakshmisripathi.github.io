# srilakshmi.dev

Personal portfolio and resume site for Srilakshmi Sripathi — full-stack software engineer and research data engineer. Static site built with Next.js (App Router, static export) + React + TypeScript, deployed to GitHub Pages.

**Live:** https://srilakshmi.dev

## Commands

The `next` CLI is a local dependency — always run it through npm (or `npx`), never directly.

```bash
npm ci          # install dependencies
npm run dev     # dev server on http://localhost:3000
npm run build   # static export to ./out
npm run start   # serve the production build
```

## Structure

- `app/` — pages & routes (App Router)
  - `page.tsx` — portfolio home
    - `resume/route.ts` — serves the resume PDF
  - `components/` — Nav, CertCard, Expandable, GoToTop, HelixScaleDiagram, PublicationCard
  - `content.jsonl/` — structured JSONL feed (one object per line)
  - `sitemap.ts`, `robots.ts` — SEO routes
- `lib/data.ts` — all content: profile, skills, experience, projects, certifications, education
- `assets/SrilakshmiSripathi.pdf` — resume PDF source (also served at `/resume`)
- `public/` — `llms.txt`, `CNAME`, `.nojekyll`

## Content

Everything content-related lives in `lib/data.ts`. Editing that file updates the home page and JSONL feed. `public/llms.txt` is hand-maintained — update it alongside content changes.

## Resume

- Downloadable resume PDF: `/resume`

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds on push to `main` and deploys the static `./out` folder to GitHub Pages. `public/CNAME` pins the custom domain.

## License

All rights reserved — © Srilakshmi Sripathi.
