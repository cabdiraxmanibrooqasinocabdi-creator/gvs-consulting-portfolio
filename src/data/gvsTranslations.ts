import type {
  BottleneckOption,
  GvsContent,
  GvsUiStrings,
  Locale,
  LocaleConfig,
} from "@/types/gvs";
import { gvsContent } from "@/data/gvsContent";

export const SUPPORTED_LOCALES: readonly LocaleConfig[] = [
  { code: "en", shortLabel: "EN", nativeName: "English", dir: "ltr" },
  { code: "sv", shortLabel: "SV", nativeName: "Svenska", dir: "ltr" },
  { code: "nl", shortLabel: "NL", nativeName: "Nederlands", dir: "ltr" },
  { code: "ar", shortLabel: "AR", nativeName: "العربية", dir: "rtl" },
];

export const EN_UI: GvsUiStrings = {
  navCta: "Get in Touch",
  openMenuLabel: "Open navigation menu",
  closeMenuLabel: "Close navigation menu",
  languageLabel: "Language",
  drawer: {
    closeButton: "Close",
    viewCaseStudy: "Explore Scope",
    theBottleneck: "The Challenge",
    approach: "How We Address It",
    deliverables: "Typical Deliverables",
    outcome: "Practical Outcome",
    metricsLabel: "Key Outcomes",
    previousCase: "Previous",
    nextCase: "Next Focus",
    discussSimilar: "Discuss This Focus",
  },
  principal: {
    leadershipBadge: "Partner & Lead Consultant",
    resumeHeading: "Practice & Capability Resumé",
    disciplinesHeading: "Core Practice Areas",
    approachHeading: "Combined Strengths",
    inquireWithPrincipal: "Connect with Zakaria Osman",
  },
  formFeedback: {
    validationHeader: "Please review the highlighted fields:",
    requiredError: "Please complete all required fields.",
    nameError: "Please enter your name (at least 2 characters).",
    emailError: "Please enter a valid email address.",
    orgError: "Please enter your company name or 'Private Client'.",
    bottleneckError: "Please select how we can help.",
    messageError: "Please write a short overview (at least 20 characters).",
    privacyError: "Please acknowledge the Privacy Notice before submitting.",
    notConfiguredTitle: "Direct Mail Delivery Not Yet Active",
    notConfiguredBody:
      "Your inquiry was validated successfully, but live email forwarding awaits server SMTP configuration by the practice owner.",
    successTitle: "Inquiry Received",
    successBody:
      "Thank you for reaching out. Zakaria Osman will review your note and reply shortly.",
    duplicateTitle: "Already Submitted",
    duplicateBody:
      "Your message has already been received. Please give us a moment before sending another copy.",
    errorTitle: "Submission Error",
    errorFallback:
      "We could not complete your request right now. Please try again in a moment.",
    sendAnother: "Send another message",
    retry: "Try again",
    privacyLinkText: "Privacy Notice",
  },
  footer: {
    navigationTitle: "Explore",
    languagesTitle: "Languages",
    backToTop: "Back to top",
    rightsReserved: "All rights reserved.",
  },
  privacyPage: {
    backHome: "Back to GVS Consulting",
    eyebrow: "PRIVACY NOTICE",
    title: "Privacy & Inquiry Handling",
    subtitle:
      "How GVS Consulting handles messages submitted through our website contact form.",
    sections: [
      {
        heading: "1. What We Collect",
        paragraphs: [
          "When you submit an inquiry, we collect only the details you type into the form: your name, email address, company or project reference, focus area, and project overview.",
          "This website does not deploy invasive advertising trackers or third-party behavioral profiles.",
        ],
      },
      {
        heading: "2. Why We Use This Information",
        paragraphs: [
          "Your inquiry details are used strictly to read your message, prepare a relevant response, and explore whether GVS Consulting is the right fit for your project.",
        ],
      },
      {
        heading: "3. Protection & Security",
        paragraphs: [
          "Form inputs are validated and sanitized on the server, rate-limited against automated abuse, and protected during transport over HTTPS.",
          "Please avoid sending confidential passwords, payment details, or private identity numbers through initial contact forms.",
        ],
      },
      {
        heading: "4. Your Choices",
        paragraphs: [
          "You can switch display languages locally in your browser at any time and request correction or deletion of an inquiry you previously sent.",
        ],
      },
    ],
  },
};

export const BOTTLENECK_LABELS: Record<Locale, Record<BottleneckOption, string>> = {
  en: {
    "Hotel & hospitality operations": "Hotel & hospitality operations",
    "Transport & logistics workflows": "Transport & logistics workflows",
    "Software, systems, websites or apps": "Software, systems, websites or apps",
    "Demand exceeds current capacity": "Demand exceeds current capacity",
    "Products or services need restructuring": "Products or services need restructuring",
    "Operational bottlenecks": "Operational bottlenecks",
    "Marketing workflow improvements": "Marketing workflow improvements",
    "Strategic business direction": "Strategic business direction",
    "Private individual advisory": "Private individual advisory",
    Other: "Other",
  },
  sv: {
    "Hotel & hospitality operations": "Hotell- & besöksnäring",
    "Transport & logistics workflows": "Transport- & logistikflöden",
    "Software, systems, websites or apps": "Mjukvara, system, webbplatser eller appar",
    "Demand exceeds current capacity": "Efterfrågan överstiger kapaciteten",
    "Products or services need restructuring": "Tjänster eller erbjudanden behöver ses över",
    "Operational bottlenecks": "Operativa flaskhalsar",
    "Marketing workflow improvements": "Modernisering av marknadsflöden",
    "Strategic business direction": "Strategisk affärsrådgivning",
    "Private individual advisory": "Privat rådgivning",
    Other: "Annat",
  },
  nl: {
    "Hotel & hospitality operations": "Hotel- & hospitality-operatie",
    "Transport & logistics workflows": "Transport- & logistieke processen",
    "Software, systems, websites or apps": "Software, systemen, websites of apps",
    "Demand exceeds current capacity": "Vraag overstijgt huidige capaciteit",
    "Products or services need restructuring": "Herstructurering van diensten of aanbod",
    "Operational bottlenecks": "Operationele knelpunten",
    "Marketing workflow improvements": "Verbetering van marketingworkflows",
    "Strategic business direction": "Strategische koers & groei",
    "Private individual advisory": "Persoonlijk zakelijk advies",
    Other: "Anders",
  },
  ar: {
    "Hotel & hospitality operations": "إدارة وتشغيل الفنادق والضيافة",
    "Transport & logistics workflows": "عمليات النقل والخدمات اللوجستية",
    "Software, systems, websites or apps": "تطوير البرمجيات والأنظمة والمواقع والتطبيقات",
    "Demand exceeds current capacity": "الطلب يفوق القدرة التشغيلية الحالية",
    "Products or services need restructuring": "إعادة هيكلة الخدمات أو العروض",
    "Operational bottlenecks": "عوائق واختناقات تشغيلية",
    "Marketing workflow improvements": "تطوير مسارات التسويق والعمل الرقمي",
    "Strategic business direction": "التوجيه الاستراتيجي للأعمال",
    "Private individual advisory": "استشارات خاصة للأفراد والقيادة",
    Other: "أخرى",
  },
};

