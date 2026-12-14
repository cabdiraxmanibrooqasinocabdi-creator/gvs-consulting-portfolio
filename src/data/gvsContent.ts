import type { GvsContent } from "@/types/gvs";
import { validateGvsContent } from "@/lib/validateContent";

/**
 * CENTRALIZED CONTENT CONFIGURATION — GVS CONSULTING
 *
 * Owner edits verified domain details, email, and social URLs here (and localized variants in
 * `src/data/gvsTranslations.ts`). Never put API keys, SMTP credentials, or secrets in this file.
 */
export const gvsContent: GvsContent = {
  brand: {
    shortName: "GVS",
    fullName: "GVS Consulting",
    tagline: "Hotel Advisory · Transport Business · Software Systems",
    hudDescriptor: "ADVISORY · OPERATIONS · DIGITAL SYSTEMS",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://gvsconsulting.com",
    copyrightHolder: "GVS Consulting",
  },
  chapters: [
    {
      id: "overview",
      number: "01",
      label: "Overview",
      navLabel: "Overview",
      includeInTopNav: false,
    },
    {
      id: "engagements",
      number: "02",
      label: "Solutions",
      navLabel: "Solutions",
      includeInTopNav: true,
    },
    {
      id: "philosophy",
      number: "03",
      label: "Approach",
      navLabel: "Approach",
      includeInTopNav: true,
    },
    {
      id: "advisory",
      number: "04",
      label: "Services",
      navLabel: "Services",
      includeInTopNav: true,
    },
    {
      id: "principal",
      number: "05",
      label: "Practice",
      navLabel: "Practice",
      includeInTopNav: true,
    },
    {
      id: "contact",
      number: "06",
      label: "Contact",
      navLabel: "Contact",
      includeInTopNav: true,
    },
  ],
  hero: {
    eyebrow: "PARTNER-LED BUSINESS ADVISORY & DIGITAL SYSTEMS",
    headlinePrimary: "Clarity for Complex Operations.",
    headlineAccent: "Software Built to Scale.",
    subheadline:
      "We help ambitious businesses across hospitality, transport, and service sectors turn operational complexity into smooth daily workflows — pairing hands-on advisory with custom systems, websites, and applications.",
    primaryCtaLabel: "Start a Conversation",
    secondaryCtaLabel: "Explore Practice Areas",
    focusOptions: [
      {
        id: "hotel",
        label: "Hotel & Hospitality",
        detail:
          "Guest journeys, reservation workflows, team capacity, and service standards designed to run smoothly at peak demand.",
      },
      {
        id: "transport",
        label: "Transport & Logistics",
        detail:
          "Dispatch coordination, fleet scheduling clarity, commercial pricing structures, and predictable operational delivery.",
      },
      {
        id: "software",
        label: "Systems, Websites & Apps",
        detail:
          "Custom internal platforms, high-trust websites, and tailored web & mobile applications built directly around how your business operates.",
      },
    ],
    pillars: [
      {
        label: "Hotel & Hospitality",
        detail: "Structured operations & guest delivery",
      },
      {
        label: "Transport Business",
        detail: "Dispatch & commercial workflow clarity",
      },
      {
        label: "Software Development",
        detail: "Custom systems, websites & apps",
      },
    ],
  },
  engagementsSection: {
    title: "Where Strategy Meets Execution",
    intro:
      "Every business reaches a point where informal spreadsheets and disconnected tools slow down great teams. Select a focus area below to see how we structure operations and build supporting software.",
    illustrativeDisclosure:
      "Representative practice focus areas showing how GVS Consulting approaches business operations and custom software delivery.",
    items: [
      {
        id: "hotel-advisory",
        caseNumber: "01 / 04",
        shortLabel: "Hotel Advisory",
        sector: "Hospitality & Hotels",
        category: "Hospitality Operations & Guest Experience",
        engagementType: "Project-Based Advisory",
        confidentialityStatus: "PRACTICE FOCUS",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "hotel-advisory",
        coverImage: {
          src: "/images/domain-hotel.jpg",
          alt: "Sunlit Nordic hotel lobby architecture with fluted oak reception desk and deep green seating",
          width: 800,
          height: 600,
        },
        headline:
          "Hospitality operations structured for smooth guest flow and confident daily delivery.",
        summary:
          "Helping hotel properties and hospitality groups organize front-desk, housekeeping, and booking workflows so guest satisfaction stays effortless even at high occupancy.",
        bottleneck:
          "Peak-season demand often exposes gaps between reservation channels, staff handover routines, and supplier coordination — leaving leadership fighting daily fires.",
        traditionalModernApproach:
          "We pair timeless hospitality standards and clear departmental roles with integrated booking coordination and straightforward digital dashboards tailored to property staff.",
        deliverables: [
          "Hospitality service & front-office workflow map",
          "Seasonal demand & staffing capacity framework",
          "Direct-booking & digital guest communication flow",
          "Clear handover playbooks for property managers",
        ],
        outcome:
          "A calmer, better-organized property where staff know exact priorities and guests feel cared for from first inquiry through checkout.",
        metrics: [],
      },
      {
        id: "transport-business",
        caseNumber: "02 / 04",
        shortLabel: "Transport Business",
        sector: "Transport & Logistics",
        category: "Fleet Workflows & Commercial Structure",
        engagementType: "Operational Advisory",
        confidentialityStatus: "PRACTICE FOCUS",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "transport-operations",
        coverImage: {
          src: "/images/domain-transport.jpg",
          alt: "Minimalist white concrete mobility and transport pavilion with forest-green architectural steel beams",
          width: 800,
          height: 600,
        },
        headline:
          "Reliable dispatch rhythm and clearer margins for growing transport operations.",
        summary:
          "Structuring route coordination, client booking intake, and driver-to-office communication so transport companies can accept more contracts with confidence.",
        bottleneck:
          "When dispatchers rely on scattered messages, manual sheets, and ad-hoc quoting, growing customer volume leads to delays, empty mileage, and admin overload.",
        traditionalModernApproach:
          "We refine the underlying commercial agreements and scheduling logic first, then back it with clean operational tools so dispatch and billing stay aligned.",
        deliverables: [
          "Order intake, dispatch & scheduling architecture",
          "Clear rate-card and service-tier structuring",
          "Driver, fleet & office reporting workflow design",
          "Customer status & communication standards",
        ],
        outcome:
          "Predictable daily scheduling, fewer dispatch bottlenecks, and clear operational visibility for ownership.",
        metrics: [],
      },
      {
        id: "software-development",
        caseNumber: "03 / 04",
        shortLabel: "Systems, Websites & Apps",
        sector: "Software Development",
        category: "Custom Systems, Websites & Applications",
        engagementType: "Architecture & Build",
        confidentialityStatus: "PRACTICE FOCUS",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "software-systems",
        coverImage: {
          src: "/images/domain-software.jpg",
          alt: "Bright Scandinavian studio desk with pale oak wood, glass partition, and deep green architectural object",
          width: 800,
          height: 600,
        },
        headline:
          "Custom business systems, modern websites, and dedicated applications built around your workflow.",
        summary:
          "End-to-end engineering for companies outgrowing generic templates — from high-converting company websites to internal portals, booking engines, and mobile apps.",
        bottleneck:
          "Off-the-shelf software often forces teams to change how they work well, creating double data entry across websites, customer inquiries, and internal operations.",
        traditionalModernApproach:
          "We design software around the real business rules we establish with you — delivering clean interfaces, maintainable codebases, and fast, dependable hosting.",
        deliverables: [
          "Custom operational systems & internal admin portals",
          "Responsive brand websites built for clarity and conversion",
          "Tailored web & mobile applications (iOS / Android / PWA)",
          "API integrations connecting bookings, CRM & notifications",
        ],
        outcome:
          "Cohesive digital infrastructure that saves hours every week and presents your company with confidence online.",
        metrics: [],
      },
      {
        id: "growth-advisory",
        caseNumber: "04 / 04",
        shortLabel: "Growth Advisory",
        sector: "Commercial & Operations",
        category: "Offer Architecture & Execution",
        engagementType: "Milestone Consulting",
        confidentialityStatus: "PRACTICE FOCUS",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "strategic-growth",
        coverImage: {
          src: "/images/domain-advisory.jpg",
          alt: "Sunlit warm-white advisory boardroom with travertine oak table and deep forest-green seating",
          width: 800,
          height: 600,
        },
        headline:
          "Clear commercial positioning and practical roadmaps when demand outpaces structure.",
        summary:
          "Focused partner-level guidance to package your core services, streamline client onboarding, and bridge commercial growth with day-to-day execution.",
        bottleneck:
          "Custom one-off deals and informal processes make it hard to delegate, price consistently, or scale marketing without overwhelming the delivery team.",
        traditionalModernApproach:
          "We combine direct commercial thinking with streamlined digital intake and client communication workflows — without endless retainers.",
        deliverables: [
          "Service tier & offer packaging blueprint",
          "Structured client onboarding & inquiry pipeline",
          "Prioritized 90-day operational & digital roadmap",
          "Direct decision support through key milestones",
        ],
        outcome:
          "A clear path forward that owners and teams can execute immediately with full ownership.",
        metrics: [],
      },
    ],
  },
  philosophySection: {
    title: "How We Think",
    statements: [
      {
        id: "fundamentals",
        lead: "Markets move fast.",
        emphasis: "Clear operations last.",
      },
      {
        id: "scale",
        lead: "Strong demand shouldn't stall your team —",
        emphasis: "the right structure lets it grow.",
      },
      {
        id: "software",
        lead: "Advisory sets the direction.",
        emphasis: "Custom systems, websites & apps carry it forward.",
      },
      {
        id: "purpose",
        lead: "No endless retainers.",
        emphasis: "We work alongside you until the path is built.",
      },
    ],
    marqueeItems: [
      "HOTEL & HOSPITALITY ADVISORY",
      "TRANSPORT & LOGISTICS WORKFLOWS",
      "CUSTOM SOFTWARE SYSTEMS",
      "MODERN WEBSITES & APPS",
      "PRACTICAL EXECUTION",
    ],
  },
  advisorySection: {
    title: "What We Deliver",
    intro:
      "Clear, milestone-based support spanning business operations and custom software development — tailored to owners and leadership teams.",
    services: [
      {
        number: "01",
        title: "Hotel & Hospitality Advisory",
        description:
          "Hands-on guidance to refine guest workflows, property coordination, booking organization, and service delivery so hotels run calmly at full occupancy.",
        triggers:
          "Helpful when seasonal volume creates operational friction or fragmented guest communication.",
        focusAreas: [
          "Property & guest workflow structure",
          "Booking & front-office alignment",
          "Service capacity planning",
        ],
      },
      {
        number: "02",
        title: "Transport & Logistics Business",
        description:
          "Practical structuring for transport and mobility companies covering dispatch rhythm, scheduling systems, client intake, and commercial clarity.",
        triggers:
          "Helpful when fleet demand is strong but coordination, quoting, or daily dispatch feels manual.",
        focusAreas: [
          "Dispatch & route coordination",
          "Client booking & quoting flow",
          "Operational visibility",
        ],
      },
      {
        number: "03",
        title: "Software Development — Systems, Websites & Apps",
        description:
          "Bespoke digital systems designed and built in-house: operational dashboards, modern brand websites, booking platforms, and dedicated web or mobile apps.",
        triggers:
          "Helpful when off-the-shelf software falls short or your business needs a reliable, custom digital presence.",
        focusAreas: [
          "Internal business systems & portals",
          "Modern websites & multilingual UI",
          "Web & mobile applications",
        ],
      },
      {
        number: "04",
        title: "Offer Architecture & Growth Advisory",
        description:
          "Milestone-driven advisory with Partner & Lead Consultant Zakaria Osman to clarify service offerings, remove growth bottlenecks, and turn strategy into action.",
        triggers:
          "Helpful when business owners want a direct, practical partner to align strategy and execution.",
        focusAreas: [
          "Offer & pricing architecture",
          "Cross-team execution roadmaps",
          "Partner-level advisory",
        ],
      },
    ],
    processHeading: "Three Clear Steps",
    processIntro:
      "Approachable, structured collaboration with transparent milestones from our first conversation to handover.",
    processSteps: [
      {
        stepNumber: "01",
        title: "Listen & Map",
        description:
          "We start with a straightforward conversation about where operations, customer flow, or software fall short today.",
      },
      {
        stepNumber: "02",
        title: "Architect & Build",
        description:
          "We structure the operational solution and — where needed — design and build the systems, website, or application to power it.",
      },
      {
        stepNumber: "03",
        title: "Launch & Handover",
        description:
          "We refine alongside your team until everything works smoothly in daily practice and belongs completely to you.",
      },
    ],
  },
  principal: {
    isVerified: true,
    fullName: "Zakaria Osman",
    roleTitle: "Partner & Lead Consultant",
    portraitCaption: "ZAKARIA OSMAN · PARTNER & LEAD CONSULTANT",
    headline:
      "Bridging real-world business operations with custom software and clear strategic structure.",
    focusStack: [
      "Hotel & Hospitality Advisory",
      "Transport Business Operations",
      "Software Systems, Websites & Apps",
    ],
    highlightedBiography: [
      { text: "Led by Partner & Lead Consultant " },
      { text: "Zakaria Osman", highlighted: true },
      {
        text: ", GVS Consulting brings together practical industry advisory across ",
      },
      {
        text: "Hotel Operations and Transport Businesses",
        highlighted: true,
      },
      {
        text: " with dedicated software engineering for ",
      },
      {
        text: "custom systems, websites, and applications",
        highlighted: true,
      },
      { text: "." },
    ],
    biography: [
      "Many growing companies operate between two worlds: physical service excellence on the ground and the digital systems required to coordinate customers, teams, and daily execution.",
      "GVS Consulting bridges that gap directly — advising leadership on service workflows and commercial structure while building dependable software tools tailored to how each business actually works.",
    ],
    advisoryPhilosophy:
      "Keep recommendations practical, build software people genuinely enjoy using, and stay focused on measurable clarity rather than unnecessary complexity.",
    resumeEntries: [
      {
        startYear: "Practice",
        endYear: "Hotels",
        role: "Hotel & Hospitality Advisory",
        organizationOrSector: "Hospitality & Guest Operations",
        summary:
          "Front-office coordination, seasonal capacity structure, direct booking experiences, and operational workflows built around attentive service.",
      },
      {
        startYear: "Practice",
        endYear: "Transport",
        role: "Transport & Logistics Business",
        organizationOrSector: "Fleet & Commercial Mobility",
        summary:
          "Dispatch organization, client order pipelines, route-scheduling structure, and operational frameworks for growing transport providers.",
      },
      {
        startYear: "Engineering",
        endYear: "Digital",
        role: "Software Development — Systems, Websites & Apps",
        organizationOrSector: "Custom Digital Architecture",
        summary:
          "Designing and developing tailored operational software systems, fast multilingual company websites, client portals, and web & mobile apps.",
      },
      {
        startYear: "Advisory",
        endYear: "Partner",
        role: "Partner & Lead Consultant — Business Strategy",
        organizationOrSector: "GVS Consulting · Zakaria Osman",
        summary:
          "Project-based strategic consulting aligning offer structure, modern workflows, and hands-on digital implementation until goals are delivered.",
      },
    ],
    resumeUnavailableNotice: "",
    credentials: [],
    disciplines: [
      "Hotel & Hospitality Advisory",
      "Transport & Logistics Workflows",
      "Custom Software Systems",
      "Websites & Web Portals",
      "Web & Mobile Applications",
      "Operational Structuring",
      "Offer & Service Design",
      "Digital Workflow Integration",
    ],
    methodology: {
      traditional: {
        eyebrow: "Business Clarity",
        title: "Operational Advisory",
        items: [
          "Hospitality & guest experience structure",
          "Transport & dispatch workflow planning",
          "Practical service & pricing architecture",
          "Clear team accountability & handovers",
        ],
      },
      modern: {
        eyebrow: "Engineering & Build",
        title: "Software & Digital Systems",
        items: [
          "Custom operational & booking systems",
          "Modern, responsive multilingual websites",
          "Dedicated web & mobile applications",
          "Clean automation & API integrations",
        ],
      },
    },
  },
  contact: {
    headline: "Let’s build your next step together.",
    supportingCopy:
      "Tell us what your business is working through — whether in hospitality, transport, operational growth, or a custom system, website, or app you need built.",
    confidentialityLabel: "DIRECT PARTNER INQUIRY",
    ndaAvailableUponRequest: false,
    sensitiveDataNotice:
      "Please share a general overview of your goals or challenge rather than confidential passwords, financial records, or personal identity documents.",
    // REPLACE WITH VERIFIED CLIENT DATA before enabling click-to-copy email:
    email: undefined,
    calendarUrl: undefined,
    socialLinks: [],
    form: {
      fullNameLabel: "Your Name",
      fullNamePlaceholder: "Full name",
      emailLabel: "Email Address",
      emailPlaceholder: "you@company.com",
      organizationLabel: "Company or Project",
      organizationPlaceholder: "Company name or Private Client",
      bottleneckLabel: "How Can We Help?",
      bottleneckPlaceholder: "Select focus area",
      bottleneckOptions: [
        "Hotel & hospitality operations",
        "Transport & logistics workflows",
        "Software, systems, websites or apps",
        "Demand exceeds current capacity",
        "Products or services need restructuring",
        "Operational bottlenecks",
        "Strategic business direction",
        "Other",
      ],
      messageLabel: "Project Overview",
      messagePlaceholder:
        "Briefly describe your business, current challenge, or what you would like to build...",
      privacyLabel: "I acknowledge the Privacy Notice for handling my inquiry.",
      submitLabel: "Send Inquiry",
      submittingLabel: "Sending...",
    },
  },
  footer: {
    wordmark: "GVS CONSULTING",
    subtitle: "Hotel Advisory · Transport Business · Software Systems, Websites & Apps",
    legalLinks: [{ label: "Privacy Policy", href: "/privacy" }],
  },
  visibility: {
    engagements: true,
    philosophy: true,
    advisory: true,
    principal: true,
    contact: true,
    marquee: true,
  },
};

const check = validateGvsContent(gvsContent);
if (process.env.NODE_ENV !== "production" && !check.valid) {
  throw new Error(`Invalid gvsContent configuration:\n${check.errors.join("\n")}`);
}
