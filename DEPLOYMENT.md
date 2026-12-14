# GVS Consulting — Production Build & Deployment Guide

This project is built on **Next.js 15 App Router** (TypeScript + Tailwind CSS + Node.js API Route `/api/inquiry`).

---

## 1. Prerequisites

- Node.js `>= 20.0.0` (verified on `v24.13.0`)
- npm `>= 10`
- HTTPS-enabled Node.js hosting platform (e.g., Vercel, Railway, Render, Fly.io, or a VPS with Node.js + reverse proxy such as Nginx/Caddy).
  - **Note:** Static-only export (`output: "export"`) is **not** compatible with the server-side `POST /api/inquiry` endpoint; deploy to a Node.js-capable Next.js host.

---

## 2. Environment Variables

Configure the following environment variables in your hosting provider (see `.env.example`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL (e.g., `https://gvsconsulting.com`) used for SEO metadata, `sitemap.xml`, `robots.txt`, and Origin/CSRF validation. |
| `INQUIRY_DELIVERY_PROVIDER` | For live form | One of `smtp`, `resend`, or `webhook`. |
| `INQUIRY_TO_EMAIL` | For `smtp` / `resend` | Verified business email receiving private inquiries. |
| `INQUIRY_FROM_EMAIL` | For `smtp` / `resend` | Verified sender identity matching your mail server or domain. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | For `smtp` | SMTP mail server credentials. |
| `RESEND_API_KEY` | For `resend` | Resend API key. |
| `INQUIRY_WEBHOOK_URL`, `INQUIRY_WEBHOOK_SECRET` | For `webhook` | HTTPS webhook target and optional HMAC-SHA256 signing secret (`X-GVS-Signature`). |

> **Security:** Never place SMTP passwords, Resend API keys, or webhook secrets inside `NEXT_PUBLIC_*` variables or `src/data/gvsContent.ts`.

---

## 3. Verification & Production Build Commands

Run all checks locally or in CI before deploying:

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

To run the production server locally:

```bash
npm run start
```

---

## 4. Custom Domain, HTTPS & DNS Checklist

1. Point your custom domain (`gvsconsulting.com` / `www`) to your hosting provider via `A`/`AAAA` or `CNAME` records.
2. Enable automatic TLS/HTTPS certificates (`Strict-Transport-Security` header is preconfigured in `next.config.ts`).
3. Set `NEXT_PUBLIC_SITE_URL` to the exact canonical HTTPS origin (`https://gvsconsulting.com`) so `POST /api/inquiry` Origin verification and `sitemap.xml` / `robots.txt` match your live domain.
4. If using `smtp` or `resend`, configure SPF, DKIM, and DMARC DNS records on your sending domain so client inquiry notifications never land in spam.

---

## 5. Post-Deployment Verification Checklist

1. Visit `https://your-domain/` and verify HTTP `200`, security headers (`CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`), and `/privacy`, `/robots.txt`, `/sitemap.xml`.
2. Check `GET https://your-domain/api/inquiry` returns `{"configured":true}` once mail environment variables are active.
3. Submit a real test inquiry from the live site and confirm the formatted notification arrives in `INQUIRY_TO_EMAIL` with the matching `GVS-...` reference ID.
