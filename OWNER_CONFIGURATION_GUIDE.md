# GVS Consulting — Owner Content & Configuration Guide

This guide explains how to update all editable copy, founder/principal credentials, engagement case studies, contact channels, and external email delivery for the GVS Consulting website.

---

## 1. Where Content Lives

All website text, section visibility settings, and profile records are centralized in a single typed file:

- `src/data/gvsContent.ts`

Every field awaiting exact institution/company names or verified business channels is marked in `src/data/gvsContent.ts` with:

```ts
// REPLACE WITH EXACT NAME
// REPLACE WITH VERIFIED CLIENT DATA
```

### Quick 1-Click Updates for Your Resume Entries
Search `// REPLACE WITH EXACT NAME` in `src/data/gvsContent.ts` to fill in the exact names for:
1. `[Previous Company — Sweden]` (Operations & Commercial Specialist)
2. `[University / Field of Study]` (University Degree)
3. `[Institution / Specialization]` (Professional Diploma)

> **Important Authenticity Rule:** Never publish unverified client metrics, NDA claims, academic degrees, employer history, or placeholder email addresses as real facts.

---

## 2. Content the Owner Can Update Directly (`src/data/gvsContent.ts`)

### A. Principal Advisor Profile (`principal`)
1. **Name & Location**:
   - Set `isVerified: true`.
   - Uncomment and fill `fullName` (e.g., `"Your Verified Name"`) and `location` (optional).
2. **Portrait**:
   - Save a high-resolution `3:4` aspect-ratio portrait into `public/images/principal-portrait.jpg` (or `.webp`).
   - Uncomment `portrait` in `gvsContent.ts` and set `src`, `alt`, `width`, and `height`.
   - When `portrait` is omitted, the site renders the bespoke GVS Monogram architectural plate automatically.
3. **Biography & Philosophy**:
   - Edit `headline`, `biography` paragraphs, and `advisoryPhilosophy`.
4. **Chronological Resume (`resumeEntries`)**:
   - Add 4–5 chronological objects matching `{ startYear, endYear, role, organizationOrSector, summary, verifiedImpact? }`.
   - Leave `resumeEntries: []` to show the discreet fallback notice (`resumeUnavailableNotice`).
5. **Credentials & Core Disciplines**:
   - Add only verified degrees, certifications, or board affiliations in `credentials: []`.
   - Adjust `disciplines` tags to match your actual practice areas.

### B. Engagements & Case Studies (`engagementsSection.items`)
Currently all four cases (`CASE 01 / 04` – `CASE 04 / 04`) are marked:
- `publicationMode: "illustrative_scenario"`
- `metrics: []`

To publish a real, client-approved case study:
1. Change `publicationMode` to `"verified_engagement"`.
2. Update `sector`, `category`, `engagementType`, `confidentialityStatus`, `headline`, `summary`, `bottleneck`, `traditionalModernApproach`, `deliverables`, and `outcome`.
3. Optionally add verified metrics:
   ```ts
   metrics: [
     { label: "Verified Outcome", value: "Your Verified Figure", verified: true },
   ]
   ```
4. Optionally hide an engagement temporarily by setting `isPublished: false`.

### C. Contact Channels (`contact`)
1. **Direct Click-to-Copy Email**:
   - Uncomment `contact.email` and supply your real business email with `isVerifiedBusinessEmail: true`.
   - Leave `contact.email` commented out to keep the click-to-copy block hidden until ready.
2. **Scheduling / Calendar Link**:
   - Uncomment `calendarUrl` and `calendarLabel` when you have an active scheduling link.
3. **Social Profiles (`socialLinks`)**:
   - Add only real, active profiles with `isVerified: true` (e.g., LinkedIn).
4. **NDA Wording**:
   - Set `ndaAvailableUponRequest: true` and provide `ndaNotice: "NDA AVAILABLE UPON REQUEST"` only after confirming this with legal counsel.

### D. Advisory Services & Section Visibility
- Edit `advisorySection.services` and `advisorySection.processSteps`.
- Toggle any chapter on or off under `visibility` (`engagements`, `philosophy`, `advisory`, `principal`, `contact`, `marquee`).

---

## 3. Configuration Requiring a Developer

- Structural layout, typography scale, or design token adjustments (`src/styles/tokens.css`, `tailwind.config.ts`).
- Adding new routes, custom SVG plates (`src/components/EngagementPlate.tsx`), or modifying inquiry API validation rules (`src/lib/inquiry/schema.ts`).
- Updating Content Security Policy or HTTP headers (`next.config.ts`).

---

## 4. External Services Requiring Owner Credentials (`.env.local` / Hosting Env Vars)

The Private Inquiry form submits to `POST /api/inquiry`. Until real mail/webhook credentials are configured, the backend honestly returns HTTP `503` rather than faking delivery.

Choose **one** delivery provider in your hosting environment (never commit `.env.local`):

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

## 5. Legal & Business Statements Requiring Owner Approval

Before public launch, have qualified legal counsel review:
- [Privacy Policy (`src/app/privacy/page.tsx`)](file:///c:/Users/Administrator/Documents/portfolio/src/app/privacy/page.tsx) — entity name, jurisdiction, data controller address, and inquiry retention rules.
- `contact.ndaAvailableUponRequest` and `contact.confidentialityLabel` in `src/data/gvsContent.ts`.
- All case-study confidentiality descriptions (`confidentialityStatus`) against signed client agreements.
