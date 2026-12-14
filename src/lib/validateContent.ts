import type { GvsContent } from "@/types/gvs";

const FORBIDDEN_PATTERNS: readonly { label: string; pattern: RegExp }[] = [
  { label: "[FOUNDER NAME]", pattern: /\[FOUNDER NAME\]/i },
  { label: "TBD", pattern: /\bTBD\b/i },
  { label: "Lorem Ipsum", pattern: /lorem\s+ipsum/i },
  { label: "PLACEHOLDER", pattern: /\bPLACEHOLDER\b/i },
];

const EXPECTED_CHAPTER_IDS = [
  "overview",
  "engagements",
  "philosophy",
  "advisory",
  "principal",
  "contact",
] as const;

export interface ContentValidationResult {
  valid: boolean;
  errors: string[];
}

function collectStringValues(value: unknown, output: string[] = []): string[] {
  if (typeof value === "string") {
    output.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) {
      collectStringValues(item, output);
    }
  } else if (value !== null && typeof value === "object") {
    for (const entry of Object.values(value)) {
      collectStringValues(entry, output);
    }
  }
  return output;
}

/**
 * Validates structural and authenticity rules for gvsContent:
 * 1. Exactly 6 chapters matching the canonical 01-06 sequence.
 * 2. No raw placeholder strings published in user-facing string values.
 * 3. Illustrative scenarios cannot carry fabricated metrics.
 * 4. Contact email & social links are only exposed when explicitly verified.
 */
export function validateGvsContent(content: GvsContent): ContentValidationResult {
  const errors: string[] = [];

  if (content.chapters.length !== EXPECTED_CHAPTER_IDS.length) {
    errors.push(
      `Expected ${EXPECTED_CHAPTER_IDS.length} chapters, found ${content.chapters.length}.`
    );
  } else {
    content.chapters.forEach((chapter, index) => {
      if (chapter.id !== EXPECTED_CHAPTER_IDS[index]) {
        errors.push(
          `Chapter at index ${index} has id "${chapter.id}", expected "${EXPECTED_CHAPTER_IDS[index]}".`
        );
      }
      const expectedNum = String(index + 1).padStart(2, "0");
      if (chapter.number !== expectedNum) {
        errors.push(
          `Chapter "${chapter.id}" has number "${chapter.number}", expected "${expectedNum}".`
        );
      }
    });
  }

  for (const engagement of content.engagementsSection.items) {
    if (
      engagement.publicationMode === "illustrative_scenario" &&
      engagement.metrics.length > 0
    ) {
      errors.push(
        `Engagement "${engagement.id}" is an illustrative scenario and must not contain metrics.`
      );
    }
    if (engagement.publicationMode === "verified_engagement") {
      for (const metric of engagement.metrics) {
        if (!metric.verified) {
          errors.push(
            `Engagement "${engagement.id}" contains unverified metric "${metric.label}".`
          );
        }
      }
    }
  }

  if (content.contact.email && !content.contact.email.isVerifiedBusinessEmail) {
    errors.push("Configured contact email must have isVerifiedBusinessEmail = true.");
  }

  for (const social of content.contact.socialLinks) {
    if (!social.isVerified) {
      errors.push(`Social link "${social.label}" must be verified before publishing.`);
    }
  }

  const allValues = collectStringValues(content);
  for (const str of allValues) {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.pattern.test(str)) {
        errors.push(`Content value contains forbidden placeholder token "${rule.label}".`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
