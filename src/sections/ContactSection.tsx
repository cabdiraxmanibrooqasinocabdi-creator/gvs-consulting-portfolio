"use client";

import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { InquiryForm } from "@/components/InquiryForm";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import type { ContactConfiguration } from "@/types/gvs";

interface ContactSectionProps {
  contact: ContactConfiguration;
  isDeliveryConfigured: boolean;
}

export function ContactSection({
  contact,
  isDeliveryConfigured,
}: ContactSectionProps) {
  const verifiedSocials = contact.socialLinks.filter((link) => link.isVerified);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-editorial px-6 sm:px-10 lg:px-12 xl:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
              <span>06</span>
              <span>—</span>
              <span>{contact.confidentialityLabel}</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="contact-heading"
              lines={[contact.headline]}
              className="font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-normal leading-[1.06] text-ink"
            />

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-sage">
              {contact.supportingCopy}
            </p>

            {contact.email && contact.email.isVerifiedBusinessEmail && (
              <div className="mt-8">
                <CopyEmailButton email={contact.email} />
              </div>
            )}

            {verifiedSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {verifiedSocials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-hairline bg-pure px-4 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              formConfig={contact.form}
              sensitiveDataNotice={contact.sensitiveDataNotice}
              isDeliveryConfigured={isDeliveryConfigured}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
