import type { GvsContent } from "@/types/gvs";

/**
 * CENTRALIZED GVS CONSULTING CONTENT CONFIGURATION
 * ---------------------------------------------------------------------------
 * All editable website copy, engagement scenarios, advisory services,
 * principal profile details, contact settings, and section visibility flags
 * live in this single typed module.
 *
 * Fields marked with `// REPLACE WITH EXACT NAME` or `// REPLACE WITH VERIFIED CLIENT DATA`
 * can be updated directly by the practice owner in one edit.
 */
export const gvsContent: GvsContent = {
  brand: {
    shortName: "GVS",
    fullName: "GVS Consulting",
    tagline: "Traditional & Modern Solutions",
    hudDescriptor: "PRIVATE ADVISORY · STOCKHOLM",
    // REPLACE WITH VERIFIED CLIENT DATA (override in production via NEXT_PUBLIC_SITE_URL)
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://gvsconsulting.com",
    copyrightHolder: "GVS Consulting",
  },

  chapters: [
    {
      id: "overview",
      number: "01",
      label: "OVERVIEW",
      navLabel: "Overview",
      includeInTopNav: false,
    },
    {
      id: "engagements",
      number: "02",
      label: "ENGAGEMENTS",
      navLabel: "Engagements",
      includeInTopNav: true,
    },
    {
      id: "philosophy",
      number: "03",
      label: "PHILOSOPHY",
      navLabel: "Philosophy",
      includeInTopNav: true,
    },
    {
      id: "advisory",
      number: "04",
      label: "ADVISORY",
      navLabel: "Advisory",
      includeInTopNav: true,
    },
    {
      id: "principal",
      number: "05",
      label: "PRINCIPAL",
      navLabel: "Principal",
      includeInTopNav: true,
    },
    {
      id: "contact",
      number: "06",
      label: "CONTACT",
      navLabel: "Contact",
      includeInTopNav: true,
    },
  ],

  hero: {
    eyebrow: "PRIVATE CONSULTING & EXECUTIVE ADVISORY",
    headlinePrimary: "When Demand Outpaces Capacity,",
    headlineAccent: "We Build the Path Forward.",
    subheadline:
      "Project-based consulting for entrepreneurs, business owners, and private individuals facing complex growth and operational challenges. Combining time-tested strategic problem-solving with modern marketing workflows and practical execution.",
    primaryCtaLabel: "Request a Private Consultation",
    secondaryCtaLabel: "Explore Engagements",
    focusOptions: [
      {
        id: "capacity",
        label: "CAPACITY ARCHITECTURE",
        detail: "Aligning operational delivery when demand outpaces bandwidth.",
      },
      {
        id: "offer",
        label: "OFFER STRUCTURING",
        detail: "Converting unstructured market interest into scalable offers.",
      },
      {
        id: "advisory",
        label: "EXECUTIVE ADVISORY",
        detail: "Project-based private counsel grounded in discretion.",
      },
    ],
    pillars: [
      {
        label: "Project-Based Advisory",
        detail: "Defined milestones focused on resolving core constraints.",
      },
      {
        label: "Private & Confidential (NDA)",
        detail: "Discreet senior counsel tailored to high-trust mandates.",
      },
      {
        label: "Traditional × Modern Execution",
        detail: "Sound fundamentals paired with contemporary systems.",
      },
    ],
  },

  engagementsSection: {
    title: "Selected Engagements",
    intro:
      "GVS Consulting partners with founders, business owners, and private principals when customer demand strains existing products, services, or operational bandwidth.",
    illustrativeDisclosure:
      "Authenticity Notice: The four frameworks below represent illustrative problem-solving scenarios demonstrating how GVS Consulting structures engagements. Specific client identities and verified case metrics are published only upon explicit client authorization.",
    items: [
      // REPLACE WITH VERIFIED CLIENT DATA — Update `publicationMode: "verified_engagement"` and supply approved metrics only when verified.
      {
        id: "boutique-service-fulfillment",
        caseNumber: "CASE 01 / 04",
        shortLabel: "SCALING FULFILLMENT",
        sector: "Boutique Service Firm",
        category: "Scaling Fulfillment",
        engagementType: "Illustrative Scenario · Capacity & Delivery Architecture",
        confidentialityStatus: "Illustrative Problem-Solving Framework",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "fulfillment",
        coverImage: {
          src: "/images/engagement-01-fulfillment.jpg",
          alt: "Ascending obsidian architectural pillars inlaid with fine champagne-gold structural grid lines",
          width: 1024,
          height: 768,
        },
        headline:
          "Restructuring Bespoke Delivery When Client Demand Exceeds Bandwidth",
        summary:
          "How a high-touch service practice resolves recurring delivery bottlenecks by separating high-judgment advisory work from repeatable execution tiers.",
        bottleneck:
          "Inbound client demand grows faster than senior practitioners can deliver. Custom scoping on every mandate creates scheduling delays, inconsistent handoffs, and founder overextension.",
        traditionalModernApproach:
          "Combines classical service standardization and margin discipline with modern client-onboarding automation, modular scope documentation, and structured fulfillment checkpoints.",
        deliverables: [
          "Fulfillment capacity audit and delivery constraint mapping",
          "Tiered service architecture separating core judgment from execution",
          "Standardized scoping and onboarding workflow documentation",
          "Practical 90-day transition roadmap for leadership",
        ],
        outcome:
          "Establishes a clear operational path allowing the firm to absorb demand through structured delivery tiers without diluting partner-level quality.",
        metrics: [],
      },
      // REPLACE WITH VERIFIED CLIENT DATA
      {
        id: "founder-led-offer-architecture",
        caseNumber: "CASE 02 / 04",
        shortLabel: "OFFER ARCHITECTURE",
        sector: "Founder-Led Brand",
        category: "Offer Architecture",
        engagementType: "Illustrative Scenario · Product & Offer Structuring",
        confidentialityStatus: "Illustrative Problem-Solving Framework",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "offer-architecture",
        coverImage: {
          src: "/images/engagement-02-offer-architecture.jpg",
          alt: "Precision interlocking matte black stone monoliths enclosing a brushed champagne-gold core block",
          width: 1024,
          height: 768,
        },
        headline:
          "Converting Unstructured Demand Into Scalable Product & Service Offers",
        summary:
          "How a founder-led business with strong reputation and waitlists designs clear commercial offers aligned with actual operational capacity.",
        bottleneck:
          "Strong market interest arrives faster than the product catalog can absorb. Prospects request ad-hoc variations, diluting focus and stalling commercial conversion.",
        traditionalModernApproach:
          "Applies disciplined commercial positioning and clear pricing logic alongside contemporary digital presentation, qualification flows, and structured offer ladders.",
        deliverables: [
          "Demand-to-offer gap assessment across current buyer segments",
          "Redesigned product and service hierarchy with clear boundaries",
          "Qualification criteria to route inquiries to the right tier",
          "Executable commercial rollout sequence",
        ],
        outcome:
          "Replaces ad-hoc custom negotiations with coherent offers that match real operational capacity and preserve founder time.",
        metrics: [],
      },
      // REPLACE WITH VERIFIED CLIENT DATA
      {
        id: "family-enterprise-marketing-workflows",
        caseNumber: "CASE 03 / 04",
        shortLabel: "MARKETING WORKFLOWS",
        sector: "Private Family Enterprise",
        category: "Modernizing Marketing Workflows",
        engagementType: "Illustrative Scenario · Positioning & Marketing Systems",
        confidentialityStatus: "Illustrative Problem-Solving Framework",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "marketing-workflows",
        coverImage: {
          src: "/images/engagement-03-marketing-workflows.jpg",
          alt: "Classical fluted stone column intersected by a modern smoked-gold architectural glass prism",
          width: 1024,
          height: 768,
        },
        headline:
          "Modernizing Acquisition & Communication Systems Without Compromising Heritage",
        summary:
          "How an established private enterprise updates fragmented marketing workflows while preserving long-earned market discretion and authority.",
        bottleneck:
          "Word-of-mouth reputation remains strong, yet internal marketing and inquiry workflows are fragmented, manual, and misaligned with how modern buyers evaluate high-trust partners.",
        traditionalModernApproach:
          "Honors the enterprise's understated voice and relationship standards while introducing contemporary digital infrastructure, clear positioning, and repeatable pipeline governance.",
        deliverables: [
          "Audit of existing brand communication and inquiry handling",
          "Modernized editorial positioning and digital workflow blueprint",
          "Structured lead-triage and response governance",
          "Internal handover playbook for ongoing team execution",
        ],
        outcome:
          "Aligns heritage credibility with dependable modern workflows so incoming demand is captured, qualified, and routed cleanly.",
        metrics: [],
      },
      // REPLACE WITH VERIFIED CLIENT DATA
      {
        id: "high-demand-advisory-bottlenecks",
        caseNumber: "CASE 04 / 04",
        shortLabel: "OPERATIONAL BOTTLENECKS",
        sector: "High-Demand Advisory Practice",
        category: "Operational Bottlenecks",
        engagementType: "Illustrative Scenario · Operational Organization",
        confidentialityStatus: "Illustrative Problem-Solving Framework",
        publicationMode: "illustrative_scenario",
        isPublished: true,
        plateType: "operational-bottlenecks",
        coverImage: {
          src: "/images/engagement-04-operational-bottlenecks.jpg",
          alt: "Minimalist dark architectural concrete and walnut corridor illuminated by a sharp shaft of warm golden light",
          width: 1024,
          height: 768,
        },
        headline:
          "Eliminating Internal Coordination Friction During Rapid Client Growth",
        summary:
          "How a growing advisory practice resolves cross-functional handoff delays and executive decision bottlenecks through disciplined operating cadence.",
        bottleneck:
          "Client commitments expand faster than internal systems. Critical decisions, approvals, and deliverables bottle up around one or two senior principals.",
        traditionalModernApproach:
          "Pairs classic executive governance—clear ownership, decision rights, and escalation thresholds—with lightweight modern operational tooling and documentation.",
        deliverables: [
          "End-to-end operational bottleneck diagnostic",
          "Decision-rights matrix and milestone accountability structure",
          "Streamlined project-handover and client-reporting cadence",
          "Practical implementation guide for immediate team adoption",
        ],
        outcome:
          "Clears senior leadership from routine operational friction while restoring predictable delivery timelines across active mandates.",
        metrics: [],
      },
    ],
  },

  philosophySection: {
    title: "Strategic Philosophy",
    statements: [
      {
        id: "fundamentals",
        lead: "Markets shift every quarter.",
        emphasis: "Fundamentals don't.",
      },
      {
        id: "excess-demand",
        lead: "Excess demand shouldn't break your business.",
        emphasis: "It should scale it.",
      },
      {
        id: "permanence",
        lead: "Modern workflows create speed.",
        emphasis: "Time-tested strategy creates permanence.",
      },
      {
        id: "engagement-model",
        lead: "We don't sell endless retainers.",
        emphasis: "We stay until the path is clear.",
      },
    ],
    marqueeItems: [
      "CAPACITY ARCHITECTURE",
      "STRICT DISCRETION",
      "MODERN WORKFLOWS",
      "PROJECT-BASED ADVISORY",
      "OFFER SCALING",
    ],
  },

  advisorySection: {
    title: "Core Advisory",
    intro:
      "Every mandate is structured around a defined operational or commercial problem—executed through direct senior counsel and practical implementation.",
    services: [
      {
        number: "01",
        title: "Capacity & Offer Architecture",
        description:
          "Restructuring products, services, offers, and fulfillment systems when customer demand exceeds existing capacity.",
        triggers:
          "Ideal when waitlists, custom-scope fatigue, or delivery strain signal that your commercial model must evolve.",
        focusAreas: [
          "Offer & Tier Structuring",
          "Fulfillment Capacity Mapping",
          "Scope Boundary Governance",
        ],
      },
      {
        number: "02",
        title: "Project-Based Strategic Consulting",
        description:
          "Focused, milestone-driven consulting engagements that address a defined challenge or establish an executable strategic roadmap.",
        triggers:
          "Structured around clear deliverables and resolution milestones—never open-ended dependency.",
        focusAreas: [
          "Bottleneck Diagnostics",
          "Prioritized Execution Roadmaps",
          "Operational Realignment",
        ],
      },
      {
        number: "03",
        title: "Modern Marketing Workflows",
        description:
          "Improving contemporary acquisition, positioning, marketing workflows, and operational systems without sacrificing brand prestige.",
        triggers:
          "Built for established businesses modernizing how they communicate, capture demand, and qualify opportunities.",
        focusAreas: [
          "Executive Positioning",
          "Modern Inquiry Pipelines",
          "Workflow Automation & Systems",
        ],
      },
      {
        number: "04",
        title: "Private Executive & Individual Advisory",
        description:
          "Discreet strategic guidance for founders, business owners, and private individuals navigating significant growth and business decisions.",
        triggers:
          "Confidential sounding-board counsel when structural decisions carry long-term commercial or personal consequence.",
        focusAreas: [
          "Founder Decision Counsel",
          "Transition & Restructuring",
          "Private Strategic Planning",
        ],
      },
    ],
    processHeading: "How We Work",
    processIntro:
      "A deliberate three-stage structure designed to diagnose accurately, architect practically, and hand over cleanly.",
    processSteps: [
      {
        stepNumber: "01 — CONFIDENTIAL AUDIT",
        title: "Diagnose the Real Constraint",
        description:
          "Understanding the challenge, identifying constraints, and clarifying the actual problem.",
      },
      {
        stepNumber: "02 — STRATEGIC ARCHITECTURE",
        title: "Design the Practical Path",
        description:
          "Building a practical solution, defining priorities, and establishing a realistic execution path.",
      },
      {
        stepNumber: "03 — RESOLUTION & HANDOVER",
        title: "Execute & Transfer Ownership",
        description:
          "Working toward the agreed outcome and providing a clear handover or execution roadmap.",
      },
    ],
  },

  principal: {
    isVerified: true,
    fullName: "Zakaria Mahamud Osman",
    roleTitle: "Founder & Principal Advisor · GVS Consulting",
    location: "Spånga, Stockholm, Sweden",
    portrait: {
      src: "/images/principal-monochrome.jpg",
      alt: "Monochrome tailored studio portrait of the Principal Advisor at GVS Consulting adjusting a jacket cuff",
      width: 768,
      height: 1024,
    },
    heroPortrait: {
      src: "/images/principal-editorial.jpg",
      alt: "Rear editorial silhouette of the Principal Advisor at GVS Consulting looking out over Stockholm rooftops",
      width: 768,
      height: 1024,
    },
    deskPhoto: {
      src: "/images/principal-desk.jpg",
      alt: "Principal Advisor's hands seated at a dark walnut advisory desk with a matte black notebook, champagne-gold pen, and espresso cup",
      width: 768,
      height: 1024,
    },
    portraitCaption: "PRINCIPAL ADVISOR · GVS CONSULTING",
    headline:
      "I’m Zakaria Mahamud Osman — advising founders when demand outpaces structure.",
    focusStack: [
      "CAPACITY SYSTEMS",
      "OFFER ARCHITECTURE",
      "MODERN WORKFLOWS",
    ],
    highlightedBiography: [
      {
        text: "Based in Spånga, Stockholm, I founded GVS Consulting around a straightforward observation: ",
      },
      {
        text: "excess demand should scale a business, not break it.",
        highlighted: true,
      },
      {
        text: " Many capable entrepreneurs and private operators arrive at an inflection point where client demand exceeds existing products, service bandwidth, or internal systems. ",
      },
      {
        text: "I combine time-tested strategic judgment",
        highlighted: true,
      },
      {
        text: " with ",
      },
      {
        text: "modern marketing workflows and operational execution",
        highlighted: true,
      },
      {
        text: " — working on focused project mandates ",
      },
      {
        text: "until the path forward is clear.",
        highlighted: true,
      },
    ],
    biography: [
      "GVS Consulting operates as a private advisory practice dedicated to entrepreneurs, business owners, and individuals confronting inflection points where demand outstrips operational structure.",
      "Rather than prescribing generic agency templates or perpetual retainers, the practice concentrates on clear diagnosis, commercially sound offer design, and modern execution frameworks that endure beyond the engagement.",
    ],
    advisoryPhilosophy:
      "Sound advisory respects both permanence and speed: time-tested business fundamentals govern every decision, while contemporary systems remove friction from execution.",
    resumeEntries: [
      {
        startYear: "Present",
        endYear: "",
        role: "Founder & Principal Advisor",
        organizationOrSector: "GVS Consulting",
        summary:
          "Project-based private advisory solving capacity and offer bottlenecks when demand outpaces supply.",
      },
      {
        startYear: "Prior",
        endYear: "",
        role: "Operations & Commercial Specialist",
        organizationOrSector: "Commercial & Operations Practice — Sweden", // REPLACE WITH EXACT NAME
        summary:
          "Led client delivery optimization, operational workflows, and structured business problem-solving.",
      },
      {
        startYear: "Degree",
        endYear: "",
        role: "University Degree",
        organizationOrSector: "Business Strategy & Operations (University Degree)", // REPLACE WITH EXACT NAME
        summary:
          "Formal academic foundation in business strategy, operations, and analytical decision-making.",
      },
      {
        startYear: "Diploma",
        endYear: "",
        role: "Professional Diploma",
        organizationOrSector: "Applied Marketing & Advisory Systems (Diploma)", // REPLACE WITH EXACT NAME
        summary:
          "Specialized practical training in modern marketing workflows and applied advisory systems.",
      },
    ],
    resumeUnavailableNotice:
      "Verified principal biography, chronology, and direct credentials are shared privately during initial consultation.",
    credentials: [
      "University Degree",
      "Professional Diploma",
      "Private & Confidential Advisory (NDA)",
      "Traditional × Modern Methodology",
    ],
    disciplines: [
      "Strategic Business Advisory",
      "Capacity Planning",
      "Offer Architecture",
      "Operational Structuring",
      "Marketing Systems",
      "Business Positioning",
      "Growth Strategy",
      "Process Improvement",
    ],
    methodology: {
      traditional: {
        eyebrow: "PART I · ENDURING DISCIPLINE",
        title: "TIME-TESTED FOUNDATIONS",
        items: [
          "Strategic judgment",
          "Business fundamentals",
          "Structured thinking",
          "Professional discretion",
          "Practical problem-solving",
          "Long-term orientation",
        ],
      },
      modern: {
        eyebrow: "PART II · EXECUTION INFRASTRUCTURE",
        title: "CONTEMPORARY SYSTEMS",
        items: [
          "Modern marketing workflows",
          "Digital operations",
          "Process optimization",
          "Scalable systems",
          "Contemporary communication",
          "Technology-enabled execution",
        ],
      },
    },
  },

  contact: {
    headline: "Next chapter: yours.",
    supportingCopy:
      "If customer demand, operational bottlenecks, or fragmented workflows are constraining your next stage of growth, outline your situation below to explore whether a project-based mandate is the right fit.",
    confidentialityLabel: "PRIVATE INQUIRIES",
    ndaAvailableUponRequest: true,
    ndaNotice: "NDA AVAILABLE UPON REQUEST",
    sensitiveDataNotice:
      "Please share only high-level context here. Avoid submitting confidential financials, trade secrets, or personally sensitive records through an initial inquiry.",
    // REPLACE WITH VERIFIED CLIENT DATA — Uncomment and add your real email to activate the giant click-to-copy email block.
    // email: {
    //   address: "zakaria@your-verified-domain.com",
    //   isVerifiedBusinessEmail: true,
    //   label: "Direct Correspondence",
    // },
    // REPLACE WITH VERIFIED CLIENT DATA — Optional scheduling link.
    // calendarUrl: "https://cal.com/your-verified-handle",
    // calendarLabel: "Schedule an Introductory Call",
    // REPLACE WITH VERIFIED CLIENT DATA — Add only genuine verified social profiles (LinkedIn, X, etc.).
    socialLinks: [],
    form: {
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@company.com",
      organizationLabel: "Organization / Individual",
      organizationPlaceholder: "Company name or Private Individual",
      bottleneckLabel: "Primary Bottleneck",
      bottleneckPlaceholder: "Select the primary challenge",
      bottleneckOptions: [
        "Demand exceeds current capacity",
        "Products or services need restructuring",
        "Operational bottlenecks",
        "Marketing workflow improvements",
        "Strategic business direction",
        "Private individual advisory",
        "Other",
      ],
      messageLabel: "Brief Context",
      messagePlaceholder:
        "Briefly describe the current demand, operational constraint, or strategic objective...",
      privacyLabel:
        "I acknowledge the Privacy Policy and understand this initial inquiry should not include highly confidential records.",
      submitLabel: "Submit Private Inquiry",
      submittingLabel: "Sending Inquiry...",
    },
  },

  footer: {
    wordmark: "GVS CONSULTING",
    subtitle: "Private Consulting · Traditional × Modern Solutions",
    legalLinks: [
      {
        label: "Privacy Policy",
        href: "/privacy",
      },
    ],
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
