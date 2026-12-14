# GVS Consulting

Partner-led business advisory and custom software development website (**White × Forest Green** daylight architecture) built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Vitest**.

- **Practice Scope:** Hotel & Hospitality Advisory, Transport & Logistics Business, Software Development (Systems, Websites & Apps), and Offer & Growth Strategy.
- **Leadership:** Partner & Lead Consultant **Zakaria Osman** (`src/data/gvsContent.ts`).
- **Languages:** Full runtime switching across **English (`EN`)**, **Swedish (`SV`)**, **Dutch (`NL`)**, and **Arabic (`AR`, full RTL layout)**.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Start production Node.js server
- `npm run typecheck` — Run strict TypeScript check (`tsc --noEmit`)
- `npm run lint` — Run ESLint (`next lint`)
- `npm test` — Run Vitest unit, integration, and accessibility test suites

## Key Documentation

- [Owner Content & Configuration Guide](OWNER_CONFIGURATION_GUIDE.md)
- [Deployment & Production Guide](DEPLOYMENT.md)
- [Environment Template](.env.example)
