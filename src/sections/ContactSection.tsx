"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { InquiryForm } from "@/components/InquiryForm";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { ContactConfiguration } from "@/types/gvs";

const AdvisoryGlobe3D = dynamic(
  () =>
    import("@/components/AdvisoryGlobe3D").then((mod) => mod.AdvisoryGlobe3D),
  { ssr: false }
);

interface ContactSectionProps {
  contact: ContactConfiguration;
  isDeliveryConfigured: boolean;
}

/**
 * Chapter 07 — Contact & Client Acquisition (v13 Unboxed Monograph):
 * Unboxed client profile ledger, direct verified email desk, floating monochrome
 * GlobePulse corridor stage, and clean correspondence sheet.
 */
export function ContactSection({
  contact,
  isDeliveryConfigured,
}: ContactSectionProps) {
  const verifiedSocials = contact.socialLinks.filter((link) => link.isVerified);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-editorial px-4 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
              <span>07</span>
              <span>—</span>
              <span>{contact.confidentialityLabel}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="contact-heading"
              lines={[contact.headline]}
              className="font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />

            <p className="mt-5 text-base leading-relaxed text-slate-sage sm:text-[17px]">
              {contact.supportingCopy}
            </p>

            {/* Unboxed 8 Client & Organization Profiles */}
            <ScrollReveal
              delay={0.08}
              className="mt-9 border-t border-hairline pt-6"
            >
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-forest">
                {contact.clientTypesHeading}
              </p>
              <ul className="grid gap-2 text-xs text-ink sm:grid-cols-2 sm:gap-x-5 sm:gap-y-2.5 sm:text-sm">
                {contact.welcomedClients.map((client) => (
                  <li key={client} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1 w-1 shrink-0 bg-forest"
                    />
                    <span>{client}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {contact.email && contact.email.isVerifiedBusinessEmail && (
              <div className="mt-8 border-t border-hairline pt-6">
                <CopyEmailButton email={contact.email} />
              </div>
            )}

            <AdvisoryGlobe3D />

            {verifiedSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {verifiedSocials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[42px] items-center gap-1.5 border border-hairline bg-pure px-4 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <InquiryForm
              formConfig={contact.form}
              sensitiveDataNotice={contact.sensitiveDataNotice}
              isDeliveryConfigured={isDeliveryConfigured}
              directEmail={
                contact.email?.isVerifiedBusinessEmail
                  ? contact.email.address
                  : undefined
              }
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
