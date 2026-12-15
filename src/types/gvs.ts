export type Locale = "en" | "sv" | "nl" | "ar";

export interface LocaleConfig {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export type ChapterId =
  | "overview"
  | "about"
  | "solutions"
  | "approach"
  | "industries"
  | "leadership"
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

export interface HeroContent {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  paragraphs: readonly string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  pillars: readonly AuthorityPillar[];
}

export interface ImageAssetRef {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface AboutSectionContent {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  mandateHeading: string;
  mandateItems: readonly string[];
  unifyingMessage: string;
  boardroomImage: ImageAssetRef;
}

export interface SolutionCategory {
  id: string;
  code: string;
  letter: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
  challengesAddressed: string;
  analyticalMethod: string;
  typicalDeliverables: readonly string[];
  regulatoryNote?: string;
}

export interface SolutionsSectionContent {
  eyebrow: string;
  title: string;
  intro: string;
  transparencyNote: string;
  categories: readonly SolutionCategory[];
}

export interface ApproachStage {
  number: string;
  name: string;
  description: string;
}

export interface CommercialModelContent {
  eyebrow: string;
  title: string;
  description: string;
  pillarsLabel: string;
  pillars: readonly string[];
}

export interface ApproachSectionContent {
  eyebrow: string;
  title: string;
  intro: string;
  stages: readonly ApproachStage[];
  philosophyEyebrow: string;
  philosophyLead: string;
  philosophyFollow: string;
  commercialModel: CommercialModelContent;
}

export interface IndustryApplication {
  id: string;
  number: string;
  name: string;
  summary: string;
  illustrativeChallenges: string;
  methodologyApplication: readonly string[];
}

export interface IndustriesSectionContent {
  eyebrow: string;
  title: string;
  intro: string;
  disclaimer: string;
  items: readonly IndustryApplication[];
}

export interface ExecutiveProfile {
  name: string;
  role: string;
  mandate: string;
  focusAreas: readonly string[];
}

export interface LeadershipSectionContent {
  eyebrow: string;
  title: string;
  intro: string;
  principlesNote: string;
  executives: readonly ExecutiveProfile[];
  commitmentsHeading: string;
  commitments: readonly string[];
  disclosureNote: string;
}

export type BottleneckOption =
  | "Business & expansion strategy"
  | "Systems & operational development"
  | "Business problem solving & efficiency"
  | "Private client or portfolio advisory"
  | "Market analysis & new opportunities"
  | "Workflow & digital transformation"
  | "General advisory inquiry";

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
  clientTypesHeading: string;
  welcomedClients: readonly string[];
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
  about: boolean;
  solutions: boolean;
  approach: boolean;
  industries: boolean;
  leadership: boolean;
  contact: boolean;
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface GvsContent {
  brand: GvsBrand;
  chapters: readonly ChapterDefinition[];
  hero: HeroContent;
  aboutSection: AboutSectionContent;
  solutionsSection: SolutionsSectionContent;
  approachSection: ApproachSectionContent;
  industriesSection: IndustriesSectionContent;
  leadershipSection: LeadershipSectionContent;
  contact: ContactConfiguration;
  footer: {
    wordmark: string;
    subtitle: string;
    legalLinks: readonly LegalLink[];
  };
  visibility: SectionVisibility;
}

export interface GvsUiStrings {
  navCta: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  languageLabel: string;
  drawer: {
    closeButton: string;
    exploreScope: string;
    challengesHeading: string;
    methodologyHeading: string;
    deliverablesHeading: string;
    previousItem: string;
    nextItem: string;
    discussFocus: string;
  };
  leadership: {
    cardEyebrow: string;
    inquireLabel: string;
  };
  formFeedback: {
    validationHeader: string;
    requiredError: string;
    nameError: string;
    emailError: string;
    orgError: string;
    bottleneckError: string;
    messageError: string;
    privacyError: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    successTitle: string;
    successBody: string;
    duplicateTitle: string;
    duplicateBody: string;
    errorTitle: string;
    errorFallback: string;
    sendAnother: string;
    retry: string;
    privacyLinkText: string;
  };
  footer: {
    navigationTitle: string;
    languagesTitle: string;
    backToTop: string;
    rightsReserved: string;
  };
  privacyPage: {
    backHome: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: readonly {
      heading: string;
      paragraphs: readonly string[];
    }[];
  };
}