const SV_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline: "Hotellrådgivning · Transportaffärer · Mjukvarusystem",
    hudDescriptor: "RÅDGIVNING · OPERATIONELL STRUKTUR · DIGITALA SYSTEM",
  },
  chapters: [
    { id: "overview", number: "01", label: "Översikt", navLabel: "Översikt", includeInTopNav: false },
    { id: "engagements", number: "02", label: "Lösningar", navLabel: "Lösningar", includeInTopNav: true },
    { id: "philosophy", number: "03", label: "Synsätt", navLabel: "Synsätt", includeInTopNav: true },
    { id: "advisory", number: "04", label: "Tjänster", navLabel: "Tjänster", includeInTopNav: true },
    { id: "principal", number: "05", label: "Verksamhet", navLabel: "Verksamhet", includeInTopNav: true },
    { id: "contact", number: "06", label: "Kontakt", navLabel: "Kontakt", includeInTopNav: true },
  ],
  hero: {
    eyebrow: "PARTNERLEDD AFFÄRSRÅDGIVNING & DIGITALA SYSTEM",
    headlinePrimary: "Tydlighet i komplex drift.",
    headlineAccent: "Mjukvara byggd för att växa.",
    subheadline:
      "Vi hjälper företag inom hotell, transport och växande tjänstesektorer att omvandla vardagliga flaskhalsar till smidiga flöden — genom praktisk rådgivning kombinerat med skräddarsydda system, webbplatser och appar.",
    primaryCtaLabel: "Inled ett samtal",
    secondaryCtaLabel: "Utforska områden",
    focusOptions: [
      {
        id: "hotel",
        label: "Hotell & Besöksnäring",
        detail:
          "Gästflöden, bokningsrutiner, teamkapacitet och servicestandarder som fungerar smidigt även under högsäsong.",
      },
      {
        id: "transport",
        label: "Transport & Logistik",
        detail:
          "Tydligare trafikledning, ruttplanering, affärsvillkor och förutsägbara leveranser varje dag.",
      },
      {
        id: "software",
        label: "System, Webbplatser & Appar",
        detail:
          "Skräddarsydda interna plattformar, moderna webbplatser och webb- eller mobilappar byggda efter er verkliga drift.",
      },
    ],
    pillars: [
      { label: "Hotellrådgivning", detail: "Strukturerad gästupplevelse & drift" },
      { label: "Transportverksamhet", detail: "Tydlig logistik & planering" },
      { label: "Mjukvaruutveckling", detail: "Egna system, webb & appar" },
    ],
  },
  engagementsSection: {
    title: "Där strategi möter verklighet",
    intro:
      "Varje växande verksamhet når en punkt där utspridda kalkylark och standardverktyg bromsar bra team. Utforska hur vi strukturerar drift och bygger stödjande mjukvara.",
    illustrativeDisclosure:
      "Exempel på verksamhetsområden som visar hur GVS Consulting förenar affärsrådgivning med skräddarsydd systemutveckling.",
    items: [
      {
        ...gvsContent.engagementsSection.items[0]!,
        shortLabel: "Hotellrådgivning",
        sector: "Hotell & Besöksnäring",
        category: "Hotelldrift & Gästflöden",
        engagementType: "Projektbaserad rådgivning",
        confidentialityStatus: "FOKUSOMRÅDE",
        headline: "Hotelldrift organiserad för smidiga gästflöden och trygg leverans.",
        summary:
          "Vi hjälper hotell och gästverksamheter att samordna reception, städning och bokningar så att kvaliteten håller vid full beläggning.",
        bottleneck:
          "Hög efterfrågan skapar lätt glapp mellan bokningskanaler, skiftbyten och leverantörer — vilket stjäl ledningens fokus.",
        traditionalModernApproach:
          "Vi förenar beprövad servicekultur och tydliga roller med samordnade bokningsflöden och lättanvända digitala översikter.",
        deliverables: [
          "Flödeskarta för reception, drift och gästservice",
          "Säsongsanpassad bemannings- och kapacitetsmodell",
          "Digitala boknings- och gästkommunikationsflöden",
          "Tydliga rutiner för hotelledningen",
        ],
        outcome: "En lugnare och bättre koordinerad verksamhet med nöjdare gäster och personal.",
      },
      {
        ...gvsContent.engagementsSection.items[1]!,
        shortLabel: "Transportaffärer",
        sector: "Transport & Logistik",
        category: "Trafikledning & Affärsstruktur",
        engagementType: "Operativ rådgivning",
        confidentialityStatus: "FOKUSOMRÅDE",
        headline: "Pålitlig planeringsrytm och tydligare marginaler för transportföretag.",
        summary:
          "Struktur för ordermottagning, ruttplanering och kommunikation mellan kontor och förare så att fler uppdrag kan tas emot tryggt.",
        bottleneck:
          "När planering bygger på utspridda meddelanden och manuella listor leder ökad efterfrågan snabbt till stress och tomkörning.",
        traditionalModernApproach:
          "Vi skärper prissättning och planeringslogik först och stöttar sedan flödet med tydliga operativa verktyg.",
        deliverables: [
          "Struktur för orderflöde, trafikledning och schema",
          "Tydliga prislistor och servicenivåer",
          "Samordnad rapportering mellan förare och kontor",
          "Standardiserad kunduppföljning",
        ],
        outcome: "Förutsägbar daglig planering, färre avbrott och bättre överblick för ägarna.",
      },
      {
        ...gvsContent.engagementsSection.items[2]!,
        shortLabel: "System, Webb & Appar",
        sector: "Mjukvaruutveckling",
        category: "Egna System, Webbplatser & Appar",
        engagementType: "Arkitektur & Utveckling",
        confidentialityStatus: "FOKUSOMRÅDE",
        headline: "Skräddarsydda system, moderna webbplatser och appar byggda för er drift.",
        summary:
          "Helhetsutveckling när färdiga mallar inte räcker till — från förtroendeingivande webbplatser till interna portaler och mobilappar.",
        bottleneck:
          "Standardprogram tvingar ofta företag att anpassa bra arbetssätt, vilket leder till dubbelarbete mellan hemsida och drift.",
        traditionalModernApproach:
          "Vi utformar mjukvaran efter era faktiska affärsregler med snabb design, stabil kod och smidiga integrationer.",
        deliverables: [
          "Skräddarsydda affärssystem och administrationsportaler",
          "Snabba, mobilanpassade webbplatser på flera språk",
          "Webb- och mobilapplikationer anpassade för användarna",
          "API-kopplingar mot bokning, CRM och notiser",
        ],
        outcome: "Sammanhållna digitala verktyg som sparar tid varje vecka.",
      },
      {
        ...gvsContent.engagementsSection.items[3]!,
        shortLabel: "Tillväxtrådgivning",
        sector: "Affärs- & Driftutveckling",
        category: "Erbjudandestruktur & Genomförande",
        engagementType: "Milstolpsrådgivning",
        confidentialityStatus: "FOKUSOMRÅDE",
        headline: "Tydlig kommersiell riktning när efterfrågan växer snabbare än strukturen.",
        summary:
          "Partnerstöd för att paketera kärntjänster, förenkla kundresor och knyta samman strategi med praktiskt genomförande.",
        bottleneck:
          "Specialavtal och informella arbetssätt gör det svårt att delegera, prissätta konsekvent eller skala upp försäljningen.",
        traditionalModernApproach:
          "Direkt affärsmässigt tänkande kombinerat med moderna digitala intags- och kommunikationsflöden.",
        deliverables: [
          "Struktur för tjänsteutbud och paketering",
          "Tydligt flöde från första förfrågan till start",
          "Prioriterad 90-dagars färdplan för team och teknik",
          "Direkt beslutsstöd genom viktiga vägval",
        ],
        outcome: "En konkret handlingsplan som ägare och team kan driva vidare direkt.",
      },
    ],
  },
  philosophySection: {
    title: "Vårt arbetssätt",
    statements: [
      { id: "fundamentals", lead: "Marknader skiftar snabbt.", emphasis: "Tydlig struktur består." },
      { id: "scale", lead: "Hög efterfrågan ska inte bromsa er —", emphasis: "rätt system gör att den skalar." },
      { id: "software", lead: "Rådgivning visar vägen.", emphasis: "Egna system, webb och appar bär den framåt." },
      { id: "purpose", lead: "Inga eviga avtal.", emphasis: "Vi arbetar tills vägen framåt är tydlig." },
    ],
    marqueeItems: [
      "HOTELLRÅDGIVNING",
      "TRANSPORT & LOGISTIK",
      "SKRÄDDARSYDDA SYSTEM",
      "WEBBPLATSER & APPAR",
      "PRAKTISKT GENOMFÖRANDE",
    ],
  },
  advisorySection: {
    title: "Vad vi levererar",
    intro:
      "Tydligt, milstolpsbaserat stöd som förenar affärsrådgivning och skräddarsydd mjukvaruutveckling.",
    services: [
      {
        number: "01",
        title: "Hotell- & Besöksnäringsrådgivning",
        description:
          "Praktisk vägledning för gästflöden, bokningsrutiner och samordning så att hotellverksamheten flyter tryggt även under hög beläggning.",
        triggers: "Passar när hög efterfrågan skapar friktion i drift eller gästkontakt.",
        focusAreas: ["Gäst- och driftsflöden", "Bokning & reception", "Kapacitetsplanering"],
      },
      {
        number: "02",
        title: "Transport- & Logistikverksamhet",
        description:
          "Struktur för transportbolag kring trafikledning, schemaläggning, kundmottagning och tydligare affärsmodeller.",
        triggers: "Passar när uppdragen ökar men planering och offertarbete tar för mycket tid.",
        focusAreas: ["Trafikledning & rutter", "Order- & bokningsflöden", "Operativ överblick"],
      },
      {
        number: "03",
        title: "Mjukvaruutveckling — System, Webbplatser & Appar",
        description:
          "Egenutvecklade digitala lösningar: affärssystem, moderna webbplatser, bokningsplattformar samt webb- och mobilappar.",
        triggers: "Passar när standardverktyg inte räcker till för ert sätt att arbeta.",
        focusAreas: ["Affärssystem & portaler", "Flerspråkiga webbplatser", "Webb- & mobilappar"],
      },
      {
        number: "04",
        title: "Erbjudande & Tillväxtrådgivning",
        description:
          "Direkt samarbete med Partner & Lead Consultant Zakaria Osman för att paketera tjänster, ta bort flaskhalsar och driva projekt i mål.",
        triggers: "Passar när ägare önskar en tydlig, lösningsorienterad partner.",
        focusAreas: ["Tjänste- & prisstruktur", "Genomförandeplaner", "Partnerstöd"],
      },
    ],
    processHeading: "Tre tydliga steg",
    processIntro: "Nära samarbete med klara milstolpar från första samtal till färdig leverans.",
    processSteps: [
      {
        stepNumber: "01",
        title: "Lyssna & Kartlägga",
        description: "Ett rakt samtal om var vardagens drift, kundflöden eller system bromsar er idag.",
      },
      {
        stepNumber: "02",
        title: "Strukturera & Bygga",
        description: "Vi utformar den operativa lösningen och bygger de system, webbplatser eller appar som krävs.",
      },
      {
        stepNumber: "03",
        title: "Lansera & Överlämna",
        description: "Vi finjusterar tillsammans med ert team tills allt fungerar sömlöst och ägs helt av er.",
      },
    ],
  },
  principal: {
    ...gvsContent.principal,
    roleTitle: "Partner & Lead Consultant",
    portraitCaption: "ZAKARIA OSMAN · PARTNER & LEAD CONSULTANT",
    headline: "Förenar verklig affärsdrift med skräddarsydd mjukvara och tydlig struktur.",
    focusStack: [
      "Hotell- & Besöksnäringsrådgivning",
      "Transport & Logistik",
      "Mjukvarusystem, Webbplatser & Appar",
    ],
    highlightedBiography: [
      { text: "Under ledning av Partner & Lead Consultant " },
      { text: "Zakaria Osman", highlighted: true },
      { text: " kombinerar GVS Consulting praktisk rådgivning inom " },
      { text: "hotellverksamhet och transportaffärer", highlighted: true },
      { text: " med egen utveckling av " },
      { text: "skräddarsydda system, webbplatser och appar", highlighted: true },
      { text: "." },
    ],
    biography: [
      "Många växande företag lever mitt emellan fysisk servicekvalitet och de digitala verktyg som krävs för att hålla ihop kunder, personal och planering.",
      "GVS Consulting stänger det glappet — genom tydlig affärsstruktur och pålitlig mjukvara anpassad efter hur verksamheten faktiskt arbetar.",
    ],
    advisoryPhilosophy:
      "Håll råden praktiska, bygg mjukvara som team verkligen gillar att använda och fokusera på tydliga resultat utan onödigt krångel.",
    resumeEntries: [
      {
        startYear: "Område",
        endYear: "Hotell",
        role: "Hotell- & Besöksnäringsrådgivning",
        organizationOrSector: "Hotell & Gästupplevelse",
        summary:
          "Samordning av reception, bokningsflöden, säsongskapacitet och tydliga arbetsrutiner för trygg gästservice.",
      },
      {
        startYear: "Område",
        endYear: "Transport",
        role: "Transport- & Logistikaffärer",
        organizationOrSector: "Flotta & Mobilitet",
        summary:
          "Uppbyggnad av trafikledning, orderintag, ruttplanering och affärsstruktur för växande transportföretag.",
      },
      {
        startYear: "Teknik",
        endYear: "Digitalt",
        role: "Mjukvaruutveckling — System, Webbplatser & Appar",
        organizationOrSector: "Digital Arkitektur",
        summary:
          "Design och utveckling av skräddarsydda affärssystem, moderna webbplatser, kundportaler samt webb- och mobilappar.",
      },
      {
        startYear: "Rådgivning",
        endYear: "Partner",
        role: "Partner & Lead Consultant — Affärsstrategi",
        organizationOrSector: "GVS Consulting · Zakaria Osman",
        summary:
          "Projektbaserad rådgivning som binder samman erbjudandestruktur, moderna arbetsflöden och tekniskt genomförande.",
      },
    ],
    disciplines: [
      "Hotellrådgivning",
      "Transport & Logistik",
      "Egna Affärssystem",
      "Webbplatser & Portaler",
      "Webb- & Mobilappar",
      "Operativ Struktur",
      "Tjänstedesign",
      "Digitala Arbetsflöden",
    ],
    methodology: {
      traditional: {
        eyebrow: "Affärstydlighet",
        title: "Operativ Rådgivning",
        items: [
          "Struktur för hotell & gästservice",
          "Planering för transport & logistik",
          "Tydliga tjänstepaket & prissättning",
          "Klara ansvarsområden i teamet",
        ],
      },
      modern: {
        eyebrow: "Teknik & Utveckling",
        title: "Mjukvara & Digitala System",
        items: [
          "Skräddarsydda drift- & bokningssystem",
          "Moderna flerspråkiga webbplatser",
          "Egna webb- & mobilapplikationer",
          "Rena integrationer & automatisering",
        ],
      },
    },
  },
  contact: {
    ...gvsContent.contact,
    headline: "Låt oss ta nästa steg tillsammans.",
    supportingCopy:
      "Berätta vad ni arbetar med — vare sig det gäller hotellverksamhet, transport, tillväxt eller ett eget system, en webbplats eller en app.",
    confidentialityLabel: "DIREKT PARTNERKONTAKT",
    sensitiveDataNotice:
      "Dela gärna en övergripande beskrivning av era mål — skicka inte lösenord, kontouppgifter eller personnummer i formuläret.",
    form: {
      ...gvsContent.contact.form,
      fullNameLabel: "Ditt namn",
      fullNamePlaceholder: "För- och efternamn",
      emailLabel: "E-postadress",
      emailPlaceholder: "namn@foretag.se",
      organizationLabel: "Företag eller projekt",
      organizationPlaceholder: "Företagsnamn eller privatperson",
      bottleneckLabel: "Hur kan vi hjälpa?",
      bottleneckPlaceholder: "Välj fokusområde",
      messageLabel: "Kort beskrivning",
      messagePlaceholder:
        "Beskriv kort er verksamhet, nuvarande utmaning eller vad ni vill utveckla...",
      privacyLabel: "Jag bekräftar integritetspolicyn för hantering av min förfrågan.",
      submitLabel: "Skicka förfrågan",
      submittingLabel: "Skickar...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle: "Hotellrådgivning · Transportaffärer · Mjukvarusystem, Webbplatser & Appar",
    legalLinks: [{ label: "Integritetspolicy", href: "/privacy" }],
  },
};

