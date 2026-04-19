# Puneet Verma — Portfolio

Premium glassmorphism portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Shadcn-style** UI primitives.

## Prerequisites

- Node.js 20+
- npm

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Customize

- **Profile & links**: edit `src/lib/data.ts` (name, email, social URLs, projects, skills, timeline).
- **Site URL for SEO**: update `siteUrl` in `src/app/layout.tsx` to your deployed domain.
- **Contact form**: the form shows a success message locally; connect it to your API, Resend, Formspree, or similar.

## Stack

Next.js 16 · React 19 · Tailwind CSS v4 · Framer Motion · Radix UI · Lucide

Typography uses **self-hosted** [Fontsource](https://fontsource.org/) variable fonts (Outfit + DM Sans) so production builds do not depend on runtime Google Fonts requests.
