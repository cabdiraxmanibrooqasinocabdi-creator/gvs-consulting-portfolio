# GVS Consulting — Owner Content & Configuration Guide

This guide explains how to update all copy, languages, practice focus areas, contact channels, and inquiry email forwarding for the GVS Consulting website.

---

## 1. Where Content Lives

All website text and translations are centralized in typed configuration files:

- **Default English configuration & domain model:** `src/data/gvsContent.ts`
- **Multilingual editions (`EN`, `SV`, `NL`, `AR` with RTL):** `src/data/gvsTranslations.ts`

Fields awaiting verified real-world contact channels are marked with:

```ts
// REPLACE WITH VERIFIED CLIENT DATA
```

> **Authenticity Rule:** Never publish unverified client metrics, invented company histories, or placeholder email addresses as real facts.

---

## 2. Content the Owner Can Update Directly

### A. Principal & Practice Profile (`principal` in `src/data/gvsContent.ts` & `src/data/gvsTranslations.ts`)
1. **Name & Role**:
   - Currently configured as **`Zakaria Osman`** — **`Partner & Lead Consultant`** across all 4 languages.
   - Portrait photography and personal bio/credential blocks are intentionally omitted per client direction.
2. **Practice & Capability Resumé (`resumeEntries`)**:
   - Four core blocks covering **Hotel & Hospitality Advisory**, **Transport & Logistics Business**, **Software Development — Systems, Websites & Apps**, and **Business Strategy**.
   - Adjust `disciplines` tags and `methodology` items as services evolve.

### B. Practice Focus Areas / Showcase (`engagementsSection.items`)
Currently all four showcase records (`01 / 04` – `04 / 04`) highlight core domains (**Hotel Advisory**, **Transport Business**, **Systems, Websites & Apps**, **Growth Advisory**) with `publicationMode: "illustrative_scenario"` and `metrics: []`.

To publish a verified client engagement in any slot:
1. Change `publicationMode` to `"verified_engagement"`.
2. Update `sector`, `category`, `engagementType`, `headline`, `summary`, `bottleneck`, `traditionalModernApproach`, `deliverables`, and `outcome` in `gvsContent.ts` and `gvsTranslations.ts`.
3. Optionally attach verified outcomes:
   ```ts
   metrics: [
     { label: "Verified Outcome", value: "Your Verified Figure", verified: true },
   ]
   ```

### C. Contact Channels (`contact`)
1. **Direct Click-to-Copy Email**:
   - Provide your live business email in `contact.email` with `isVerifiedBusinessEmail: true`.
   - Leave `contact.email: undefined` to keep click-to-copy hidden until verified.
2. **Scheduling / Social Links**:
   - Add verified `calendarUrl` or `socialLinks` entries (`isVerified: true`) when active.

### D. Languages & Section Visibility
- Supported runtime locales in `src/data/gvsTranslations.ts`: **`en`**, **`sv`**, **`nl`**, **`ar`** (automatic `dir="rtl"` + `IBM Plex Sans Arabic`).
- Toggle any section on or off via `visibility` (`engagements`, `philosophy`, `advisory`, `principal`, `contact`, `marquee`).

---

## 3. Configuration Requiring a Developer

- Design tokens, colors, or font scales (`src/styles/tokens.css`, `tailwind.config.ts`).
- Visual brand assets (`src/components/GvsLogo.tsx`, `public/favicon.svg`, `public/images/*`, `public/videos/*`).
- Inquiry schema options (`BOTTLENECK_OPTIONS` in `src/lib/inquiry/schema.ts`) and CSP headers (`next.config.ts`).

---

## 4. External Services Requiring Owner Credentials (`.env.local` / Hosting Env Vars)

The inquiry form submits to `POST /api/inquiry`. Until real mail or webhook credentials are set in `.env.local` or Vercel Environment Variables, the API returns HTTP `503` instead of faking delivery.

Choose **one** delivery provider:

### Option A — SMTP (Standard Business Mailbox)
```env
INQUIRY_DELIVERY_PROVIDER=smtp
INQUIRY_TO_EMAIL=your-receiving-inbox@yourdomain.com
INQUIRY_FROM_EMAIL=website@yourdomain.com
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
```

### Option B — Resend API
```env
INQUIRY_DELIVERY_PROVIDER=resend
INQUIRY_TO_EMAIL=your-receiving-inbox@yourdomain.com
INQUIRY_FROM_EMAIL=GVS Consulting <inquiries@yourdomain.com>
RESEND_API_KEY=re_your_api_key
```

### Option C — Signed Webhook
```env
INQUIRY_DELIVERY_PROVIDER=webhook
INQUIRY_WEBHOOK_URL=https://your-private-endpoint.example/gvs-inquiries
INQUIRY_WEBHOOK_SECRET=your-hmac-signing-secret
```

---

## 5. Legal Review Before Public Launch

- Review [Privacy Policy (`src/app/privacy/page.tsx`)](file:///c:/Users/Administrator/Documents/portfolio/src/app/privacy/page.tsx) and localized notices in `src/data/gvsTranslations.ts` with legal counsel.
