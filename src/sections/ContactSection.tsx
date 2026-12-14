"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { CurtainImage } from "@/components/CurtainImage";
import { InquiryForm } from "@/components/InquiryForm";
import { KineticMarquee } from "@/components/KineticMarquee";
import { MaskedSplitHeadline } from "@/components/MaskedSplitHeadline";
import { PerspectiveGrid } from "@/components/PerspectiveGrid";
import { TextRoll } from "@/components/TextRoll";
import type { ContactConfiguration, ImageAssetRef } from "@/types/gvs";

interface ContactSectionProps {
  contact: ContactConfiguration;
  deskPhoto?: ImageAssetRef;
  principalLocation?: string;
  isDeliveryConfigured: boolean;
}

const ROTATING_MANDATES = [
  "CAPACITY ARCHITECTURE",
  "OFFER RESTRUCTURING",
  "EXECUTIVE ADVISORY",
] as const;

const TOP_RIBBON_ITEMS = [
  "CAPACITY",
  "OFFERS",
  "WORKFLOWS",
  "DISCRETION",
] as const;

const BOTTOM_RIBBON_ITEMS = [
  "PROJECT-BASED MANDATES",
  "NDA CONFIDENTIALITY",
  "ACCEPTING PRIVATE INQUIRIES",
] as const;

export function ContactSection({
  contact,
  deskPhoto,
  principalLocation,
  isDeliveryConfigured,
}: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mandateIdx, setMandateIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setMandateIdx((prev) => (prev + 1) % ROTATING_MANDATES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const headlineParts = contact.headline.split(":");
  const headlineFirst = headlineParts[0]
    ? `${headlineParts[0]}:`
    : contact.headline;
  const headlineSecond = (headlineParts[1]?.trim() || "").replace(/\.+$/, "");

  const headlineLines = headlineSecond
    ? [headlineFirst, headlineSecond]
    : [headlineFirst];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-hairline bg-obsidian pb-24 sm:pb-28 lg:pb-36"
    >
      <PerspectiveGrid variant="deep" />

      {/* Dual-Ribbon Velocity-Responsive Kinetic Band at Top of Contact Stage */}
      <div
        aria-hidden="true"
        className="relative z-10 overflow-hidden border-b border-hairline bg-obsidian/70 py-10 sm:py-14"
      >
        <KineticMarquee
          items={TOP_RIBBON_ITEMS}
          separator="diamond"
          speedPxPerSec={54}
        />
        <div className="-rotate-[1.2deg] pt-3">
          <KineticMarquee
            items={BOTTOM_RIBBON_ITEMS}
            separator="✦"
            reverse
            speedPxPerSec={46}
            variant="stroke"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-editorial px-6 pt-16 sm:px-10 sm:pt-20 lg:px-12 xl:px-14">
        {/* Colossal Extra-Bold Contact Header Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-14 grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-gold">
              <span className="border border-hairline px-2 py-0.5">06</span>
              <span>CONTACT</span>
            </div>

            <MaskedSplitHeadline
              as="h2"
              id="contact-heading"
              lines={headlineLines}
              accentWord={headlineSecond || undefined}
              accentClassName="text-gold"
              splitBy="chars"
              className="font-sans text-[clamp(2.85rem,8.2vw,7.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-ivory"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone sm:text-base">
              {contact.supportingCopy}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Mandate Tag, Confidentiality, Desk Accent & Direct Channels */}
          <div className="space-y-7 lg:col-span-5">
            {/* Rotating Mandate Availability Tag */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="text-stone">OPEN FOR</span>
              <span className="bg-ivory px-2.5 py-1 font-medium text-obsidian">
                {ROTATING_MANDATES[mandateIdx]}
              </span>
            </div>

            {/* Confidentiality & NDA Strip */}
            <div className="border border-hairline bg-elevated/85 p-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
                <span className="inline-block h-1.5 w-1.5 bg-gold" />
                <span className="text-gold">{contact.confidentialityLabel}</span>
                {contact.ndaAvailableUponRequest && contact.ndaNotice && (
                  <>
                    <span className="text-stone" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-ivory/90">{contact.ndaNotice}</span>
                  </>
                )}
              </div>
              {principalLocation && (
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                  ADVISORY BASE · {principalLocation}
                </p>
              )}
            </div>

            {/* Subtle Editorial Desk Consultation Frame */}
            {deskPhoto && (
              <div
                data-reticle-box
                className="border border-hairline bg-elevated/75 p-3"
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-5 aspect-[3/4] overflow-hidden bg-surface">
                    <CurtainImage className="h-full w-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={deskPhoto.src}
                        alt={deskPhoto.alt}
                        width={deskPhoto.width}
                        height={deskPhoto.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </CurtainImage>
                  </div>
                  <div className="col-span-7 pr-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      DIRECT PRINCIPAL REVIEW
                    </p>
                    <p className="mt-2 font-serif text-xl leading-snug text-ivory">
                      Every mandate starts with a direct, confidential review.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone">
                      Project-based scopes are defined only after verifying the
                      underlying constraint.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Verified Click-to-Copy Email (hidden automatically if unverified/unset) */}
            <CopyEmailButton email={contact.email} />

            {/* Verified Calendar Link (hidden automatically if unset) */}
            {contact.calendarUrl && (
              <a
                href={contact.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 border border-hairline px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <TextRoll
                  text={contact.calendarLabel || "Schedule an Introductory Call"}
                />
                <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Right Column: Private Inquiry Form */}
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
