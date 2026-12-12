# oil

Corporate website for **Global Pipeline Line Technical Support FZE LLC**, built with Next.js 16, Tailwind CSS 4 and Motion.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

- `src/lib/site.ts`: all content (company details, services, industries, products). Values marked `TODO(client)` are placeholders.
- `src/lib/site.ts` → `livePages`: uncomment a page to publish it. Hidden pages redirect to the home page.
- `src/app/page.tsx`: home page sections, one line each (files in `src/components/home/`).
- `public/company-profile.pdf`: add the client's company profile here.

## Environment

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_GA_ID`: Google Analytics 4
- `NEXT_PUBLIC_GSC_VERIFICATION`: Google Search Console
- `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM`: enquiry form email (Resend)

The enquiry form uses an API route, so deploy to a Node host such as Vercel (not static hosting).
