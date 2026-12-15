import type { GvsContent } from "@/types/gvs";
import { validateGvsContent } from "@/lib/validateContent";

/**
 * CENTRALIZED CONTENT CONFIGURATION — GVS CONSULTING
 *
 * Industry-agnostic Business Advisory, Strategic Growth, Operational Development & Problem Solving.
 * Never store API keys, SMTP credentials, or unverified client claims in this file.
 */
export const gvsContent: GvsContent = {
  brand: {
    shortName: "GVS",
    fullName: "GVS Consulting",
    tagline:
      "Business Advisory · Strategic Growth · Operational Development · Problem Solving",
    hudDescriptor: "BUSINESS ADVISORY · STRATEGY · OPERATIONS",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://gvsconsulting.com",
    copyrightHolder: "GVS Consulting",
  },
  chapters: [
    {
      id: "overview",
      number: "01",
      label: "Overview",
      navLabel: "Overview",
      includeInTopNav: true,
    },
    {
      id: "about",
      number: "02",
      label: "About GVS",
      navLabel: "About GVS",
      includeInTopNav: true,
    },
    {
      id: "solutions",
      number: "03",
      label: "Solutions",
      navLabel: "Solutions",
      includeInTopNav: true,
    },
    {
      id: "approach",
      number: "04",
      label: "Our Approach",
      navLabel: "Our Approach",
      includeInTopNav: true,
    },
    {
      id: "industries",
      number: "05",
      label: "Industry Applications",
      navLabel: "Industry Applications",
      includeInTopNav: true,
    },
    {
      id: "leadership",
      number: "06",
      label: "Leadership",
      navLabel: "Leadership",
      includeInTopNav: true,
    },
    {
      id: "contact",
      number: "07",
      label: "Contact",
      navLabel: "Contact",
      includeInTopNav: true,
    },
  ],
  hero: {
    eyebrow:
      "BUSINESS ADVISORY · STRATEGIC GROWTH · OPERATIONAL DEVELOPMENT · PROBLEM SOLVING",
    headlinePrimary: "Strategic Thinking. Practical Solutions.",
    headlineAccent: "Sustainable Growth.",
    paragraphs: [
      "GVS Consulting works with businesses, founders and decision-makers to identify challenges, uncover opportunities and develop practical solutions that move businesses forward.",
      "We combine strategic business advisory, operational development and systems thinking to help organizations improve performance and pursue new opportunities.",
    ],
    primaryCtaLabel: "Let's Identify Your Next Opportunity",
    secondaryCtaLabel: "Explore Core Solutions",
    pillars: [
      {
        label: "Business Advisory",
        detail: "Independent counsel for leadership and ownership",
      },
      {
        label: "Strategic Growth",
        detail: "Commercial direction and market expansion",
      },
      {
        label: "Operational Development",
        detail: "Process improvement and integrated systems",
      },
      {
        label: "Problem Solving",
        detail: "Structured resolution of complex commercial challenges",
      },
    ],
  },
  aboutSection: {
    eyebrow: "About GVS Consulting",
    title: "Built to diagnose clearly and translate strategy into practical action.",
    paragraphs: [
      "GVS Consulting is an independent business advisory firm focused on strategic development, operational improvement and practical problem solving.",
      "Our objective is to help businesses recognize opportunities, address challenges and build stronger foundations for future growth.",
      "We believe effective consulting requires more than identifying problems. It requires understanding the business, developing the right approach and translating strategy into practical action.",
    ],
    mandateHeading: "What Defines GVS Consulting",
    mandateItems: [
      "Understand businesses",
      "Identify problems",
      "Discover opportunities",
      "Develop strategies",
      "Improve operations",
      "Support implementation",
      "Create pathways for sustainable growth",
    ],
    unifyingMessage:
      "GVS Consulting identifies business challenges, uncovers opportunities and develops practical strategies and solutions that help organizations move forward.",
    boardroomImage: {
      src: "/images/editorial-advisory.jpg",
      alt: "Minimalist corporate advisory boardroom in warm limestone plaster with pale European oak table and black leather chairs overlooking a city skyline",
      width: 1200,
      height: 900,
    },
  },
  solutionsSection: {
    eyebrow: "Our Core Services",
    title: "Four disciplines structured around measurable business value.",
    intro:
      "GVS Consulting is organized into four integrated advisory and problem-solving practices designed to support businesses, founders, executives, private clients, and investment-related organizations across industries.",
    transparencyNote:
      "Out of commitment to transparency, this overview presents GVS Consulting's analytical capabilities and the challenges our methodology addresses — without fabricated case studies or unverified engagement metrics.",
    categories: [
      {
        id: "business-expansion-strategy",
        code: "01 / 04",
        letter: "A",
        title: "Business & Expansion Strategy",
        summary:
          "Independent strategic advisory focused on positioning companies for commercial development, market entry, and resilient long-term revenue structure.",
        capabilities: [
          "Business development.",
          "Market expansion strategies.",
          "Market and competitor analysis.",
          "Identifying new revenue opportunities.",
          "Strategic growth planning.",
          "Identifying new business models and opportunities.",
        ],
        challengesAddressed:
          "Organizations approaching inflection points often face plateauing growth, unclear competitive positioning, or untested expansion decisions that carry high capital and execution risk.",
        analyticalMethod:
          "We evaluate market dynamics, unit economics, customer acquisition structure, and competitive advantages from both customer and leadership viewpoints before defining phased expansion priorities.",
        typicalDeliverables: [
          "Market & competitive landscape assessment",
          "Revenue model and commercial opportunity analysis",
          "Prioritized market expansion roadmap",
          "Strategic growth milestones & resource allocation framework",
        ],
      },
      {
        id: "systems-operational-development",
        code: "02 / 04",
        letter: "B",
        title: "Systems & Operational Development",
        summary:
          "Structural improvement of internal processes, operational governance, digital workflows, and supporting technology infrastructure.",
        capabilities: [
          "Business process improvement.",
          "Operational development.",
          "Digital transformation.",
          "Workflow optimization.",
          "Systems development.",
          "Technology integration.",
        ],
        challengesAddressed:
          "Growing organizations frequently outgrow informal habits and disconnected software tools, leading to operational friction, fragmented reporting, and execution delays across teams.",
        analyticalMethod:
          "We first simplify underlying operational rules, role accountability, and handoff workflows, then architect or integrate reliable systems so technology reinforces clear operations.",
        typicalDeliverables: [
          "End-to-end operational process and workflow architecture",
          "Operating cadence & departmental accountability model",
          "Systems integration specification and custom development plan",
          "Team transition and practical adoption documentation",
        ],
      },
      {
        id: "business-problem-solving",
        code: "03 / 04",
        letter: "C",
        title: "Business Problem Solving",
        summary:
          "Focused diagnostic engagement to pinpoint structural weaknesses, resolve commercial bottlenecks, eliminate unnecessary expenditure, and improve execution discipline.",
        capabilities: [
          "Identifying business challenges.",
          "Analyzing operational weaknesses.",
          "Finding solutions to commercial problems.",
          "Improving efficiency.",
          "Identifying unnecessary costs and inefficiencies.",
          "Developing practical implementation plans.",
        ],
        challengesAddressed:
          "Persistent margin compression, recurring coordination failures, or stalled initiatives often stem from root structural bottlenecks that remain obscured by day-to-day urgency.",
        analyticalMethod:
          "Applying structured dual-perspective diagnosis, we trace where friction originates in both customer delivery and internal leadership decision-making, translating findings into sequenced corrective actions.",
        typicalDeliverables: [
          "Root-cause commercial & operational diagnostic report",
          "Cost and inefficiency audit across core functions",
          "Targeted remediation options and trade-off analysis",
          "Sequenced implementation plan with clear ownership",
        ],
      },
      {
        id: "private-client-investment-advisory",
        code: "04 / 04",
        letter: "D",
        title: "Private Client & Investment-Related Advisory",
        summary:
          "Discreet strategic and operational counsel for private clients, ownership groups, family offices, and investment-related organizations evaluating or developing business assets.",
        capabilities: [
          "Business-related problem solving for private clients.",
          "Identifying opportunities within businesses.",
          "Supporting portfolio company development.",
          "Strategic business improvement.",
          "Operational development.",
          "Identifying opportunities for business expansion.",
        ],
        challengesAddressed:
          "Private owners and investment-related organizations often require an independent operational and strategic partner to evaluate business performance, strengthen portfolio operations, or unlock post-acquisition expansion.",
        analyticalMethod:
          "We work alongside principals and management teams with strict discretion, isolating operational upside, commercial constraints, and structured improvement initiatives within target businesses.",
        typicalDeliverables: [
          "Operational & commercial opportunity assessment",
          "Portfolio company improvement and execution priorities",
          "Expansion & business-model development evaluation",
          "Ongoing strategic milestone review with leadership",
        ],
        regulatoryNote:
          "Disclosure: GVS Consulting provides business, operational, and strategic advisory services only. We are not a regulated financial investment adviser and do not manage investments or client assets.",
      },
    ],
  },
  approachSection: {
    eyebrow: "The GVS Approach",
    title: "Five disciplined stages from structured diagnosis to measurable development.",
    intro:
      "Every mandate follows an analytical sequence built for clarity, organizational alignment, and practical implementation rather than abstract slide decks.",
    stages: [
      {
        number: "01",
        name: "UNDERSTAND",
        description:
          "Understand the business, its objectives, current challenges and market position.",
      },
      {
        number: "02",
        name: "ANALYZE",
        description:
          "Identify operational weaknesses, commercial opportunities and areas for improvement.",
      },
      {
        number: "03",
        name: "STRATEGIZE",
        description:
          "Develop structured strategies with clear priorities, objectives and measurable milestones.",
      },
      {
        number: "04",
        name: "EXECUTE",
        description:
          "Support the implementation of agreed strategies and practical solutions.",
      },
      {
        number: "05",
        name: "EVALUATE & DEVELOP",
        description:
          "Measure progress, evaluate results and identify further opportunities for development.",
      },
    ],
    philosophyEyebrow: "Dual-Perspective Philosophy",
    philosophyLead:
      "We believe every business should be evaluated from two perspectives: the customer perspective and the leadership perspective.",
    philosophyFollow:
      "Understanding both allows us to identify where problems originate, where opportunities exist and what can be improved.",
    commercialModel: {
      eyebrow: "Commercial Model",
      title: "Project-Based & Value-Oriented Advisory",
      description:
        "Our engagements are structured around the scope of work, complexity and expected business value. Each project is approached with clearly defined objectives, milestones and deliverables. The commercial structure is agreed upon before the engagement begins.",
      pillarsLabel: "Every project is structured around",
      pillars: [
        "Scope of work",
        "Business objectives",
        "Expected value",
        "Project milestones",
        "Deliverables",
        "Implementation plans",
      ],
    },
  },
  industriesSection: {
    eyebrow: "Industry Applications",
    title: "Industry-agnostic methods applied across diverse sectors.",
    intro:
      "GVS Consulting is defined by strategic thinking, operational development, and business problem solving rather than confinement to a single vertical. Below are examples of sectors where our methodology can be applied.",
    disclaimer:
      "The sectors listed below represent illustrative areas of application for our analytical and operational capabilities — not a single-industry specialization or a claim of completed client engagements.",
    items: [
      {
        id: "commercial-businesses",
        number: "01",
        name: "Commercial Businesses",
        summary:
          "Strengthening revenue models, sales-to-delivery coordination, and operational efficiency across established and growing B2B and B2C enterprises.",
        illustrativeChallenges:
          "Fragmented commercial processes, rising overhead, or bottlenecks when customer demand outpaces internal coordination.",
        methodologyApplication: [
          "Commercial offering & pricing structure review",
          "Operational cost and workflow efficiency audit",
          "Practical growth & market expansion roadmap",
        ],
      },
      {
        id: "technology-digital-businesses",
        number: "02",
        name: "Technology & Digital Businesses",
        summary:
          "Aligning product strategy, operational governance, and scalable commercial execution as technology companies transition from early traction to structured growth.",
        illustrativeChallenges:
          "Disjointed internal workflows, customer onboarding friction, or unclear market positioning as teams expand.",
        methodologyApplication: [
          "Business model & market expansion structuring",
          "Workflow optimization and systems integration",
          "Leadership vs. customer delivery alignment",
        ],
      },
      {
        id: "professional-services",
        number: "03",
        name: "Professional Services",
        summary:
          "Structuring service delivery capacity, client onboarding systems, and commercial positioning for independent firms and specialized service providers.",
        illustrativeChallenges:
          "Partner time bottlenecks, inconsistent project scoping, and manual knowledge handoffs across engagements.",
        methodologyApplication: [
          "Scope definition & value-oriented engagement design",
          "Internal delivery systems and workflow automation",
          "Operational capacity planning and cost discipline",
        ],
      },
      {
        id: "real-estate",
        number: "04",
        name: "Real Estate",
        summary:
          "Improving asset-level operational coordination, tenant and partner communication workflows, and commercial development analysis across real estate organizations.",
        illustrativeChallenges:
          "Disconnected reporting across properties, slow vendor coordination, and complex stakeholder workflows.",
        methodologyApplication: [
          "Operational reporting and process standardization",
          "Digital transformation & systems integration",
          "Commercial opportunity & expansion evaluation",
        ],
      },
      {
        id: "investment-related-businesses",
        number: "05",
        name: "Investment-Related Businesses",
        summary:
          "Supporting ownership groups, family offices, and holding structures with operational due diligence perspectives and portfolio business improvement (strictly non-regulated business advisory).",
        illustrativeChallenges:
          "Post-acquisition operational fragmentation or untapped commercial opportunities within underlying operating businesses.",
        methodologyApplication: [
          "Structured operational weakness & inefficiency diagnostics",
          "Portfolio business improvement milestones",
          "Market expansion & strategic growth analysis",
        ],
      },
      {
        id: "hospitality-hotels",
        number: "06",
        name: "Hospitality & Hotels",
        summary:
          "An example sector where structured customer-perspective analysis, team handoffs, and operational systems can strengthen service consistency and profitability.",
        illustrativeChallenges:
          "Coordination gaps between commercial demand channels, property operations, and daily cost control.",
        methodologyApplication: [
          "Dual customer & leadership experience evaluation",
          "Front-office and back-of-house workflow improvement",
          "Integrated reservation and operational systems",
        ],
      },
      {
        id: "transport-logistics",
        number: "07",
        name: "Transport & Logistics",
        summary:
          "An example sector where analytical process design, fleet scheduling clarity, and commercial structuring can eliminate inefficiencies and support scalable contracts.",
        illustrativeChallenges:
          "Dispersed scheduling workflows, utilization inefficiencies, and administrative friction between operations and billing.",
        methodologyApplication: [
          "Dispatch, routing & administrative process optimization",
          "Commercial contract & rate structure review",
          "Systems development and digital workflow integration",
        ],
      },
    ],
  },
  leadershipSection: {
    eyebrow: "Leadership",
    title: "Entrepreneurial leadership built on analytical rigor and long-term vision.",
    intro:
      "GVS Consulting is led by its co-founders with a shared commitment to building an independent, respected advisory firm grounded in business fundamentals, discretion, and practical execution.",
    principlesNote:
      "Our leadership approach centers on direct ownership accountability, disciplined business thinking, and long-term partnership with decision-makers.",
    executives: [
      {
        name: "Zakaria Osman",
        role: "Founder & CEO",
        mandate:
          "Leads strategic direction, business development, client advisory mandates, and long-term growth initiatives at GVS Consulting — focused on identifying commercial opportunities and translating complex challenges into clear strategic pathways.",
        focusAreas: [
          "Strategic Direction",
          "Business Development",
          "Commercial Strategy",
        ],
      },
      {
        name: "Ayub Mumin",
        role: "Co-Founder & COO",
        mandate:
          "Oversees operational development, analytical systems, delivery discipline, and execution frameworks at GVS Consulting — ensuring strategies translate into reliable workflows, operational efficiency, and structured implementation.",
        focusAreas: [
          "Operational Development",
          "Systems & Execution",
          "Process Architecture",
        ],
      },
    ],
    commitmentsHeading: "Institutional Principles",
    commitments: [
      "Industry-agnostic objectivity anchored in sound business fundamentals",
      "Dual customer and leadership evaluation on every advisory engagement",
      "Confidential, discreet counsel structured around defined scope and deliverables",
      "Honest distinction between analytical capability and verified client track record",
    ],
    disclosureNote:
      "In keeping with our standard of institutional transparency, GVS Consulting does not publish fabricated client rosters, exaggerated metrics, or unverified third-party claims.",
  },
  contact: {
    headline: "Let’s Identify Your Next Opportunity.",
    supportingCopy:
      "Whether your organization is facing a business challenge, exploring expansion or seeking operational improvements, GVS Consulting welcomes conversations about potential opportunities to work together.",
    confidentialityLabel: "PRIVATE INQUIRIES",
    ndaAvailableUponRequest: false,
    sensitiveDataNotice:
      "Please share a general outline of your business context or inquiry — avoid sending sensitive financial credentials, passwords, or private identity documents.",
    clientTypesHeading: "Organizations & Clients We Welcome",
    welcomedClients: [
      "Established businesses",
      "Growing companies",
      "Startups",
      "Founders and executives",
      "Private clients",
      "Family Offices",
      "Investment firms",
      "Businesses seeking operational improvements or expansion opportunities",
    ],
    email: {
      address: "Grandvisionstrategy@gmail.com",
      isVerifiedBusinessEmail: true,
      label: "Direct Email",
    },
    calendarUrl: undefined,
    socialLinks: [],
    form: {
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "you@organization.com",
      organizationLabel: "Organization / Client Type",
      organizationPlaceholder: "Company, Family Office, Investment Firm or Private Client",
      bottleneckLabel: "Primary Inquiry Area",
      bottleneckPlaceholder: "Select inquiry focus",
      bottleneckOptions: [
        "Business & expansion strategy",
        "Systems & operational development",
        "Business problem solving & efficiency",
        "Private client or portfolio advisory",
        "Market analysis & new opportunities",
        "Workflow & digital transformation",
        "General advisory inquiry",
      ],
      messageLabel: "Brief Context",
      messagePlaceholder:
        "Outline your business objectives, current challenge, or potential area for collaboration...",
      privacyLabel: "I acknowledge the Privacy Notice for handling my inquiry.",
      submitLabel: "Submit Inquiry",
      submittingLabel: "Sending...",
    },
  },
  footer: {
    wordmark: "GVS Consulting",
    subtitle:
      "Business Advisory · Strategic Growth · Operational Development · Problem Solving",
    legalLinks: [{ label: "Privacy Policy", href: "/privacy" }],
  },
  visibility: {
    about: true,
    solutions: true,
    approach: true,
    industries: true,
    leadership: true,
    contact: true,
  },
};

const check = validateGvsContent(gvsContent);
if (process.env.NODE_ENV !== "production" && !check.valid) {
  throw new Error(`Invalid gvsContent configuration:\n${check.errors.join("\n")}`);
}
