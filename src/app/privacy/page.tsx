import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { gvsContent } from "@/data/gvsContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How GVS Consulting handles private inquiry submissions, minimal data collection, and security safeguards.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <header className="border-b border-hairline bg-obsidian/95">
        <div className="mx-auto flex h-[76px] max-w-editorial items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="flex items-center gap-3 text-ivory transition-colors hover:text-gold"
          >
            <GvsLogo variant="compact" decorative className="h-7 w-auto" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em]">
              {gvsContent.brand.fullName}
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 border border-hairline px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Return to Practice</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
          LEGAL & DISCRETION NOTICE
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-ivory sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-stone">
          GVS Consulting · Minimal Data & Private Inquiry Handling
        </p>

        <div className="mt-10 border border-gold/30 bg-elevated p-5 text-xs leading-relaxed text-stone">
          <span className="font-mono uppercase tracking-[0.16em] text-gold">
            Owner Review Notice ·{" "}
          </span>
          This privacy statement accurately reflects the technical behavior of
          the GVS Consulting website. Before commercial launch, the practice
          owner should have legal counsel review and tailor jurisdiction-specific
          clauses (such as business entity registration, data controller contact
          details, and retention terms).
        </div>

        <div className="mt-12 space-y-10 divide-y divide-hairline text-sm leading-relaxed text-ivory/90 sm:text-base">
          <section className="pt-2">
            <h2 className="font-serif text-2xl text-gold">
              1. Information Collected Through Private Inquiries
            </h2>
            <p className="mt-3 text-stone">
              When you submit the Private Inquiry form, this site collects only
              the fields you voluntarily provide: your full name, email
              address, organization or individual designation, selected primary
              bottleneck, and brief context message.
            </p>
          </section>

          <section className="pt-8">
            <h2 className="font-serif text-2xl text-gold">
              2. How Inquiry Data Is Processed & Delivered
            </h2>
            <p className="mt-3 text-stone">
              Submitted inquiries are validated, sanitized, and transmitted
              directly to the configured GVS Consulting recipient via the
              server-side inquiry endpoint (<code>/api/inquiry</code>). This
              application does not store submitted inquiry messages in a public
              or client-accessible database.
            </p>
          </section>

          <section className="pt-8">
            <h2 className="font-serif text-2xl text-gold">
              3. Cookies & Third-Party Tracking
            </h2>
            <p className="mt-3 text-stone">
              This website does not deploy third-party advertising trackers,
              behavioral analytics cookies, or cross-site profiling scripts.
              Fonts are served locally through the application build rather than
              third-party browser trackers.
            </p>
          </section>

          <section className="pt-8">
            <h2 className="font-serif text-2xl text-gold">
              4. Sensitive Information Guidance
            </h2>
            <p className="mt-3 text-stone">
              Initial inquiries are intended only to establish whether a
              consultation is appropriate. Please refrain from submitting trade
              secrets, confidential financial statements, or regulated personal
              records through the web form.
            </p>
          </section>

          <section className="pt-8">
            <h2 className="font-serif text-2xl text-gold">
              5. Security Measures
            </h2>
            <p className="mt-3 text-stone">
              The inquiry endpoint enforces strict schema validation, input
              sanitization, origin verification, duplicate-submission prevention,
              and rate limiting to protect against abuse. Production deployments
              should operate exclusively over HTTPS.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
