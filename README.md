# Kundan Kumar Portfolio

A personal developer portfolio for **Kundan Kumar**, an aspiring developer from India interested in Artificial Intelligence, software development, programming, and cybersecurity. Designed with a clean editorial aesthetic, light/dark theme persistence, accessible interactions, and strict honesty across education, skills, and in-progress projects.

## Technology Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (with custom CSS variables and class-based dark mode)
- **Icons:** Lucide React and accessible inline SVG social marks

> Note: This is a static frontend application requiring no backend, API keys, or environment secrets.

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Minimal KK monogram favicon
│   ├── og-image.svg             # Minimal typographic social preview card (1200×630)
│   ├── robots.txt               # Robots directive with sitemap placeholder
│   └── sitemap.xml              # XML sitemap with domain placeholder
├── src/
│   ├── components/
│   │   ├── AboutAndEducation.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── CybersecuritySection.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── JourneySection.tsx
│   │   ├── ProjectCaseStudy.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── SocialAndContact.tsx
│   │   └── SocialIcon.tsx
│   ├── data/
│   │   └── portfolio.ts         # Verified profile, skills, projects, journey & links
│   ├── hooks/
│   │   ├── useHashRoute.ts      # Section anchor & project case-study routing
│   │   └── useTheme.ts          # Persistent light/dark theme preference
│   ├── types/
│   │   └── portfolio.ts         # Strict domain TypeScript definitions
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                   # SEO metadata, OpenGraph, Twitter & JSON-LD
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   The app runs on port `3000` by default.

## Available Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run strict TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Build the bundle into `dist/` (set `NODE_ENV=production` if shell defaults to `development`) |
| `npm run preview` | Preview the production build locally |
| `npm run clean` | Remove build artifacts |

## Deployment Instructions

1. Replace the `https://YOUR-DOMAIN.example/` placeholder in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your real production domain. (Optionally export `public/og-image.svg` to a 1200×630 PNG/JPG for maximum compatibility with older social crawlers.)
2. Run `npm run lint && NODE_ENV=production npm run build`.
3. Deploy the static contents of `dist/` to any static hosting provider (such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages). Because case studies use hash-based routing (`#/projects/:slug`), no special server rewrite rules are required.

## Updating Content

All portfolio copy, skills, project case studies, social links, and certifications are managed in `src/data/portfolio.ts`:

- **Verified Screenshots:** Replace the empty state in `ProjectCaseStudy.tsx` when real project screenshots are ready.
- **Public Repository URLs:** Add `repositoryUrl` to individual entries in `PROJECTS` when repositories become public.
- **Certifications:** Add verified objects to the `CERTIFICATIONS` array to automatically switch out of the empty state.

## Known Limitations

- **No Live Domain Yet:** Canonical URL, social preview image URL, `robots.txt`, and `sitemap.xml` contain clearly marked placeholders (`YOUR-DOMAIN.example`).
- **Pending Project Assets:** Real screenshots, verified completed-feature lists, and individual repository URLs are not yet available for SmartStudy AI, NoticeLens AI, or School Project Maker.
- **No Backend Contact Form:** Contact uses a direct `mailto:` link and a one-click copy-email button rather than a simulated form.
- **No Automated Test Runner Configured:** `package.json` does not include a unit/E2E test runner script (`vitest` / `playwright`). Strict TypeScript checking (`tsc --noEmit`) and production build (`NODE_ENV=production npm run build`) are verified.
- **Template Dependencies Retained:** Pre-existing runtime template packages (`@google/genai`, `express`, `dotenv`, `@types/express`) and capability metadata remain in place for workspace compatibility even though this static portfolio does not import them.
