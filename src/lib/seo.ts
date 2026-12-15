import type { GvsContent } from "@/types/gvs";

export function getNormalizedBaseUrl(siteUrl?: string): string {
  const vercelProdHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const vercelFallback = vercelProdHost
    ? `https://${vercelProdHost.replace(/^https?:\/\//i, "").replace(/\/+$/, "")}`
    : null;
  const fallback = vercelFallback || "https://gvsconsulting.com";

  if (!process.env.NEXT_PUBLIC_SITE_URL && vercelFallback) {
    return vercelFallback;
  }

  if (!siteUrl) return fallback;
  try {
    return new URL(siteUrl).toString().replace(/\/+$/, "");
  } catch {
    return fallback;
  }
}

/**
 * Builds linked Schema.org JSON-LD `@graph` structured data using only verified
 * business identity and declared leadership roles.
 */
export function buildStructuredData(content: GvsContent): Record<string, unknown> {
  const baseUrl = getNormalizedBaseUrl(content.brand.siteUrl);
  const orgId = `${baseUrl}/#organization`;
  const serviceId = `${baseUrl}/#service`;
  const websiteId = `${baseUrl}/#website`;

  const verifiedSameAs = content.contact.socialLinks
    .filter((link) => link.isVerified)
    .map((link) => link.href);

  const description = content.hero.paragraphs.join(" ");

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: content.brand.fullName,
    url: baseUrl,
    description,
  };

  if (verifiedSameAs.length > 0) {
    organization.sameAs = verifiedSameAs;
  }

  if (
    content.contact.email &&
    content.contact.email.isVerifiedBusinessEmail
  ) {
    organization.email = content.contact.email.address;
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    url: baseUrl,
    name: content.brand.fullName,
    publisher: { "@id": orgId },
  };

  const service: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": serviceId,
    name: content.brand.fullName,
    url: baseUrl,
    description,
    provider: { "@id": orgId },
    serviceType: content.solutionsSection.categories.map((cat) => cat.title),
  };

  const graph: Record<string, unknown>[] = [organization, website, service];

  content.leadershipSection.executives.forEach((exec, idx) => {
    graph.push({
      "@type": "Person",
      "@id": `${baseUrl}/#leadership-${idx + 1}`,
      name: exec.name,
      jobTitle: exec.role,
      worksFor: { "@id": orgId },
    });
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
