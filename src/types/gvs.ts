export type ChapterId =
  | "overview"
  | "engagements"
  | "philosophy"
  | "advisory"
  | "principal"
  | "contact";

export interface ChapterDefinition {
  id: ChapterId;
  number: string;
  label: string;
  navLabel: string;
  includeInTopNav: boolean;
}

export interface GvsBrand {
  shortName: string;
  fullName: string;
  tagline: string;
  hudDescriptor: string;
  siteUrl: string;
  copyrightHolder: string;
}

export interface AuthorityPillar {
  label: string;
  detail: string;
}

export interface HeroFocusOption {
  id: string;
  label: string;
  detail: string;
}

export interface HeroContent {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  focusOptions: readonly HeroFocusOption[];
  pillars: readonly AuthorityPillar[];
}

export type EngagementPublicationMode =
  | "illustrative_scenario"
  | "verified_engagement";

export type EngagementPlateType =
  | "fulfillment"
  | "offer-architecture"
  | "marketing-workflows"
  | "operational-bottlenecks";

export interface EngagementMetric {
  label: string;
  value: string;
  verified: boolean;
}

export interface ImageAssetRef {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Engagement {
  id: string;
  caseNumber: string;
  shortLabel: string;
  sector: string;
  category: string;
  engagementType: string;
  confidentialityStatus: string;
  publicationMode: EngagementPublicationMode;
  isPublished: boolean;
  plateType: EngagementPlateType;
  headline: string;
  summary: string;
  bottleneck: string;
  traditionalModernApproach: string;
  deliverables: readonly string[];
  outcome: string;
  metrics: readonly EngagementMetric[];
  coverImage?: ImageAssetRef;
}

export interface ManifestoStatement {
  id: string;
  lead: string;
  emphasis: string;
  trailing?: string;
}

export interface AdvisoryService {
  number: string;
  title: string;
  description: string;
  triggers: string;
  focusAreas: readonly string[];
}

export interface WorkProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ResumeEntry {
  startYear: string;
  endYear: string;
  role: string;
  organizationOrSector: string;
  summary: string;
  verifiedImpact?: string;
}

export interface MethodologyColumn {
  eyebrow: string;
  title: string;
  items: readonly string[];
}

export interface BioHighlightSegment {
  text: string;
  highlighted?: boolean;
}

export interface FounderProfile {
  isVerified: boolean;
  fullName?: string;
  roleTitle: string;
  location?: string;
  portrait?: ImageAssetRef;
  heroPortrait?: ImageAssetRef;
  deskPhoto?: ImageAssetRef;
  portraitCaption: string;
  headline: string;
  focusStack: readonly string[];
  highlightedBiography: readonly BioHighlightSegment[];
  biography: readonly string[];
  advisoryPhilosophy: string;
  resumeEntries: readonly ResumeEntry[];
  resumeUnavailableNotice: string;
  credentials: readonly string[];
  disciplines: readonly string[];
  methodology: {
    traditional: MethodologyColumn;
    modern: MethodologyColumn;
  };
}

export type BottleneckOption =
  | "Demand exceeds current capacity"
  | "Products or services need restructuring"
  | "Operational bottlenecks"
  | "Marketing workflow improvements"
  | "Strategic business direction"
  | "Private individual advisory"
  | "Other";

export interface ContactEmailConfig {
  address: string;
  isVerifiedBusinessEmail: boolean;
  label: string;
}

export interface SocialLink {
  label: string;
  handle?: string;
  href: string;
  isVerified: boolean;
}

export interface ContactConfiguration {
  headline: string;
  supportingCopy: string;
  confidentialityLabel: string;
  ndaAvailableUponRequest: boolean;
  ndaNotice?: string;
  sensitiveDataNotice: string;
  email?: ContactEmailConfig;
  calendarUrl?: string;
  calendarLabel?: string;
  socialLinks: readonly SocialLink[];
  form: {
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    organizationLabel: string;
    organizationPlaceholder: string;
    bottleneckLabel: string;
    bottleneckPlaceholder: string;
    bottleneckOptions: readonly BottleneckOption[];
    messageLabel: string;
    messagePlaceholder: string;
    privacyLabel: string;
    submitLabel: string;
    submittingLabel: string;
  };
}

export interface SectionVisibility {
  engagements: boolean;
  philosophy: boolean;
  advisory: boolean;
  principal: boolean;
  contact: boolean;
  marquee: boolean;
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface GvsContent {
  brand: GvsBrand;
  chapters: readonly ChapterDefinition[];
  hero: HeroContent;
  engagementsSection: {
    title: string;
    intro: string;
    illustrativeDisclosure: string;
    items: readonly Engagement[];
  };
  philosophySection: {
    title: string;
    statements: readonly ManifestoStatement[];
    marqueeItems: readonly string[];
  };
  advisorySection: {
    title: string;
    intro: string;
    services: readonly AdvisoryService[];
    processHeading: string;
    processIntro: string;
    processSteps: readonly WorkProcessStep[];
  };
  principal: FounderProfile;
  contact: ContactConfiguration;
  footer: {
    wordmark: string;
    subtitle: string;
    legalLinks: readonly LegalLink[];
  };
  visibility: SectionVisibility;
}
