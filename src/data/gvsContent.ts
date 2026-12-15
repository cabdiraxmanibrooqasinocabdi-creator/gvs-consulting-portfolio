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
    tagline: "Hotel Advisory · Transport Business · Systems, Websites & Apps",
    hudDescriptor: "ADVISORY · OPERATIONS · SOFTWARE",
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
      label: "Principles",
      navLabel: "Principles",
      includeInTopNav: true,
    },
    {
      id: "advisory",
      number: "04",
      label: "Capabilities",
      navLabel: "Capabilities",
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
    eyebrow: "ADVISORY, OPERATIONS & CUSTOM SOFTWARE",
    headlinePrimary: "Operations organized with care.",
    headlineAccent: "Systems, websites, and apps built in-house.",
    subheadline:
      "GVS Consulting works alongside hotel operators, transport companies, and growing businesses to untangle daily workflows and build the digital tools behind them.",
    primaryCtaLabel: "Start a conversation",
    secondaryCtaLabel: "Practice areas",
    focusOptions: [
      {
        id: "hotel",
        label: "Hotel & Hospitality",
        detail:
          "Guest journeys, reservation workflows, team capacity, and service standards designed to stay calm during peak occupancy.",
      },
      {
        id: "transport",
        label: "Transport & Logistics",
        detail:
          "Dispatch coordination, fleet scheduling clarity, commercial pricing structure, and predictable daily operations.",
      },
      {
        id: "software",
        label: "Systems, Websites & Apps",
        detail:
          "Internal operational software, company websites, and web or mobile applications engineered around how your team actually works.",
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
    title: "Selected Practice Areas",
    intro:
      "From front-desk hotel operations and fleet dispatch to custom web platforms and mobile applications, we focus on practical work that teams actually use every day.",
    illustrativeDisclosure:
      "Representative practice areas illustrating how GVS Consulting combines operational advisory and in-house software engineering.",
    items: [
      {
        id: "hotel-advisory",
        caseNumber: "01 / 04",
        shortLabel: "Hotel Advisory",
        sector: "Hospitality & Hotels",
        category: "Hospitality Operations & Guest Experience",
        engagementType: "Project-Based Advisory",
        confidentialityStatus: "PRACTICE AREA",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "hotel-advisory",
        coverImage: {
          src: "/images/editorial-hotel.jpg",
          alt: "Close-up of a solid brass hotel room key fob on cotton linen beside a dark forest-green hardcover guest register",
          width: 800,
          height: 600,
        },
        headline:
          "Hotel operations arranged so front-office and housekeeping move at one steady rhythm.",
        summary:
          "We help hotel operators straighten reservation channels, team handovers, and guest communication so service standards hold through peak season.",
        bottleneck:
          "Busy occupancy exposes gaps between booking platforms, housekeeping turnaround, and daily staff coordination.",
        traditionalModernApproach:
          "We refine departmental roles and shift handovers on the floor first, then connect reservations and room status cleanly in one practical tool.",
        deliverables: [
          "Front-office, housekeeping & guest flow mapping",
          "Seasonal staffing & capacity structure",
          "Direct-booking & digital guest communication workflow",
          "Clear operational handbooks for duty managers",
        ],
        outcome:
          "A calmer property where every department knows daily priorities and guests feel quietly looked after.",
        metrics: [],
      },
      {
        id: "transport-business",
        caseNumber: "02 / 04",
        shortLabel: "Transport Business",
        sector: "Transport & Logistics",
        category: "Dispatch Workflows & Commercial Structure",
        engagementType: "Operational Advisory",
        confidentialityStatus: "PRACTICE AREA",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "transport-operations",
        coverImage: {
          src: "/images/editorial-transport.jpg",
          alt: "Architectural detail of deep forest-green painted structural steel meeting board-formed concrete and granite paving",
          width: 800,
          height: 600,
        },
        headline:
          "Clear scheduling rules and dependable dispatch rhythm for growing transport fleets.",
        summary:
          "Structuring customer booking intake, route coordination, and office-to-driver communication so transport businesses take on larger contracts calmly.",
        bottleneck:
          "When dispatch depends on scattered phone messages and manual spreadsheets, higher order volume creates delays and unbilled gaps.",
        traditionalModernApproach:
          "We align rate cards, route rules, and booking cutoffs first, then back daily dispatch with reliable digital tracking.",
        deliverables: [
          "Order intake, dispatch & route-planning structure",
          "Service-tier and rate-card framework",
          "Driver, office & billing handoff workflows",
          "Client status update routines",
        ],
        outcome:
          "Predictable schedules, less administrative strain on dispatchers, and clear margin visibility for ownership.",
        metrics: [],
      },
      {
        id: "software-development",
        caseNumber: "03 / 04",
        shortLabel: "Systems, Websites & Apps",
        sector: "Software Development",
        category: "Custom Systems, Websites & Applications",
        engagementType: "Engineering & Build",
        confidentialityStatus: "PRACTICE AREA",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "software-systems",
        headline:
          "Internal systems, multilingual websites, and custom apps built directly around your operation.",
        summary:
          "End-to-end development for companies that have outgrown off-the-shelf templates — internal portals, booking engines, company sites, and mobile apps.",
        bottleneck:
          "Generic software often forces skilled staff to maintain duplicate spreadsheets alongside rigid forms and slow websites.",
        traditionalModernApproach:
          "We design software around the actual rules established with your team — clean interfaces, maintainable TypeScript codebases, and fast hosting.",
        deliverables: [
          "Bespoke internal operational systems & admin portals",
          "Editorial multilingual company websites",
          "Custom web & mobile applications (iOS / Android / PWA)",
          "Integrations linking reservations, dispatch, CRM & notifications",
        ],
        outcome:
          "Unified digital tools owned outright by your company that cut repetitive manual entry across departments.",
        metrics: [],
      },
      {
        id: "growth-advisory",
        caseNumber: "04 / 04",
        shortLabel: "Commercial Growth",
        sector: "Strategy & Operations",
        category: "Offer Packaging & Execution",
        engagementType: "Milestone Advisory",
        confidentialityStatus: "PRACTICE AREA",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "strategic-growth",
        coverImage: {
          src: "/images/editorial-advisory.jpg",
          alt: "Overhead still-life on European oak and white plaster with handmade cotton rag paper swatches and dark forest-green linen cloth",
          width: 800,
          height: 600,
        },
        headline:
          "Focused commercial structure when customer interest grows faster than internal capacity.",
        summary:
          "Partner-level support to package existing services clearly, simplify client onboarding, and remove bottlenecks across sales and fulfillment.",
        bottleneck:
          "Bespoke one-off arrangements make quoting slow, onboarding inconsistent, and delegation difficult for owners.",
        traditionalModernApproach:
          "Straightforward commercial decisions combined with clean client intake and practical project milestones.",
        deliverables: [
          "Clear service-tier & offer packaging architecture",
          "Structured inquiry qualification & onboarding flow",
          "Prioritized 90-day operational and software roadmap",
          "Direct decision support through key transitions",
        ],
        outcome:
          "A realistic operating plan that leadership and staff can run immediately without outside dependency.",
        metrics: [],
      },
    ],
  },
  philosophySection: {
    title: "Working Principles",
    statements: [
      {
        id: "fundamentals",
        lead: "Good operations feel quiet.",
        emphasis: "Every person knows what happens next.",
      },
      {
        id: "scale",
        lead: "Growth should not burn out a good team —",
        emphasis: "clear structure carries the weight.",
      },
      {
        id: "software",
        lead: "Strategy is half the work.",
        emphasis: "The software, website, or app makes it daily habit.",
      },
      {
        id: "purpose",
        lead: "No open-ended retainers.",
        emphasis: "We stay until the system works in your hands.",
      },
    ],
    marqueeItems: [
      "HOTEL & HOSPITALITY ADVISORY",
      "TRANSPORT & LOGISTICS",
      "CUSTOM SOFTWARE SYSTEMS",
      "WEBSITES & MOBILE APPS",
      "PRACTICAL EXECUTION",
    ],
  },
  advisorySection: {
    title: "Capabilities & Process",
    intro:
      "Project-based consulting and custom software delivery led with clear scope and direct partner involvement.",
    services: [
      {
        number: "01",
        title: "Hotel & Hospitality Advisory",
        description:
          "Hands-on operational support for guest journeys, reservation alignment, front-desk coordination, and housekeeping standards at high occupancy.",
        triggers:
          "Most useful when seasonal demand creates friction between booking channels and daily property delivery.",
        focusAreas: [
          "Front-office & guest workflows",
          "Reservation & capacity alignment",
          "Property handover routines",
        ],
      },
      {
        number: "02",
        title: "Transport & Logistics Business",
        description:
          "Practical structuring for transport and fleet operators covering dispatch cadence, route scheduling, customer order intake, and rate structure.",
        triggers:
          "Most useful when contract volume rises while dispatch and quoting still rely on fragmented messages.",
        focusAreas: [
          "Dispatch & route coordination",
          "Order intake & pricing rules",
          "Driver-to-office visibility",
        ],
      },
      {
        number: "03",
        title: "Software Development — Systems, Websites & Apps",
        description:
          "Custom engineering delivered in-house: internal operational portals, fast multilingual company websites, booking platforms, and dedicated web or mobile apps.",
        triggers:
          "Most useful when off-the-shelf software forces manual workarounds across departments or customer touchpoints.",
        focusAreas: [
          "Internal portals & booking systems",
          "Multilingual brand websites",
          "Web & mobile applications",
        ],
      },
      {
        number: "04",
        title: "Commercial Structure & Growth Advisory",
        description:
          "Direct collaboration with Partner & Lead Consultant Zakaria Osman to clarify service packages, eliminate operational bottlenecks, and deliver practical transitions.",
        triggers:
          "Most useful when business owners want one accountable partner connecting commercial structure with technical delivery.",
        focusAreas: [
          "Service & pricing architecture",
          "90-day execution roadmaps",
          "Direct partner advisory",
        ],
      },
    ],
    processHeading: "Three Working Phases",
    processIntro:
      "Measured milestones from initial audit through system launch and clean team handover.",
    processSteps: [
      {
        stepNumber: "01",
        title: "Listen & Audit",
        description:
          "A plain conversation to map where daily operations, customer handoffs, or existing tools slow down delivery.",
      },
      {
        stepNumber: "02",
        title: "Structure & Build",
        description:
          "We define clear operational workflows and — wherever needed — engineer the software system, website, or application behind them.",
      },
      {
        stepNumber: "03",
        title: "Launch & Handover",
        description:
          "We refine alongside your staff until the process and code run smoothly in everyday work under your full ownership.",
      },
    ],
  },
  principal: {
    isVerified: true,
    fullName: "Zakaria Osman",
    roleTitle: "Partner & Lead Consultant",
    portraitCaption: "ZAKARIA OSMAN · PARTNER & LEAD CONSULTANT",
    headline: "Practical industry advisory paired with in-house software engineering.",
    focusStack: [
      "Hotel & Hospitality Advisory",
      "Transport & Logistics Business",
      "Systems, Websites & Mobile Apps",
    ],
    highlightedBiography: [
      { text: "Led by Partner & Lead Consultant " },
      { text: "Zakaria Osman", highlighted: true },
      { text: ", GVS Consulting works across " },
      { text: "hotel operations and transport businesses", highlighted: true },
      { text: " alongside full-cycle development of " },
      { text: "custom software systems, websites, and apps", highlighted: true },
      { text: "." },
    ],
    biography: [
      "Service companies rarely struggle from lack of ambition; they struggle when daily ground operations and digital systems pull in different directions.",
      "Our practice bridges both sides directly — putting operational order in place first, then building dependable software tailored to how teams actually work.",
    ],
    advisoryPhilosophy:
      "Keep recommendations realistic, write clean software people rely on effortlessly, and measure success by daily calm rather than complexity.",
    resumeEntries: [
      {
        startYear: "Practice",
        endYear: "Hotels",
        role: "Hotel & Hospitality Advisory",
        organizationOrSector: "Property Operations & Guest Service",
        summary:
          "Reservation flow coordination, front-desk and housekeeping routines, seasonal staffing frameworks, and direct guest communication systems.",
      },
      {
        startYear: "Practice",
        endYear: "Transport",
        role: "Transport & Logistics Business",
        organizationOrSector: "Fleet & Commercial Dispatch",
        summary:
          "Order intake workflows, route and dispatch structuring, commercial pricing clarity, and daily office-to-fleet reporting.",
      },
      {
        startYear: "Engineering",
        endYear: "Software",
        role: "Software Development — Systems, Websites & Apps",
        organizationOrSector: "Custom Digital Architecture",
        summary:
          "In-house engineering of tailored business portals, multilingual company websites, reservation tools, and web & mobile applications.",
      },
      {
        startYear: "Leadership",
        endYear: "Partner",
        role: "Partner & Lead Consultant — Business Strategy",
        organizationOrSector: "GVS Consulting · Zakaria Osman",
        summary:
          "Milestone-driven consulting aligning service architecture, modern workflows, and software delivery until goals are handed over.",
      },
    ],
    resumeUnavailableNotice: "",
    credentials: [],
    disciplines: [
      "Hotel Operations Advisory",
      "Transport & Fleet Workflows",
      "Internal Business Systems",
      "Multilingual Websites",
      "Web & Mobile Applications",
      "Capacity & Service Design",
      "Commercial Structuring",
      "Workflow Automation",
    ],
    methodology: {
      traditional: {
        eyebrow: "Operations",
        title: "Advisory Foundations",
        items: [
          "Hospitality & front-desk structuring",
          "Transport dispatch & commercial logic",
          "Service packaging & clear pricing",
          "Departmental accountability",
        ],
      },
      modern: {
        eyebrow: "Engineering",
        title: "Systems, Websites & Apps",
        items: [
          "Custom operational & booking portals",
          "Editorial multilingual brand websites",
          "Dedicated web & mobile applications",
          "API & workflow integrations",
        ],
      },
    },
  },
  contact: {
    headline: "Tell us what needs sorting.",
    supportingCopy:
      "Share whether you are organizing hotel operations, scaling a transport fleet, or planning a custom software system, website, or application.",
    confidentialityLabel: "DIRECT PARTNER INQUIRY",
    ndaAvailableUponRequest: false,
    sensitiveDataNotice:
      "Please outline your goals or operational question generally — avoid sending passwords, payment details, or private identity documents.",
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
      bottleneckLabel: "Primary Focus",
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
        "Briefly describe your business, current challenge, or what you want built...",
      privacyLabel: "I acknowledge the Privacy Notice for handling my inquiry.",
      submitLabel: "Send Inquiry",
      submittingLabel: "Sending...",
    },
  },
  footer: {
    wordmark: "GVS Consulting",
    subtitle: "Hotel Advisory · Transport Business · Systems, Websites & Apps",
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
