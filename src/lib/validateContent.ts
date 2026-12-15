import type { GvsContent } from "@/types/gvs";

const FORBIDDEN_PATTERNS: readonly { label: string; pattern: RegExp }[] = [
  { label: "[FOUNDER NAME]", pattern: /\[FOUNDER NAME\]/i },
  { label: "TBD", pattern: /\bTBD\b/i },
  { label: "Lorem Ipsum", pattern: /lorem\s+ipsum/i },
  { label: "PLACEHOLDER", pattern: /\bPLACEHOLDER\b/i },
];

const EXPECTED_CHAPTER_IDS = [
  "overview",
  "about",
  "solutions",
  "approach",
  "industries",
  "leadership",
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
 * 1. Exactly 7 chapters matching 01 Overview through 07 Contact.
 * 2. Hero copy remains strictly industry-agnostic across all locales.
 * 3. All 4 Core Services categories, 5 Approach stages, and 7 Industry Applications are populated.
 * 4. Both verified executives are defined with zero raw placeholder strings.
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

  const heroCopy = collectStringValues(content.hero).join(" ");
  if (/\b(hotel|hotels|hospitality|hotell|hotellrådgivning|transport|logistics|transportverksamhet|فنادق|نقل)\b/i.test(heroCopy)) {
    errors.push("Hero section must remain strictly industry-agnostic.");
  }

  if (content.solutionsSection.categories.length !== 4) {
    errors.push("Expected exactly 4 core solution categories (A-D).");
  }

  if (content.approachSection.stages.length !== 5) {
    errors.push("Expected exactly 5 approach stages (01-05).");
  }

  if (content.industriesSection.items.length < 7) {
    errors.push("Expected at least 7 illustrative industry applications.");
  }

  if (content.leadershipSection.executives.length < 2) {
    errors.push("Expected Zakaria Osman and Ayub Mumin in leadershipSection.");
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