const NL_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline: "Hoteladvies · Transportbedrijf · Softwaresystemen",
    hudDescriptor: "ADVIES · OPERATIE · DIGITALE SYSTEMEN",
  },
  chapters: [
    { id: "overview", number: "01", label: "Overzicht", navLabel: "Overzicht", includeInTopNav: false },
    { id: "engagements", number: "02", label: "Oplossingen", navLabel: "Oplossingen", includeInTopNav: true },
    { id: "philosophy", number: "03", label: "Visie", navLabel: "Visie", includeInTopNav: true },
    { id: "advisory", number: "04", label: "Diensten", navLabel: "Diensten", includeInTopNav: true },
    { id: "principal", number: "05", label: "Praktijk", navLabel: "Praktijk", includeInTopNav: true },
    { id: "contact", number: "06", label: "Contact", navLabel: "Contact", includeInTopNav: true },
  ],
  hero: {
    eyebrow: "PARTNERGELEID BEDRIJFSADVIES & DIGITALE SYSTEMEN",
    headlinePrimary: "Rust in complexe operaties.",
    headlineAccent: "Software gebouwd voor groei.",
    subheadline:
      "Wij helpen ondernemers in hospitality, transport en groeiende bedrijven om dagelijkse drukte om te zetten in heldere workflows — met praktisch advies én op maat gemaakte systemen, websites en apps.",
    primaryCtaLabel: "Plan een gesprek",
    secondaryCtaLabel: "Bekijk vakgebieden",
    focusOptions: [
      {
        id: "hotel",
        label: "Hotel & Hospitality",
        detail:
          "Gastreizen, reserveringsstromen, teamplanning en servicestandaarden die moeiteloos meegroeien bij volle bezetting.",
      },
      {
        id: "transport",
        label: "Transport & Logistiek",
        detail:
          "Overzichtelijke ritplanning, commerciële helderheid en betrouwbare samenwerking tussen kantoor en chauffeurs.",
      },
      {
        id: "software",
        label: "Systemen, Websites & Apps",
        detail:
          "Maatwerk bedrijfssoftware, professionele websites en web- of mobiele applicaties gebouwd rondom uw echte processen.",
      },
    ],
    pillars: [
      { label: "Hoteladvies", detail: "Gastvrijheid & strakke uitvoering" },
      { label: "Transportbedrijf", detail: "Ritplanning & logistieke structuur" },
      { label: "Softwareontwikkeling", detail: "Eigen systemen, websites & apps" },
    ],
  },
  engagementsSection: {
    title: "Waar strategie en uitvoering samenkomen",
    intro:
      "Elk groeiend bedrijf bereikt het punt waarop losse spreadsheets en standaardtools het team vertragen. Ontdek hoe wij structuur brengen en ondersteunende software bouwen.",
    illustrativeDisclosure:
      "Representatieve praktijkgebieden die tonen hoe GVS Consulting operationeel advies verbindt met maatwerk softwareontwikkeling.",
    items: [
      {
        ...gvsContent.engagementsSection.items[0]!,
        shortLabel: "Hoteladvies",
        sector: "Hospitality & Hotels",
        category: "Hoteloperatie & Gastervaring",
        engagementType: "Projectmatig advies",
        confidentialityStatus: "PRAKTIJKFOCUS",
        headline: "Hoteloperaties ingericht voor vloeiende gaststromen en dagelijkse rust.",
        summary:
          "Ondersteuning voor hotels bij het stroomlijnen van receptie, housekeeping en reserveringen zodat de service ook bij topdrukte hoog blijft.",
        bottleneck:
          "Piekmomenten leggen vaak knelpunten bloot tussen boekingskanalen, ploegoverdrachten en leveranciers.",
        traditionalModernApproach:
          "Wij combineren beproefde hospitality-standaarden met overzichtelijke boekingsstromen en heldere digitale dashboards voor uw team.",
        deliverables: [
          "Werkstroomanalyse voor front-office en operatie",
          "Seizoensgebonden capaciteits- en roosterstructuur",
          "Directe boekings- en digitale gastcommunicatie",
          "Heldere handboeken voor hotelmanagement",
        ],
        outcome: "Een kalme, georganiseerde accommodatie waar medewerkers precies weten wat prioriteit heeft.",
      },
      {
        ...gvsContent.engagementsSection.items[1]!,
        shortLabel: "Transportbedrijf",
        sector: "Transport & Logistiek",
        category: "Planning & Commerciële Structuur",
        engagementType: "Operationeel advies",
        confidentialityStatus: "PRAKTIJKFOCUS",
        headline: "Betrouwbaar planningsritme en heldere marges voor transportbedrijven.",
        summary:
          "Structuur voor orderintake, ritplanning en communicatie tussen planning en weg zodat u meer opdrachten vol vertrouwen aanneemt.",
        bottleneck:
          "Wanneer planning afhangt van losse berichten en handmatige lijsten leidt extra klantvraag snel tot onrust en onnodige kilometers.",
        traditionalModernApproach:
          "Wij verhelderen eerst tariefstructuren en planningslogica en ondersteunen dat vervolgens met overzichtelijke digitale tools.",
        deliverables: [
          "Architectuur voor orderintake en ritplanning",
          "Heldere tarief- en servicestructuren",
          "Afstemming tussen chauffeurs, vloot en administratie",
          "Standaarden voor klantupdates",
        ],
        outcome: "Voorspelbare dagelijkse ritten, minder ad-hoc brandjes en duidelijk zicht op prestaties.",
      },
      {
        ...gvsContent.engagementsSection.items[2]!,
        shortLabel: "Systemen, Websites & Apps",
        sector: "Softwareontwikkeling",
        category: "Maatwerk Systemen, Websites & Apps",
        engagementType: "Architectuur & Bouw",
        confidentialityStatus: "PRAKTIJKFOCUS",
        headline: "Op maat gemaakte bedrijfssystemen, moderne websites en apps rond uw proces.",
        summary:
          "Volledige ontwikkeling voor bedrijven die standaard templates ontgroeien — van snelle websites tot interne portalen en mobiele applicaties.",
        bottleneck:
          "Standaardpakketten dwingen teams vaak tot omslachtig dubbel werk tussen website, klantcontact en backoffice.",
        traditionalModernApproach:
          "Wij ontwerpen software op basis van uw werkelijke bedrijfsregels met gebruiksvriendelijke schermen en duurzame code.",
        deliverables: [
          "Maatwerk interne systemen en beheerportalen",
          "Snelle meertalige websites gericht op vertrouwen",
          "Web- en mobiele apps (iOS / Android / PWA)",
          "API-koppelingen met boekingen, CRM en meldingen",
        ],
        outcome: "Samenhangende digitale middelen die elke week uren besparen.",
      },
      {
        ...gvsContent.engagementsSection.items[3]!,
        shortLabel: "Groeiadvies",
        sector: "Strategie & Operatie",
        category: "Aanbodarchitectuur & Uitvoering",
        engagementType: "Mijlpaaladvies",
        confidentialityStatus: "PRAKTIJKFOCUS",
        headline: "Duidelijke commerciële focus wanneer de marktvraag sneller groeit dan de structuur.",
        summary:
          "Partnerbegeleiding bij het helder verpakken van diensten, stroomlijnen van klantacceptatie en verbinden van strategie aan uitvoering.",
        bottleneck:
          "Losse maatwerkafspraken en informele gewoontes maken delegeren en opschalen lastig.",
        traditionalModernApproach:
          "Direct commercieel inzicht gecombineerd met moderne digitale aanvraag- en opvolgflows — zonder doorlopende retainers.",
        deliverables: [
          "Heldere structuur voor dienstenpakketten",
          "Gestroomlijnde klantaanvraag en onboarding",
          "Praktische 90-dagen roadmap voor team en techniek",
          "Directe begeleiding bij belangrijke beslissingen",
        ],
        outcome: "Een concreet plan dat eigenaars en teams direct zelfstandig kunnen uitvoeren.",
      },
    ],
  },
  philosophySection: {
    title: "Onze aanpak",
    statements: [
      { id: "fundamentals", lead: "Markten veranderen snel.", emphasis: "Sterke operaties blijven." },
      { id: "scale", lead: "Grote klantvraag hoort uw team niet te breken —", emphasis: "goede structuur laat u meegroeien." },
      { id: "software", lead: "Advies bepaalt de koers.", emphasis: "Eigen systemen, websites en apps voeren het uit." },
      { id: "purpose", lead: "Geen eindeloze abonnementen.", emphasis: "Wij bouwen door tot uw route staat." },
    ],
    marqueeItems: [
      "HOTEL & HOSPITALITY ADVIES",
      "TRANSPORT & LOGISTIEK",
      "MAATWERK SOFTWARESYSTEMEN",
      "MODERNE WEBSITES & APPS",
      "PRAKTISCHE UITVOERING",
    ],
  },
  advisorySection: {
    title: "Wat wij leveren",
    intro:
      "Heldere, projectmatige ondersteuning die bedrijfsadvies verbindt met maatwerk softwareontwikkeling.",
    services: [
      {
        number: "01",
        title: "Hotel & Hospitality Advies",
        description:
          "Praktische begeleiding om gaststromen, reserveringsoverzicht en dagelijkse coördinatie soepel te laten draaien bij hoge bezetting.",
        triggers: "Ideaal wanneer seizoensdrukte wrijving geeft in uitvoering of gastencommunicatie.",
        focusAreas: ["Werkstromen & gastreis", "Reservering & front-office", "Capaciteitsplanning"],
      },
      {
        number: "02",
        title: "Transport & Logistiek",
        description:
          "Heldere structuur voor transportondernemingen op het gebied van ritplanning, orderintake en commerciële overzichtelijkheid.",
        triggers: "Ideaal wanneer er veel aanvraag is maar planning en coördinatie handmatig voelen.",
        focusAreas: ["Ritplanning & dispatch", "Klantopdrachten & offertes", "Operationeel zicht"],
      },
      {
        number: "03",
        title: "Softwareontwikkeling — Systemen, Websites & Apps",
        description:
          "Digitale maatwerkoplossingen in eigen beheer ontwikkeld: bedrijfssystemen, moderne websites, boekingsportalen en web- of mobiele apps.",
        triggers: "Ideaal wanneer standaardoplossingen tekortschieten voor uw bedrijfsvoering.",
        focusAreas: ["Bedrijfssystemen & portalen", "Meertalige websites", "Web- & mobiele apps"],
      },
      {
        number: "04",
        title: "Groei & Aanbodarchitectuur",
        description:
          "Directe samenwerking met Partner & Lead Consultant Zakaria Osman om diensten helder te positioneren en knelpunten op te lossen.",
        triggers: "Ideaal voor ondernemers die een betrokken, pragmatische sparringpartner zoeken.",
        focusAreas: ["Diensten- & prijsopbouw", "Uitvoeringsroadmaps", "Partneradvies"],
      },
    ],
    processHeading: "Drie duidelijke stappen",
    processIntro: "Toegankelijke samenwerking met vaste mijlpalen van kennismaking tot oplevering.",
    processSteps: [
      {
        stepNumber: "01",
        title: "Luisteren & In kaart brengen",
        description: "Een open gesprek over waar processen, klantervaring of software vandaag vertragen.",
      },
      {
        stepNumber: "02",
        title: "Ontwerpen & Bouwen",
        description: "Wij richten de operationele oplossing in en bouwen de systemen, website of app die daarbij past.",
      },
      {
        stepNumber: "03",
        title: "Livegang & Overdracht",
        description: "Wij verfijnen samen met uw team totdat alles prettig werkt en volledig van u is.",
      },
    ],
  },
  principal: {
    ...gvsContent.principal,
    roleTitle: "Partner & Lead Consultant",
    portraitCaption: "ZAKARIA OSMAN · PARTNER & LEAD CONSULTANT",
    headline: "Praktische bedrijfsvoering verbonden met maatwerk software en heldere structuur.",
    focusStack: [
      "Hotel & Hospitality Advies",
      "Transportbedrijf & Logistiek",
      "Softwaresystemen, Websites & Apps",
    ],
    highlightedBiography: [
      { text: "Onder leiding van Partner & Lead Consultant " },
      { text: "Zakaria Osman", highlighted: true },
      { text: " combineert GVS Consulting praktisch advies binnen " },
      { text: "hoteloperaties en transportbedrijven", highlighted: true },
      { text: " met eigen ontwikkeling van " },
      { text: "maatwerksystemen, websites en applicaties", highlighted: true },
      { text: "." },
    ],
    biography: [
      "Veel groeiende bedrijven balanceren tussen hoogwaardige dienstverlening op de werkvloer en de digitale systemen die klanten en teams verbinden.",
      "GVS Consulting slaat precies die brug — met helder operationeel advies en betrouwbare software gebouwd rondom uw dagelijkse praktijk.",
    ],
    advisoryPhilosophy:
      "Houd oplossingen werkbaar, bouw software waar teams graag mee werken en focus op blijvende duidelijkheid.",
    resumeEntries: [
      {
        startYear: "Praktijk",
        endYear: "Hotels",
        role: "Hotel & Hospitality Advies",
        organizationOrSector: "Hospitality & Gastoperatie",
        summary:
          "Stroomlijning van front-office, reserveringsstromen, seizoenscapaciteit en heldere werkafspraken voor gastgerichte hotels.",
      },
      {
        startYear: "Praktijk",
        endYear: "Transport",
        role: "Transport & Logistiek Advies",
        organizationOrSector: "Vloot & Mobiliteit",
        summary:
          "Inrichting van dispatch, klantacceptatie, ritplanning en heldere operationele structuur voor transportbedrijven.",
      },
      {
        startYear: "Techniek",
        endYear: "Digitaal",
        role: "Softwareontwikkeling — Systemen, Websites & Apps",
        organizationOrSector: "Maatwerk Softwarearchitectuur",
        summary:
          "Ontwerp en bouw van interne bedrijfssystemen, moderne websites, klantportalen en web- of mobiele applicaties.",
      },
      {
        startYear: "Advies",
        endYear: "Partner",
        role: "Partner & Lead Consultant — Bedrijfsstrategie",
        organizationOrSector: "GVS Consulting · Zakaria Osman",
        summary:
          "Projectgericht advies dat aanbodstructuur, moderne processen en digitale uitvoering samenbrengt tot resultaat.",
      },
    ],
    disciplines: [
      "Hotel & Hospitality Advies",
      "Transport & Logistiek",
      "Maatwerk Bedrijfssystemen",
      "Websites & Portalen",
      "Web- & Mobiele Apps",
      "Operationele Structuur",
      "Dienstenontwerp",
      "Digitale Workflows",
    ],
    methodology: {
      traditional: {
        eyebrow: "Bedrijfskunde",
        title: "Operationeel Advies",
        items: [
          "Structuur voor hotels & gastenservice",
          "Transportplanning & logistieke workflows",
          "Helder diensten- & prijsaanbod",
          "Duidelijke taakverdeling in teams",
        ],
      },
      modern: {
        eyebrow: "Techniek & Bouw",
        title: "Software & Digitale Systemen",
        items: [
          "Maatwerk beheer- & boekingssystemen",
          "Moderna meertalige websites",
          "Eigen web- & mobiele applicaties",
          "Betrouwbare koppelingen & automatisering",
        ],
      },
    },
  },
  contact: {
    ...gvsContent.contact,
    headline: "Laten we samen bouwen aan uw volgende stap.",
    supportingCopy:
      "Vertel waar uw bedrijf voor staat — of het nu gaat om hoteladvies, transport, groei of een maatwerksysteem, website of app.",
    confidentialityLabel: "DIRECT PARTNERCONTACT",
    sensitiveDataNotice:
      "Deel een algemeen overzicht van uw vraag of project; stuur geen wachtwoorden, bankgegevens of identiteitsnummers mee.",
    form: {
      ...gvsContent.contact.form,
      fullNameLabel: "Uw naam",
      fullNamePlaceholder: "Volledige naam",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@bedrijf.nl",
      organizationLabel: "Bedrijf of project",
      organizationPlaceholder: "Bedrijfsnaam of particulier",
      bottleneckLabel: "Waarmee kunnen wij helpen?",
      bottleneckPlaceholder: "Kies onderwerp",
      messageLabel: "Korte toelichting",
      messagePlaceholder:
        "Beschrijf kort uw bedrijf, huidige uitdaging of wat u wilt laten bouwen...",
      privacyLabel: "Ik ga akkoord met de Privacyverklaring voor mijn aanvraag.",
      submitLabel: "Verstuur aanvraag",
      submittingLabel: "Verzenden...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle: "Hoteladvies · Transportbedrijf · Softwaresystemen, Websites & Apps",
    legalLinks: [{ label: "Privacyverklaring", href: "/privacy" }],
  },
};

