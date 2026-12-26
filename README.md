# Oneverty — Official Enterprise AI Website

Official bilingual (**English / Arabic**) marketing website for **[Oneverty](https://oneverty.com)**, an enterprise artificial intelligence engineering company founded by **Waleed Elagmy** (Founder & CEO).

## Architecture & Capabilities
- **Framework:** Next.js 15 (App Router, Static SSG), TypeScript, Tailwind CSS
- **Bilingual SEO Routes:** Full LTR English (`/`, `/services`, `/services/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms`) and RTL Arabic (`/ar`, `/ar/services`, `/ar/services/[slug]`, `/ar/about`, `/ar/contact`, `/ar/privacy-policy`, `/ar/terms`) with bidirectional `hreflang` alternates
- **Technical SEO & GEO / AEO:**
  - Dynamic `sitemap.xml` covering all 20 bilingual public pages
  - AI-crawler-friendly `robots.txt` (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Applebot`, `Google-Extended`)
  - Structured JSON-LD (`Organization`, `Person` for Waleed Elagmy, `WebSite`, `OfferCatalog`, `Service`, `FAQPage`, `BreadcrumbList`)
  - AI discovery manifests at `/llms.txt` and `/llms-full.txt`
  - Dynamic Open Graph card (`/opengraph-image`) and `manifest.webmanifest`

## Local Development
```bash
npm install
npm run dev
# Preview at http://localhost:3050 (EN) and http://localhost:3050/ar (AR)
```

## Production Deployment (Vercel)
1. Import this repository into **Vercel** (Framework Preset: `Next.js`, Root Directory: `./`).
2. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL=https://oneverty.com`
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token-from-google-search-console>`
   - `NEXT_PUBLIC_BING_SITE_VERIFICATION=<token-from-bing-webmaster-tools>`
3. Attach custom domain `oneverty.com` (and redirect `www.oneverty.com` → `oneverty.com` with 308 Permanent Redirect).
