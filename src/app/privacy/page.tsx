"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GvsLogo } from "@/components/GvsLogo";
import { useLanguage } from "@/components/LanguageProvider";

export default function PrivacyPolicyPage() {
  const { ui } = useLanguage();
  const { privacyPage } = ui;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-hairline bg-pure">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            href="/"
            aria-label="Return to GVS Consulting"
            className="flex items-center"
          >
            <GvsLogo variant="compact" tone="dark" className="h-9 w-auto" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline px-4 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-mint"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{privacyPage.backHome}</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-leaf">
          {privacyPage.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl text-ink">
          {privacyPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-sage">
          {privacyPage.subtitle}
        </p>

        <div className="mt-12 space-y-6">
          {privacyPage.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-hairline bg-pure p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-slate-sage">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