const AR_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline: "استشارات الفنادق · أعمال النقل · الأنظمة والبرمجيات",
    hudDescriptor: "استشارات أعمال · تشغيل · حلول برمجية",
  },
  chapters: [
    { id: "overview", number: "01", label: "نظرة عامة", navLabel: "نظرة عامة", includeInTopNav: false },
    { id: "engagements", number: "02", label: "الحلول", navLabel: "الحلول", includeInTopNav: true },
    { id: "philosophy", number: "03", label: "المنهجية", navLabel: "المنهجية", includeInTopNav: true },
    { id: "advisory", number: "04", label: "الخدمات", navLabel: "الخدمات", includeInTopNav: true },
    { id: "principal", number: "05", label: "الممارسة", navLabel: "الممارسة", includeInTopNav: true },
    { id: "contact", number: "06", label: "تواصل معنا", navLabel: "تواصل معنا", includeInTopNav: true },
  ],
  hero: {
    eyebrow: "استشارات أعمال بقيادة الشريك وحلول برمجية متكاملة",
    headlinePrimary: "وضوحٌ في إدارة العمليات.",
    headlineAccent: "وبرمجياتٌ تُبنى لتنمو.",
    subheadline:
      "نساعد الشركات الطموحة في قطاعات الفنادق والنقل والأعمال التجارية على تحويل تعقيد التشغيل اليومي إلى مسارات عمل واضحة — عبر استشارات عملية مدعومة بأنظمة ومواقع وتطبيقات مصممة خصيصاً لكم.",
    primaryCtaLabel: "ابدأ محادثة معنا",
    secondaryCtaLabel: "استكشف مجالات العمل",
    focusOptions: [
      {
        id: "hotel",
        label: "استشارات الفنادق والضيافة",
        detail:
          "تنظيم تجربة الضيف وتدفق الحجوزات وتنسيق الفرق الفندقية للحفاظ على جودة الخدمة في أوقات الذروة.",
      },
      {
        id: "transport",
        label: "أعمال النقل واللوجستيات",
        detail:
          "تنظيم التشغيل وتوزيع الرحلات وبناء هياكل تجارية واضحة ترفع الموثوقية وتدعم توسع الأسطول.",
      },
      {
        id: "software",
        label: "الأنظمة والمواقع والتطبيقات",
        detail:
          "تطوير أنظمة داخلية مخصصة، ومواقع إلكترونية حديثة، وتطبيقات ويب وهواتف ذكية تواكب طريقة عملك بدقة.",
      },
    ],
    pillars: [
      { label: "استشارات الفنادق", detail: "تنظيم الضيافة والتشغيل اليومي" },
      { label: "أعمال النقل", detail: "تنسيق الرحلات وكفاءة اللوجستيات" },
      { label: "تطوير البرمجيات", detail: "أنظمة مخصصة ومواقع وتطبيقات" },
    ],
  },
  engagementsSection: {
    title: "حيث تلتقي الاستراتيجية بالتنفيذ",
    intro:
      "يصل كل مشروع ناجح إلى مرحلة تعيق فيها الجداول المتفرقة والأدوات التقليدية انطلاقة الفريق. اختر مجالاً أدناه لاستعراض كيفية تنظيمنا للعمليات وبناء الأنظمة الداعمة لها.",
    illustrativeDisclosure:
      "نماذج توضيحية لمجالات الممارسة تبيّن كيف تجمع GVS Consulting بين تنظيم الأعمال وتطوير البرمجيات المخصصة.",
    items: [
      {
        ...gvsContent.engagementsSection.items[0]!,
        shortLabel: "استشارات الفنادق",
        sector: "الفنادق والضيافة",
        category: "تشغيل الفنادق وتجربة الضيوف",
        engagementType: "استشارات قائمة على المشاريع",
        confidentialityStatus: "مجال ممارسة",
        headline: "عمليات فندقية منظمة تضمن سلاسة استقبال الضيوف وثبات الجودة.",
        summary:
          "مرافقة المنشآت الفندقية في ترتيب مهام الاستقبال والإشراف الداخلي والحجوزات للحفاظ على خدمة متميزة حتى عند اكتمال الإشغال.",
        bottleneck:
          "غالباً ما يكشف ارتفاع الطلب عن فجوات بين قنوات الحجز وتسليم الورديات وتنسيق الموردين.",
        traditionalModernApproach:
          "نجمع بين أصول الضيافة الرفيعة ووضوح المسؤوليات مع تنظيم الحجوزات ولوحات متابعة رقمية مبسطة لفريق الفندق.",
        deliverables: [
          "خريطة سير العمل للاستقبال والعمليات الفندقية",
          "نموذج لتنظيم الطاقة التشغيلية والورديات الموسمية",
          "مسارات الحجز المباشر والتواصل الرقمي مع الضيوف",
          "أدلة تشغيل واضحة لإدارة الفندق",
        ],
        outcome: "بيئة عمل أكثر هدوءاً وتنظيماً، وفريق يعرف أولوياته بدقة، وتجربة ضيافة متكاملة.",
      },
      {
        ...gvsContent.engagementsSection.items[1]!,
        shortLabel: "أعمال النقل",
        sector: "النقل والخدمات اللوجستية",
        category: "تنسيق الأسطول والهيكل التجاري",
        engagementType: "استشارات تشغيلية",
        confidentialityStatus: "مجال ممارسة",
        headline: "إيقاع تشغيل موثوق ووضوح أكبر في التكاليف وهوامش أعمال النقل.",
        summary:
          "هيكلة استقبال الطلبات وجدولة الرحلات والتواصل بين المكتب والسائقين لاستيعاب عقود أكبر بثقة.",
        bottleneck:
          "الاعتماد على الرسائل المبعثرة والجداول اليدوية يحول نمو الطلب إلى تأخير وضغط تشغيلي.",
        traditionalModernApproach:
          "نُصلح منطق التسعير والجدولة أولاً ثم ندعمه بأدوات تشغيلية واضحة تربط التوزيع بالفوترة.",
        deliverables: [
          "هيكلية استقبال الطلبات وجدولة التوزيع",
          "بناء قوائم أسعار ومستويات خدمة واضحة",
          "مسار تقارير متكامل بين السائقين والإدارة",
          "معايير واضحة لتحديثات العملاء",
        ],
        outcome: "جدولة يومية مستقرة، وتقليل الاختناقات التشغيلية، ورؤية أوضح للإدارة.",
      },
      {
        ...gvsContent.engagementsSection.items[2]!,
        shortLabel: "الأنظمة والمواقع والتطبيقات",
        sector: "تطوير البرمجيات",
        category: "الأنظمة والمواقع والتطبيقات المخصصة",
        engagementType: "هندسة وبناء",
        confidentialityStatus: "مجال ممارسة",
        headline: "أنظمة أعمال مخصصة، ومواقع حديثة، وتطبيقات مصممة حول سير عملك.",
        summary:
          "تطوير برمجي متكامل للشركات التي تجاوزت القوالب الجاهزة — من المواقع الاحترافية إلى المنصات الداخلية وتطبيقات الهواتف.",
        bottleneck:
          "البرامج الجاهزة تفرض أحياناً قيوداً تعيق العمل الفعلي وتخلق تكراراً في إدخال البيانات بين الموقع والعمليات.",
        traditionalModernApproach:
          "نصمم البرمجيات وفق قواعد عملك الحقيقية بواجهات سريعة وواضحة وكود مستقر يسهل صيانته وتطويره.",
        deliverables: [
          "أنظمة تشغيلية وبوابات إدارة داخلية مخصصة",
          "مواقع إلكترونية سريعة ومتعددة اللغات",
          "تطبيقات ويب وهواتف ذكية مخصصة للاحتياج",
          "ربط برمجي مع أنظمة الحجز وإدارة العملاء",
        ],
        outcome: "بنية رقمية مترابطة توفر ساعات العمل الأسبوعية وتعكس احترافية شركتك.",
      },
      {
        ...gvsContent.engagementsSection.items[3]!,
        shortLabel: "استشارات النمو",
        sector: "الاستراتيجية والعمليات",
        category: "هيكلة العروض والتنفيذ",
        engagementType: "استشارات مرحلية",
        confidentialityStatus: "مجال ممارسة",
        headline: "توجيه تجاري عملي وخطط تنفيذ واضحة عندما يسبق الطلب جاهزية البنية.",
        summary:
          "دعم مباشر من الشريك لتوضيح باقات الخدمات وتنظيم استقبال العملاء وربط التخطيط الاستراتيجي بالتنفيذ اليومي.",
        bottleneck:
          "الاتفاقيات الفردية المتفرقة والإجراءات غير المكتوبة تصعّب التفويض والتسعير المنتظم والتوسع.",
        traditionalModernApproach:
          "تفكير تجاري مباشر مقترن بمسارات استقبال ومتابعة رقمية حديثة دون عقود استشارية مفتوحة بلا نهاية.",
        deliverables: [
          "خطة لهيكلة الخدمات وتسعيرها بوضوح",
          "مسار منظم لاستقبال العملاء وبدء المشاريع",
          "خارطة طريق عملية لـ 90 يوماً للعمليات والتقنية",
          "دعم مباشر في اتخاذ القرارات المحورية",
        ],
        outcome: "مسار عمل عملي قابل للتنفيذ الفوري بملكية كاملة لفريقك.",
      },
    ],
  },
  philosophySection: {
    title: "منهجنا في العمل",
    statements: [
      { id: "fundamentals", lead: "تتغير الأسواق بسرعة.", emphasis: "والعمليات المنظمة تدوم." },
      { id: "scale", lead: "كثرة العملاء لا ينبغي أن تربك فريقك —", emphasis: "البنية الصحيحة تحوّلها إلى نمو." },
      { id: "software", lead: "الاستشارة تحدد الاتجاه.", emphasis: "والأنظمة والمواقع والتطبيقات تنفذه." },
      { id: "purpose", lead: "لا نبيع التزامات مفتوحة بلا هدف.", emphasis: "نعمل معك حتى تتضح الطريق وتكتمل." },
    ],
    marqueeItems: [
      "استشارات الفنادق والضيافة",
      "أعمال النقل واللوجستيات",
      "أنظمة برمجية مخصصة",
      "مواقع إلكترونية وتطبيقات",
      "تنفيذ عملي متكامل",
    ],
  },
  advisorySection: {
    title: "ما نقدمه لك",
    intro:
      "دعم واضح ومحدد المراحل يجمع بين استشارات الأعمال التشغيلية وتطوير البرمجيات المخصصة.",
    services: [
      {
        number: "01",
        title: "استشارات الفنادق والضيافة",
        description:
          "مرافقة عملية لترتيب مسارات الضيوف والحجوزات والتنسيق بين الأقسام بما يضمن ثبات الخدمة وسلاسة التشغيل.",
        triggers: "مناسب عندما يؤدي ارتفاع الإشغال إلى ضغط في التنسيق أو تجربة الضيف.",
        focusAreas: ["سير العمل وتجربة الضيف", "تنظيم الاستقبال والحجوزات", "تخطيط الطاقة التشغيلية"],
      },
      {
        number: "02",
        title: "أعمال النقل واللوجستيات",
        description:
          "هيكلة عملية لشركات النقل تشمل تنظيم التوزيع وجدولة الرحلات واستقبال الطلبات ووضوح النموذج التجاري.",
        triggers: "مناسب عندما يكون الطلب قوياً لكن الجدولة والتنسيق يعتمدان على جهد يدوي كبير.",
        focusAreas: ["التوزيع وتخطيط المسارات", "تدفق طلبات العملاء", "الوضوح التشغيلي"],
      },
      {
        number: "03",
        title: "تطوير البرمجيات — الأنظمة والمواقع والتطبيقات",
        description:
          "بناء حلول رقمية مصممة خصيصاً لعملك: لوحات تشغيل وإدارة، ومواقع إلكترونية حديثة، ومنصات حجز، وتطبيقات ويب وهواتف ذكية.",
        triggers: "مناسب عندما لا تلبي البرامج الجاهزة طبيعة عملك أو تحتاج لحضور رقمي متطور.",
        focusAreas: ["أنظمة الأعمال والبوابات", "مواقع حديثة متعددة اللغات", "تطبيقات الويب والهواتف"],
      },
      {
        number: "04",
        title: "هيكلة العروض واستشارات النمو",
        description:
          "عمل مباشر مع الشريك والمستشار الرئيسي زكريا عثمان لتوضيح الخدمات ومعالجة الاختناقات وتحويل الرؤية إلى خطوات عملية.",
        triggers: "مناسب لأصحاب الأعمال الباحثين عن شريك عملي يجمع بين الفهم التجاري والتقني.",
        focusAreas: ["هيكلة الخدمات والأسعار", "خرائط تنفيذ واضحة", "دعم قيادي مباشر"],
      },
    ],
    processHeading: "ثلاث خطوات واضحة",
    processIntro: "تعاون مرن وقريب بمعالم واضحة من أول حوار وحتى تسليم المشروع.",
    processSteps: [
      {
        stepNumber: "01",
        title: "الاستماع والفهم",
        description: "حوار صريح لتحديد مواضع البطء في التشغيل أو خدمة العملاء أو الأدوات الحالية.",
      },
      {
        stepNumber: "02",
        title: "الهيكلة والبناء",
        description: "نصمم الحل التشغيلي ونبني الأنظمة أو الموقع أو التطبيق الذي يدعمه بكفاءة.",
      },
      {
        stepNumber: "03",
        title: "الإطلاق والتسليم",
        description: "نتابع التطبيق مع فريقك حتى يعمل كل شيء بسلاسة ويبقى بالكامل تحت ملكيتك.",
      },
    ],
  },
  principal: {
    ...gvsContent.principal,
    roleTitle: "الشريك والمستشار الرئيسي",
    portraitCaption: "زكريا عثمان · الشريك والمستشار الرئيسي",
    headline: "ربط واقع الأعمال التشغيلية بالبرمجيات المخصصة والهيكلة الاستراتيجية الواضحة.",
    focusStack: [
      "استشارات الفنادق والضيافة",
      "أعمال النقل واللوجستيات",
      "الأنظمة والمواقع والتطبيقات",
    ],
    highlightedBiography: [
      { text: "بقيادة الشريك والمستشار الرئيسي " },
      { text: "زكريا عثمان", highlighted: true },
      { text: "، تجمع GVS Consulting بين الاستشارات العملية في " },
      { text: "إدارة الفنادق وأعمال النقل", highlighted: true },
      { text: " وبين تطوير " },
      { text: "الأنظمة والمواقع والتطبيقات المخصصة", highlighted: true },
      { text: "." },
    ],
    biography: [
      "تعمل العديد من الشركات المتنامية بين مسارين متوازيين: جودة الخدمة الميدانية على الأرض، والأنظمة الرقمية اللازمة لتنسيق العملاء والفرق والتنفيذ اليومي.",
      "تقوم GVS Consulting بردم هذه الفجوة مباشرة — عبر تنظيم العمليات التجارية وبناء أدوات برمجية موثوقة تواكب طبيعة العمل الفعلية.",
    ],
    advisoryPhilosophy:
      "تقديم حلول عملية قابلة للتطبيق، وبناء برمجيات سهلة ومحببة للاستخدام اليومي، والتركيز على الوضوح الحقيقي بعيداً عن التعقيد.",
    resumeEntries: [
      {
        startYear: "الممارسة",
        endYear: "الفنادق",
        role: "استشارات الفنادق والضيافة",
        organizationOrSector: "تشغيل المنشآت وتجربة الضيوف",
        summary:
          "تنظيم عمليات الاستقبال والحجوزات والطاقة الموسمية ومسارات العمل الفندقية لضمان خدمة مريحة ومنضبطة.",
      },
      {
        startYear: "الممارسة",
        endYear: "النقل",
        role: "أعمال النقل والخدمات اللوجستية",
        organizationOrSector: "الأسطول والتنقل التجاري",
        summary:
          "تطوير آليات استقبال الطلبات وتنظيم التوزيع وجدولة المسارات وبناء وضوح تشغيلي لشركات النقل.",
      },
      {
        startYear: "الهندسة",
        endYear: "البرمجيات",
        role: "تطوير البرمجيات — الأنظمة والمواقع والتطبيقات",
        organizationOrSector: "البنية الرقمية المخصصة",
        summary:
          "تصميم وتطوير أنظمة تشغيلية مخصصة، ومواقع إلكترونية حديثة متعددة اللغات، وبوابات عملاء، وتطبيقات ويب وهواتف ذكية.",
      },
      {
        startYear: "الاستشارات",
        endYear: "الشريك",
        role: "الشريك والمستشار الرئيسي — استراتيجية الأعمال",
        organizationOrSector: "GVS Consulting · زكريا عثمان",
        summary:
          "استشارات قائمة على المشاريع تجمع بين هيكلة العروض وسير العمل الحديث والتنفيذ التقني حتى تحقيق الأهداف.",
      },
    ],
    disciplines: [
      "استشارات الفنادق والضيافة",
      "تشغيل النقل واللوجستيات",
      "أنظمة برمجية مخصصة",
      "المواقع الإلكترونية والبوابات",
      "تطبيقات الويب والهواتف",
      "الهيكلة التشغيلية",
      "تصميم باقات الخدمات",
      "تكامل مسارات العمل الرقمية",
    ],
    methodology: {
      traditional: {
        eyebrow: "وضوح الأعمال",
        title: "الاستشارات التشغيلية",
        items: [
          "هيكلة عمليات الفنادق وتجربة الضيوف",
          "تنظيم مسارات النقل والتوزيع",
          "تصميم واضح للخدمات والتسعير",
          "تحديد المسؤوليات وآليات التسليم",
        ],
      },
      modern: {
        eyebrow: "التقنية والبناء",
        title: "البرمجيات والأنظمة الرقمية",
        items: [
          "أنظمة تشغيل وحجوزات مخصصة",
          "مواقع إلكترونية حديثة ومتعددة اللغات",
          "تطبيقات ويب وهواتف ذكية مخصصة",
          "أتمتة وربط برمجي موثوق",
        ],
      },
    },
  },
  contact: {
    ...gvsContent.contact,
    headline: "لنبدأ بناء خطوتك القادمة معاً.",
    supportingCopy:
      "شاركنا التحدي أو المشروع الذي تعمل عليه — سواء في قطاع الفنادق أو النقل أو تطوير نظام أو موقع أو تطبيق خاص بك.",
    confidentialityLabel: "تواصل مباشر مع الشريك",
    sensitiveDataNotice:
      "يرجى مشاركة نظرة عامة حول المشروع وتجنب إرسال كلمات المرور أو البيانات المالية أو أرقام الهوية عبر نموذج التواصل.",
    form: {
      ...gvsContent.contact.form,
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "الاسم الأول واسم العائلة",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "name@company.com",
      organizationLabel: "الشركة أو المشروع",
      organizationPlaceholder: "اسم الشركة أو عميل خاص",
      bottleneckLabel: "كيف يمكننا مساعدتك؟",
      bottleneckPlaceholder: "اختر مجال الاهتمام",
      messageLabel: "ملخص المشروع",
      messagePlaceholder:
        "اكتب نبذة مختصرة عن نشاطك التجاري أو التحدي الحالي أو النظام الذي ترغب في بنائه...",
      privacyLabel: "أوافق على سياسة الخصوصية الخاصة بمعالجة استفساري.",
      submitLabel: "إرسال الاستفسار",
      submittingLabel: "جارٍ الإرسال...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle: "استشارات الفنادق · أعمال النقل · تطوير الأنظمة والمواقع والتطبيقات",
    legalLinks: [{ label: "سياسة الخصوصية", href: "/privacy" }],
  },
};

export const LOCALIZED_CONTENT: Record<Locale, GvsContent> = {
  en: gvsContent,
  sv: SV_CONTENT,
  nl: NL_CONTENT,
  ar: AR_CONTENT,
};

export const LOCALIZED_UI: Record<Locale, GvsUiStrings> = {
  en: EN_UI,
  sv: {
    navCta: "Kontakta oss",
    openMenuLabel: "Öppna navigeringsmeny",
    closeMenuLabel: "Stäng navigeringsmeny",
    languageLabel: "Språk",
    drawer: {
      closeButton: "Stäng",
      viewCaseStudy: "Utforska område",
      theBottleneck: "Utmaningen",
      approach: "Hur vi löser det",
      deliverables: "Typiska leveranser",
      outcome: "Praktiskt resultat",
      metricsLabel: "Resultat",
      previousCase: "Föregående",
      nextCase: "Nästa område",
      discussSimilar: "Diskutera detta område",
    },
    principal: {
      leadershipBadge: "Partner & Lead Consultant",
      resumeHeading: "Verksamhets- & Kompetensprofil",
      disciplinesHeading: "Kärnområden",
      approachHeading: "Kombinerade styrkor",
      inquireWithPrincipal: "Kontakta Zakaria Osman",
    },
    formFeedback: {
      validationHeader: "Vänligen kontrollera markerade fält:",
      requiredError: "Fyll i alla obligatoriska fält.",
      nameError: "Ange ditt namn (minst 2 tecken).",
      emailError: "Ange en giltig e-postadress.",
      orgError: "Ange företagsnamn eller 'Privatperson'.",
      bottleneckError: "Välj hur vi kan hjälpa till.",
      messageError: "Skriv en kort beskrivning (minst 20 tecken).",
      privacyError: "Bekräfta integritetspolicyn innan du skickar.",
      notConfiguredTitle: "Direktmejl ännu inte aktiverat",
      notConfiguredBody:
        "Din förfrågan validerades korrekt, men automatisk e-postleverans inväntar SMTP-konfiguration från ägaren.",
      successTitle: "Förfrågan mottagen",
      successBody: "Tack för ditt meddelande. Zakaria Osman återkommer inom kort.",
      duplicateTitle: "Redan skickat",
      duplicateBody:
        "Ditt meddelande har redan tagits emot. Vänta en stund innan du skickar igen.",
      errorTitle: "Kunde inte skicka",
      errorFallback: "Ett fel uppstod. Försök igen om en stund.",
      sendAnother: "Skicka ett nytt meddelande",
      retry: "Försök igen",
      privacyLinkText: "Integritetspolicy",
    },
    footer: {
      navigationTitle: "Utforska",
      languagesTitle: "Språk",
      backToTop: "Tillbaka upp",
      rightsReserved: "Alla rättigheter förbehållna.",
    },
    privacyPage: {
      backHome: "Tillbaka till GVS Consulting",
      eyebrow: "INTEGRITETSPOLICY",
      title: "Integritet & Hantering av förfrågningar",
      subtitle: "Hur GVS Consulting hanterar uppgifter som skickas via kontaktformuläret.",
      sections: [
        {
          heading: "1. Uppgifter vi tar emot",
          paragraphs: [
            "Vi samlar endast in den information du själv fyller i formuläret: namn, e-postadress, företag, ämne och projektbeskrivning.",
          ],
        },
        {
          heading: "2. Hur uppgifterna används",
          paragraphs: [
            "Informationen används uteslutande för att besvara din förfrågan och bedöma hur vi kan hjälpa er verksamhet.",
          ],
        },
        {
          heading: "3. Säkerhet & Skydd",
          paragraphs: [
            "Alla fält kontrolleras på servern, skyddas mot skräppost och överförs krypterat via HTTPS. Skicka aldrig känsliga lösenord eller kontouppgifter via formuläret.",
          ],
        },
      ],
    },
  },
  nl: {
    navCta: "Neem contact op",
    openMenuLabel: "Navigatiemenu openen",
    closeMenuLabel: "Navigatiemenu sluiten",
    languageLabel: "Taal",
    drawer: {
      closeButton: "Sluiten",
      viewCaseStudy: "Bekijk aanpak",
      theBottleneck: "De uitdaging",
      approach: "Onze werkwijze",
      deliverables: "Concreet resultaat",
      outcome: "Praktische opbrengst",
      metricsLabel: "Resultaten",
      previousCase: "Vorige",
      nextCase: "Volgende focus",
      discussSimilar: "Bespreek dit onderwerp",
    },
    principal: {
      leadershipBadge: "Partner & Lead Consultant",
      resumeHeading: "Praktijk- & Ervaringsprofiel",
      disciplinesHeading: "Kerngebieden",
      approachHeading: "Gecombineerde expertise",
      inquireWithPrincipal: "Spreek met Zakaria Osman",
    },
    formFeedback: {
      validationHeader: "Controleer de gemarkeerde velden:",
      requiredError: "Vul alle verplichte velden in.",
      nameError: "Vul uw naam in (minimaal 2 tekens).",
      emailError: "Vul een geldig e-mailadres in.",
      orgError: "Vul uw bedrijfsnaam of 'Particulier' in.",
      bottleneckError: "Selecteer waarmee wij kunnen helpen.",
      messageError: "Geef een korte toelichting van minimaal 20 tekens.",
      privacyError: "Ga akkoord met de privacyverklaring voordat u verzendt.",
      notConfiguredTitle: "E-mailverzending nog niet geconfigureerd",
      notConfiguredBody:
        "Uw aanvraag is gecontroleerd, maar live e-mailaflevering wacht op SMTP-instellingen door de eigenaar.",
      successTitle: "Aanvraag ontvangen",
      successBody: "Bedankt voor uw bericht. Zakaria Osman neemt spoedig contact met u op.",
      duplicateTitle: "Al verzonden",
      duplicateBody: "Uw bericht is al ontvangen. Wacht even voordat u nogmaals verzendt.",
      errorTitle: "Verzenden mislukt",
      errorFallback: "Het bericht kon nu niet worden verzonden. Probeer het later opnieuw.",
      sendAnother: "Nog een bericht sturen",
      retry: "Opnieuw proberen",
      privacyLinkText: "Privacyverklaring",
    },
    footer: {
      navigationTitle: "Navigatie",
      languagesTitle: "Talen",
      backToTop: "Terug naar boven",
      rightsReserved: "Alle rechten voorbehouden.",
    },
    privacyPage: {
      backHome: "Terug naar GVS Consulting",
      eyebrow: "PRIVACYVERKLARING",
      title: "Privacy & Verwerking van aanvragen",
      subtitle: "Hoe GVS Consulting omgaat met berichten via het contactformulier.",
      sections: [
        {
          heading: "1. Welke gegevens wij verwerken",
          paragraphs: [
            "Wij ontvangen uitsluitend de gegevens die u zelf invult: naam, e-mailadres, organisatie, onderwerp en toelichting.",
          ],
        },
        {
          heading: "2. Doel van de verwerking",
          paragraphs: [
            "Uw gegevens worden alleen gebruikt om uw vraag te beantwoorden en de mogelijkheden voor samenwerking te bespreken.",
          ],
        },
        {
          heading: "3. Beveiliging",
          paragraphs: [
            "Invoer wordt server-side gevalideerd, beschermd tegen misbruik en versleuteld verzonden via HTTPS. Deel geen wachtwoorden of betaalgegevens.",
          ],
        },
      ],
    },
  },
  ar: {
    navCta: "تواصل معنا",
    openMenuLabel: "فتح قائمة التنقل",
    closeMenuLabel: "إغلاق قائمة التنقل",
    languageLabel: "اللغة",
    drawer: {
      closeButton: "إغلاق",
      viewCaseStudy: "استعراض المجال",
      theBottleneck: "التحدي",
      approach: "منهجية الحل",
      deliverables: "المخرجات الأساسية",
      outcome: "النتيجة العملية",
      metricsLabel: "المؤشرات",
      previousCase: "السابق",
      nextCase: "المجال التالي",
      discussSimilar: "ناقش هذا المجال",
    },
    principal: {
      leadershipBadge: "الشريك والمستشار الرئيسي",
      resumeHeading: "ملف الممارسة والقدرات",
      disciplinesHeading: "مجالات الممارسة الأساسية",
      approachHeading: "تكامل الخبرات",
      inquireWithPrincipal: "تواصل مع زكريا عثمان",
    },
    formFeedback: {
      validationHeader: "يرجى مراجعة الحقول الموضحة:",
      requiredError: "يرجى إكمال جميع الحقول المطلوبة.",
      nameError: "يرجى إدخال الاسم (حرفان على الأقل).",
      emailError: "يرجى إدخال بريد إلكتروني صحيح.",
      orgError: "يرجى إدخال اسم الشركة أو 'عميل خاص'.",
      bottleneckError: "يرجى اختيار مجال المساعدة المطلوب.",
      messageError: "يرجى كتابة نبذة لا تقل عن 20 حرفاً.",
      privacyError: "يرجى الموافقة على إشعار الخصوصية قبل الإرسال.",
      notConfiguredTitle: "إرسال البريد المباشر قيد التفعيل",
      notConfiguredBody:
        "تم التحقق من صحة بياناتك بنجاح، غير أن تفعيل الإرسال الفوري ينتظر إعداد خادم البريد من قِبل مالك الموقع.",
      successTitle: "تم استلام رسالتك بنجاح",
      successBody: "شكراً لتواصلك. سيقوم زكريا عثمان بمراجعة رسالتك والرد عليك قريباً.",
      duplicateTitle: "تم الإرسال مسبقاً",
      duplicateBody: "لقد استلمنا رسالتك بالفعل. يرجى الانتظار قليلاً قبل إعادة الإرسال.",
      errorTitle: "تعذر الإرسال",
      errorFallback: "تعذر إتمام الطلب حالياً. يرجى المحاولة مرة أخرى بعد قليل.",
      sendAnother: "إرسال رسالة أخرى",
      retry: "إعادة المحاولة",
      privacyLinkText: "سياسة الخصوصية",
    },
    footer: {
      navigationTitle: "الأقسام",
      languagesTitle: "اللغات",
      backToTop: "العودة للأعلى",
      rightsReserved: "جميع الحقوق محفوظة.",
    },
    privacyPage: {
      backHome: "العودة إلى GVS Consulting",
      eyebrow: "سياسة الخصوصية",
      title: "الخصوصية ومعالجة الاستفسارات",
      subtitle: "كيف تتعامل GVS Consulting مع الرسائل الواردة عبر نموذج التواصل.",
      sections: [
        {
          heading: "1. البيانات التي نجمعها",
          paragraphs: [
            "نجمع فقط البيانات التي تدخلها طوعاً في نموذج التواصل: الاسم، البريد الإلكتروني، الشركة أو المشروع، مجال الاهتمام، وملخص الاستفسار.",
          ],
        },
        {
          heading: "2. الغرض من الاستخدام",
          paragraphs: [
            "تُستخدم هذه المعلومات حصراً لفهم طلبك والرد عليه وتقييم مدى ملاءمة خدماتنا لمشروعك.",
          ],
        },
        {
          heading: "3. الأمان وحماية البيانات",
          paragraphs: [
            "تتم مراجعة المدخلات وتنقيتها على الخادم وحمايتها من الإرسال الآلي عبر HTTPS. يرجى عدم إرسال كلمات المرور أو البيانات الحساسة في رسالتك الأولية.",
          ],
        },
      ],
    },
  },
};
