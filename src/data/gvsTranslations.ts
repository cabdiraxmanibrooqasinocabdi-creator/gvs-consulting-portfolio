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
  navCta: "Inquire",
  openMenuLabel: "Open navigation menu",
  closeMenuLabel: "Close navigation menu",
  languageLabel: "Language",
  drawer: {
    closeButton: "Close",
    exploreScope: "Analytical Scope & Challenges",
    challengesHeading: "Types of Challenges Addressed",
    methodologyHeading: "Analytical & Operational Approach",
    deliverablesHeading: "Structured Project Deliverables",
    previousItem: "Previous",
    nextItem: "Next Practice",
    discussFocus: "Discuss This Advisory Area",
  },
  leadership: {
    cardEyebrow: "GVS LEADERSHIP",
    inquireLabel: "Connect with Leadership",
  },
  formFeedback: {
    validationHeader: "Please review the highlighted fields:",
    requiredError: "Please complete all required fields.",
    nameError: "Please enter your name (at least 2 characters).",
    emailError: "Please enter a valid email address.",
    orgError: "Please enter your organization or 'Private Client'.",
    bottleneckError: "Please select an inquiry area.",
    messageError: "Please write a brief outline (at least 20 characters).",
    privacyError: "Please acknowledge the Privacy Notice before submitting.",
    notConfiguredTitle: "Direct Mail Delivery Not Yet Active",
    notConfiguredBody:
      "Your inquiry was validated successfully, but live email forwarding awaits server SMTP configuration by the practice owner.",
    successTitle: "Inquiry Received",
    successBody:
      "Thank you for reaching out. Your inquiry has been received by GVS Consulting leadership.",
    duplicateTitle: "Already Submitted",
    duplicateBody:
      "Your message has already been received. Please allow a moment before submitting again.",
    errorTitle: "Submission Error",
    errorFallback:
      "We could not complete your request right now. Please try again shortly.",
    sendAnother: "Send another inquiry",
    retry: "Try again",
    privacyLinkText: "Privacy Notice",
  },
  footer: {
    navigationTitle: "Navigation",
    languagesTitle: "Languages",
    backToTop: "Back to top",
    rightsReserved: "All rights reserved.",
  },
  privacyPage: {
    backHome: "Back to GVS Consulting",
    eyebrow: "PRIVACY NOTICE",
    title: "Privacy & Inquiry Handling",
    subtitle:
      "How GVS Consulting handles messages submitted through our website inquiry desk.",
    sections: [
      {
        heading: "1. What We Collect",
        paragraphs: [
          "When you submit an inquiry, we collect only the details you enter into the form: your name, email address, organization or client designation, inquiry area, and brief context.",
          "This website does not deploy invasive advertising trackers or behavioral profiling.",
        ],
      },
      {
        heading: "2. Purpose of Collection",
        paragraphs: [
          "Your inquiry details are used strictly to evaluate your message, assess alignment with GVS Consulting's advisory scope, and respond directly.",
        ],
      },
      {
        heading: "3. Protection & Discretion",
        paragraphs: [
          "Form inputs are validated and sanitized server-side, protected by rate limiting, and transmitted over HTTPS.",
          "Please avoid sharing sensitive financial credentials, passwords, or private identity documents via initial contact forms.",
        ],
      },
      {
        heading: "4. Your Choices",
        paragraphs: [
          "You may change language settings locally in your browser at any time or request deletion of an inquiry you previously submitted.",
        ],
      },
    ],
  },
};

export const BOTTLENECK_LABELS: Record<Locale, Record<BottleneckOption, string>> = {
  en: {
    "Business & expansion strategy": "Business & expansion strategy",
    "Systems & operational development": "Systems & operational development",
    "Business problem solving & efficiency": "Business problem solving & efficiency",
    "Private client or portfolio advisory": "Private client or portfolio advisory",
    "Market analysis & new opportunities": "Market analysis & new opportunities",
    "Workflow & digital transformation": "Workflow & digital transformation",
    "General advisory inquiry": "General advisory inquiry",
  },
  sv: {
    "Business & expansion strategy": "Affärs- & expansionsstrategi",
    "Systems & operational development": "System- & verksamhetsutveckling",
    "Business problem solving & efficiency": "Problemlösning & effektivisering",
    "Private client or portfolio advisory": "Privata klienter & portföljrådgivning",
    "Market analysis & new opportunities": "Marknadsanalys & nya affärsmöjligheter",
    "Workflow & digital transformation": "Arbetsflöden & digital transformation",
    "General advisory inquiry": "Allmän rådgivningsförfrågan",
  },
  nl: {
    "Business & expansion strategy": "Bedrijfs- & expansiestrategie",
    "Systems & operational development": "Systemen & operationele ontwikkeling",
    "Business problem solving & efficiency": "Zakelijke probleemoplossing & efficiëntie",
    "Private client or portfolio advisory": "Privékliënten & portefeuille-advies",
    "Market analysis & new opportunities": "Marktanalyse & nieuwe kansen",
    "Workflow & digital transformation": "Workflows & digitale transformatie",
    "General advisory inquiry": "Algemene adviesaanvraag",
  },
  ar: {
    "Business & expansion strategy": "استراتيجية الأعمال والتوسع",
    "Systems & operational development": "تطوير الأنظمة والعمليات التشغيلية",
    "Business problem solving & efficiency": "حل مشكلات الأعمال ورفع الكفاءة",
    "Private client or portfolio advisory": "استشارات العملاء الخاصين والمحافظ",
    "Market analysis & new opportunities": "تحليل السوق واستكشاف الفرص",
    "Workflow & digital transformation": "تحسين سير العمل والتحول الرقمي",
    "General advisory inquiry": "استفسار استشاري عام",
  },
};

const SV_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline:
      "Affärsrådgivning · Strategisk tillväxt · Verksamhetsutveckling · Problemlösning",
    hudDescriptor: "AFFÄRSRÅDGIVNING · STRATEGI · DRIFT",
  },
  chapters: [
    { id: "overview", number: "01", label: "Översikt", navLabel: "Översikt", includeInTopNav: true },
    { id: "about", number: "02", label: "Om GVS", navLabel: "Om GVS", includeInTopNav: true },
    { id: "solutions", number: "03", label: "Lösningar", navLabel: "Lösningar", includeInTopNav: true },
    { id: "approach", number: "04", label: "Vårt arbetssätt", navLabel: "Arbetssätt", includeInTopNav: true },
    { id: "industries", number: "05", label: "Branschtillämpning", navLabel: "Branscher", includeInTopNav: true },
    { id: "leadership", number: "06", label: "Ledarskap", navLabel: "Ledarskap", includeInTopNav: true },
    { id: "contact", number: "07", label: "Kontakt", navLabel: "Kontakt", includeInTopNav: true },
  ],
  hero: {
    eyebrow:
      "AFFÄRSRÅDGIVNING · STRATEGISK TILLVÄXT · VERKSAMHETSUTVECKLING · PROBLEMLÖSNING",
    headlinePrimary: "Strategiskt tänkande. Praktiska lösningar.",
    headlineAccent: "Hållbar tillväxt.",
    paragraphs: [
      "GVS Consulting samarbetar med företag, grundare och beslutsfattare för att identifiera utmaningar, upptäcka nya möjligheter och utveckla praktiska lösningar som för verksamheter framåt.",
      "Vi kombinerar strategisk affärsrådgivning, verksamhetsutveckling och systemtänkande för att hjälpa organisationer att stärka sin prestation och ta tillvara nya affärsmöjligheter.",
    ],
    primaryCtaLabel: "Låt oss identifiera er nästa möjlighet",
    secondaryCtaLabel: "Utforska kärntjänster",
    pillars: [
      { label: "Affärsrådgivning", detail: "Oberoende råd för ledning och ägare" },
      { label: "Strategisk tillväxt", detail: "Kommersiell riktning och expansion" },
      { label: "Verksamhetsutveckling", detail: "Processförbättring och integrerade system" },
      { label: "Problemlösning", detail: "Strukturerad analys av affärsutmaningar" },
    ],
  },
  aboutSection: {
    eyebrow: "Om GVS Consulting",
    title: "Utformad för tydlig analys och praktiskt genomförande.",
    paragraphs: [
      "GVS Consulting är ett oberoende rådgivningsföretag med fokus på strategisk utveckling, operativ förbättring och praktisk problemlösning.",
      "Vårt mål är att hjälpa företag att se nya möjligheter, hantera komplexa utmaningar och bygga starkare grunder för framtida tillväxt.",
      "Vi är övertygade om att effektiv rådgivning kräver mer än att bara peka ut problem. Det kräver att man förstår verksamheten på djupet, tar fram rätt strategi och omsätter planen i praktisk handling.",
    ],
    mandateHeading: "Vad som definierar GVS Consulting",
    mandateItems: [
      "Förstå verksamheter",
      "Identifiera problem",
      "Upptäcka möjligheter",
      "Utveckla strategier",
      "Förbättra verksamhet och drift",
      "Stödja genomförande",
      "Skapa vägar för hållbar tillväxt",
    ],
    unifyingMessage:
      "GVS Consulting identifierar affärsutmaningar, synliggör möjligheter och utvecklar praktiska strategier och lösningar som hjälper organisationer framåt.",
    boardroomImage: {
      ...gvsContent.aboutSection.boardroomImage,
      alt: "Minimalistiskt styrelserum i kalksten, ljus ek och svarta fåtöljer med utsikt över stadssiluett",
    },
  },
  solutionsSection: {
    eyebrow: "Våra kärntjänster",
    title: "Fyra discipliner strukturerade kring affärsnytta.",
    intro:
      "Vår rådgivning är indelad i fyra huvudområden utformade för företag, grundare, ledningsgrupper, privatkunder och investeringsrelaterade organisationer.",
    transparencyNote:
      "Av respekt för transparens presenterar vi här vår analytiska metodik och de typer av utmaningar vi adresserar — utan fiktiva kundcase eller överdrivna siffror.",
    categories: [
      {
        ...gvsContent.solutionsSection.categories[0]!,
        title: "Affärs- & expansionsstrategi",
        summary:
          "Oberoende strategisk rådgivning för kommersiell utveckling, marknadsexpansion och långsiktigt bärkraftiga intäktsmodeller.",
        capabilities: [
          "Affärsutveckling.",
          "Marknadsexpansionsstrategier.",
          "Marknads- och konkurrentanalys.",
          "Identifiera nya intäktsmöjligheter.",
          "Strategisk tillväxtplanering.",
          "Identifiera nya affärsmodeller och möjligheter.",
        ],
        challengesAddressed:
          "Företag inför viktiga vägval möter ofta avstannad tillväxt, otydlig marknadspositionering eller oprövade expansionsbeslut.",
        analyticalMethod:
          "Vi analyserar marknadsdynamik, intäktsstruktur och konkurrensfördelar utifrån både kund- och ledningsperspektiv före expansion.",
        typicalDeliverables: [
          "Marknads- & konkurrentgenomgång",
          "Analys av intäktsmodell & affärsmöjligheter",
          "Prioriterad expansionsplan",
          "Tillväxtmilstolpar & resursplanering",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[1]!,
        title: "System- & verksamhetsutveckling",
        summary:
          "Strukturell förbättring av interna processer, styrning, digitala arbetsflöden och stödjande systemarkitektur.",
        capabilities: [
          "Förbättring av affärsprocesser.",
          "Verksamhetsutveckling.",
          "Digital transformation.",
          "Optimering av arbetsflöden.",
          "Systemutveckling.",
          "Teknikintegration.",
        ],
        challengesAddressed:
          "Växande bolag växer ofta ur informella arbetssätt och spridda verktyg, vilket skapar operativ friktion och sämre överblick.",
        analyticalMethod:
          "Vi förenklar först processer, ansvar och överlämningar och integrerar därefter system som bär upp det faktiska arbetet.",
        typicalDeliverables: [
          "Processkarta & flödesarkitektur",
          "Struktur för ansvarsfördelning och drift",
          "Teknisk specifikation & integrationsplan",
          "Stöd vid införande i organisationen",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[2]!,
        title: "Affärsproblemlösning",
        summary:
          "Riktad analys för att lokalisera strukturella svagheter, lösa kommersiella flaskhalsar, minska onödiga kostnader och höja genomförandekraften.",
        capabilities: [
          "Identifiera affärsutmaningar.",
          "Analysera operativa svagheter.",
          "Hitta lösningar på kommersiella problem.",
          "Öka effektiviteten.",
          "Identifiera onödiga kostnader och ineffektivitet.",
          "Utveckla praktiska genomförandeplaner.",
        ],
        challengesAddressed:
          "Pressade marginaler och återkommande samordningsproblem har ofta sin rot i strukturella hinder som döljs i vardagen.",
        analyticalMethod:
          "Med dubbla perspektiv spårar vi var friktion uppstår mellan kundupplevelse och intern styrning och tar fram en tydlig åtgärdsplan.",
        typicalDeliverables: [
          "Rotorsaksanalys av kommersiella & operativa hinder",
          "Kostnads- och effektivitetsgenomgång",
          "Prioriterade lösningsalternativ",
          "Tidsatt genomförandeplan med ansvar",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[3]!,
        title: "Rådgivning för privatkunder & investeringsrelaterade verksamheter",
        summary:
          "Diskret strategisk och operativ rådgivning för privatkunder, ägargrupper, family offices och investeringsorganisationer.",
        capabilities: [
          "Affärsrelaterad problemlösning för privatkunder.",
          "Identifiera möjligheter inom verksamheter.",
          "Stödja utveckling av portföljbolag.",
          "Strategisk affärsförbättring.",
          "Verksamhetsutveckling.",
          "Identifiera möjligheter till affärsexpansion.",
        ],
        challengesAddressed:
          "Privata ägare och investeringsorganisationer behöver ofta en oberoende operativ partner som stärker bolagets utveckling och struktur.",
        analyticalMethod:
          "Vi arbetar förtroligt nära ägare och ledning för att synliggöra utvecklingspotential och operativa förbättringar i berörda verksamheter.",
        typicalDeliverables: [
          "Operativ & kommersiell möjlighetsbedömning",
          "Prioriterad utvecklingsplan för portföljbolag",
          "Utvärdering av expansionsvägar",
          "Uppföljning av definierade milstolpar",
        ],
        regulatoryNote:
          "Upplysning: GVS Consulting erbjuder enbart affärs-, drifts- och strategisk rådgivning. Vi är inte en reglerad finansiell rådgivare och förvaltar inte kapital.",
      },
    ],
  },
  approachSection: {
    eyebrow: "Vårt arbetssätt",
    title: "Fem strukturerade steg från analys till mätbar utveckling.",
    intro:
      "Varje uppdrag följer en disciplinerad arbetsordning byggd för klarhet, samsyn och praktiskt genomförande.",
    stages: [
      {
        number: "01",
        name: "FÖRSTÅ",
        description:
          "Förstå verksamheten, dess mål, aktuella utmaningar och marknadsposition.",
      },
      {
        number: "02",
        name: "ANALYSERA",
        description:
          "Identifiera operativa svagheter, kommersiella möjligheter och förbättringsområden.",
      },
      {
        number: "03",
        name: "STRATEGI",
        description:
          "Utveckla strukturerade strategier med tydliga prioriteringar, mål och mätbara milstolpar.",
      },
      {
        number: "04",
        name: "GENOMFÖRA",
        description:
          "Stödja införandet av beslutade strategier och praktiska lösningar.",
      },
      {
        number: "05",
        name: "UTVÄRDERA & UTVECKLA",
        description:
          "Mäta framsteg, utvärdera resultat och identifiera ytterligare utvecklingsmöjligheter.",
      },
    ],
    philosophyEyebrow: "Två perspektiv",
    philosophyLead:
      "Vi tror att varje verksamhet bör utvärderas ur två perspektiv: kundperspektivet och ledningsperspektivet.",
    philosophyFollow:
      "Att förstå båda gör att vi kan se var problemen uppstår, var möjligheterna finns och vad som kan förbättras.",
    commercialModel: {
      eyebrow: "Kommersiell modell",
      title: "Projektbaserad & värdeorienterad rådgivning",
      description:
        "Våra uppdrag struktureras utifrån arbetsomfattning, komplexitet och förväntat affärsvärde. Varje projekt inleds med tydligt definierade mål, milstolpar och leveranser. Den kommersiella modellen fastställs innan uppdraget startar.",
      pillarsLabel: "Varje projekt byggs kring",
      pillars: [
        "Arbetsomfattning",
        "Affärsmål",
        "Förväntat värde",
        "Projektmilstolpar",
        "Leveranser",
        "Genomförandeplaner",
      ],
    },
  },
  industriesSection: {
    eyebrow: "Branschtillämpning",
    title: "Branschoberoende metodik tillämpad i olika sektorer.",
    intro:
      "GVS Consulting definieras av affärsanalys, verksamhetsutveckling och problemlösning — inte av en enskild bransch. Nedan följer exempel på branscher där vår metodik kan tillämpas.",
    disclaimer:
      "Följande sektorer är exempel på potentiella tillämpningsområden — inte en branschspecialisering eller påstående om genomförda kunduppdrag.",
    items: [
      {
        ...gvsContent.industriesSection.items[0]!,
        name: "Kommersiella verksamheter",
        summary:
          "Stärkt intäktsmodell, samordning mellan försäljning och leverans samt högre operativ effektivitet för växande och etablerade bolag.",
        illustrativeChallenges:
          "Fragmenterade säljflöden, stigande kostnader eller flaskhalsar när kundintresset ökar.",
        methodologyApplication: [
          "Genomgång av affärserbjudande & prismodell",
          "Kostnads- och processanalys",
          "Praktisk plan för marknadsexpansion",
        ],
      },
      {
        ...gvsContent.industriesSection.items[1]!,
        name: "Teknik- & digitala bolag",
        summary:
          "Samordning av produktstrategi, intern styrning och skalbar kommersiell struktur när teknikbolag växer.",
        illustrativeChallenges:
          "Ostrukturerade interna flöden och friktion mellan teknikteam, marknad och kundleverans.",
        methodologyApplication: [
          "Affärsmodell & expansionsstrategi",
          "Optimering av arbetsflöden & system",
          "Tydligare styrning för grundare och ledning",
        ],
      },
      {
        ...gvsContent.industriesSection.items[2]!,
        name: "Professionella tjänster",
        summary:
          "Kapacitetsstruktur, tydliga projektavgränsningar och hållbara leveransprocesser för konsult- och tjänsteföretag.",
        illustrativeChallenges:
          "Flaskhalsar i nyckelpersoners tid och manuella rutiner mellan uppdrag.",
        methodologyApplication: [
          "Tydlig paketering och värdestruktur",
          "Digitala verktyg och processflöden",
          "Kapacitets- och kostnadskontroll",
        ],
      },
      {
        ...gvsContent.industriesSection.items[3]!,
        name: "Fastigheter",
        summary:
          "Förbättrad operativ uppföljning, leverantörssamordning och kommersiell utveckling i fastighetsrelaterade verksamheter.",
        illustrativeChallenges:
          "Utspridd rapportering och långsamma administrativa processer.",
        methodologyApplication: [
          "Standardiserade processer och rapportering",
          "Digital integration och systemstöd",
          "Analys av kommersiella möjligheter",
        ],
      },
      {
        ...gvsContent.industriesSection.items[4]!,
        name: "Investeringsrelaterade verksamheter",
        summary:
          "Operativ genomlysning och stöd för portföljbolagsutveckling åt ägargrupper och family offices (ej reglerad kapitalrådgivning).",
        illustrativeChallenges:
          "Ineffektivitet efter förvärv eller outnyttjad kommersiell potential i portföljbolag.",
        methodologyApplication: [
          "Analys av operativa svagheter & kostnadsdrivare",
          "Milstolpsbaserade utvecklingsplaner",
          "Bedömning av expansionsmöjligheter",
        ],
      },
      {
        ...gvsContent.industriesSection.items[5]!,
        name: "Hotell & besöksnäring",
        summary:
          "Ett exempel på en bransch där kund- och ledningsperspektivet, tydliga arbetsflöden och system kan stärka kvalitet och lönsamhet.",
        illustrativeChallenges:
          "Glapp mellan bokningsflöden, intern samordning och daglig kostnadskontroll.",
        methodologyApplication: [
          "Utvärdering ur gäst- & ledningsperspektiv",
          "Processförbättring i daglig drift",
          "Samordnade digitala system",
        ],
      },
      {
        ...gvsContent.industriesSection.items[6]!,
        name: "Transport & logistik",
        summary:
          "Ett exempel på en sektor där analytisk processdesign, resursplanering och tydlig affärsstruktur skapar stabilitet.",
        illustrativeChallenges:
          "Splittrade planeringsrutiner och onödig administrativ friktion.",
        methodologyApplication: [
          "Effektivisering av planerings- och orderflöden",
          "Kommersiell pris- och avtalsgenomgång",
          "System- och teknikintegration",
        ],
      },
    ],
  },
  leadershipSection: {
    eyebrow: "Ledarskap",
    title: "Entreprenöriellt ledarskap byggt på analys och långsiktig vision.",
    intro:
      "GVS Consulting leds av sina grundare med ett gemensamt engagemang för att bygga ett oberoende och respekterat rådgivningsföretag.",
    principlesNote:
      "Ledarskapet präglas av direkt ägaransvar, affärsmässighet och långsiktigt tänkande.",
    executives: [
      {
        name: "Zakaria Osman",
        role: "Founder & CEO",
        mandate:
          "Leder strategisk riktning, affärsutveckling, kundmandat och långsiktig tillväxt på GVS Consulting — med fokus på att identifiera möjligheter och omsätta komplexa utmaningar i tydliga strategier.",
        focusAreas: ["Strategisk riktning", "Affärsutveckling", "Kommersiell strategi"],
      },
      {
        name: "Ayub Mumin",
        role: "Co-Founder & COO",
        mandate:
          "Ansvarar för verksamhetsutveckling, analytiska system, leveransdisciplin och genomförandestruktur — och säkerställer att beslutade strategier leder till hållbara resultat i driften.",
        focusAreas: ["Verksamhetsutveckling", "System & genomförande", "Processarkitektur"],
      },
    ],
    commitmentsHeading: "Grundprinciper",
    commitments: [
      "Branschoberoende objektivitet förankrad i sunda affärsprinciper",
      "Utvärdering ur både kund- och ledningsperspektiv i varje uppdrag",
      "Diskret rådgivning med tydlig omfattning och fastställda milstolpar",
      "Full transparens mellan metodik och verifierad erfarenhet",
    ],
    disclosureNote:
      "I linje med vår transparens publicerar GVS Consulting inga påhittade kundlistor, referenser eller obekräftade resultat.",
  },
  contact: {
    ...gvsContent.contact,
    headline: "Låt oss identifiera er nästa möjlighet.",
    supportingCopy:
      "Oavsett om er organisation står inför en affärsutmaning, planerar expansion eller söker operativa förbättringar välkomnar GVS Consulting ett samtal om hur vi kan arbeta tillsammans.",
    confidentialityLabel: "PRIVAT FÖRFRÅGAN",
    email: {
      address: "Grandvisionstrategy@gmail.com",
      isVerifiedBusinessEmail: true,
      label: "Direkt e-post",
    },
    sensitiveDataNotice:
      "Beskriv ert ärende översiktligt — skicka inte lösenord, kontouppgifter eller känsliga personhandlingar.",
    clientTypesHeading: "Kunder & organisationer vi arbetar med",
    welcomedClients: [
      "Etablerade företag",
      "Växande bolag",
      "Startups",
      "Grundare & ledningsgrupper",
      "Privatkunder",
      "Family Offices",
      "Investeringsföretag",
      "Verksamheter som söker drift- eller expansionsstöd",
    ],
    form: {
      fullNameLabel: "Fullständigt namn",
      fullNamePlaceholder: "Ditt namn",
      emailLabel: "E-postadress",
      emailPlaceholder: "namn@organisation.se",
      organizationLabel: "Organisation / Klienttyp",
      organizationPlaceholder: "Företag, Family Office, Investeringsbolag eller Privatkund",
      bottleneckLabel: "Primärt område",
      bottleneckPlaceholder: "Välj inriktning",
      bottleneckOptions: gvsContent.contact.form.bottleneckOptions,
      messageLabel: "Kort sammanfattning",
      messagePlaceholder: "Beskriv kort era mål, utmaningar eller frågor...",
      privacyLabel: "Jag bekräftar integritetspolicyn för hantering av min förfrågan.",
      submitLabel: "Skicka förfrågan",
      submittingLabel: "Skickar...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle:
      "Affärsrådgivning · Strategisk tillväxt · Verksamhetsutveckling · Problemlösning",
    legalLinks: [{ label: "Integritetspolicy", href: "/privacy" }],
  },
};

const NL_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline:
      "Bedrijfsadvies · Strategische groei · Operationele ontwikkeling · Probleemoplossing",
    hudDescriptor: "BEDRIJFSADVIES · STRATEGIE · OPERATIE",
  },
  chapters: [
    { id: "overview", number: "01", label: "Overzicht", navLabel: "Overzicht", includeInTopNav: true },
    { id: "about", number: "02", label: "Over GVS", navLabel: "Over GVS", includeInTopNav: true },
    { id: "solutions", number: "03", label: "Oplossingen", navLabel: "Oplossingen", includeInTopNav: true },
    { id: "approach", number: "04", label: "Onze aanpak", navLabel: "Aanpak", includeInTopNav: true },
    { id: "industries", number: "05", label: "Sectortoepassingen", navLabel: "Sectoren", includeInTopNav: true },
    { id: "leadership", number: "06", label: "Leiderschap", navLabel: "Leiderschap", includeInTopNav: true },
    { id: "contact", number: "07", label: "Contact", navLabel: "Contact", includeInTopNav: true },
  ],
  hero: {
    eyebrow:
      "BEDRIJFSADVIES · STRATEGISCHE GROEI · OPERATIONELE ONTWIKKELING · PROBLEEMOPLOSSING",
    headlinePrimary: "Strategisch denken. Praktische oplossingen.",
    headlineAccent: "Duurzame groei.",
    paragraphs: [
      "GVS Consulting werkt samen met ondernemingen, oprichters en beslissers om uitdagingen te identificeren, kansen te ontdekken en praktische oplossingen te ontwikkelen die bedrijven vooruithelpen.",
      "Wij combineren strategisch bedrijfsadvies, operationele ontwikkeling en systeemdenken om organisaties te helpen prestaties te verbeteren en nieuwe kansen te benutten.",
    ],
    primaryCtaLabel: "Laten we uw volgende kans bepalen",
    secondaryCtaLabel: "Bekijk kernoplossingen",
    pillars: [
      { label: "Bedrijfsadvies", detail: "Onafhankelijk advies voor directie en eigendom" },
      { label: "Strategische groei", detail: "Commerciële richting en marktuitbreiding" },
      { label: "Operationele ontwikkeling", detail: "Procesverbetering en geïntegreerde systemen" },
      { label: "Probleemoplossing", detail: "Gestructureerde aanpak van commerciële knelpunten" },
    ],
  },
  aboutSection: {
    eyebrow: "Over GVS Consulting",
    title: "Gericht op scherpe analyse en praktische uitvoering.",
    paragraphs: [
      "GVS Consulting is een onafhankelijk adviesbureau gericht op strategische ontwikkeling, operationele verbetering en praktische probleemoplossing.",
      "Ons doel is om bedrijven te helpen kansen te herkennen, uitdagingen op te lossen en een sterker fundament te bouwen voor toekomstige groei.",
      "Effectief advies vraagt meer dan het benoemen van problemen. Het vereist inzicht in de onderneming, een passende aanpak en het vertalen van strategie naar concrete actie.",
    ],
    mandateHeading: "Wat GVS Consulting kenmerkt",
    mandateItems: [
      "Ondernemingen doorgronden",
      "Knelpunten identificeren",
      "Kansen ontdekken",
      "Strategieën ontwikkelen",
      "Operaties verbeteren",
      "Uitvoering ondersteunen",
      "Paden naar duurzame groei creëren",
    ],
    unifyingMessage:
      "GVS Consulting identificeert zakelijke uitdagingen, legt kansen bloot en ontwikkelt praktische strategieën en oplossingen die organisaties vooruithelpen.",
    boardroomImage: {
      ...gvsContent.aboutSection.boardroomImage,
      alt: "Minimalistische directiekamer met kalksteenwanden, licht eikenhouten tafel en zwarte stoelen met uitzicht over een stedelijke skyline",
    },
  },
  solutionsSection: {
    eyebrow: "Onze kerndiensten",
    title: "Vier adviespijlers ingericht op duurzame bedrijfswaarde.",
    intro:
      "Onze dienstverlening is opgebouwd uit vier categorieën voor gevestigde bedrijven, groeiondernemingen, oprichters, privékliënten en investeringsorganisaties.",
    transparencyNote:
      "Uit transparantie toont dit overzicht onze analytische aanpak en de vraagstukken waarop wij ons richten — zonder verzonnen klantcases.",
    categories: [
      {
        ...gvsContent.solutionsSection.categories[0]!,
        title: "Bedrijfs- & expansiestrategie",
        summary:
          "Onafhankelijk strategisch advies voor commerciële ontwikkeling, markttoetreding en bestendige verdienmodellen.",
        capabilities: [
          "Bedrijfsontwikkeling.",
          "Marktexpansiestrategieën.",
          "Markt- en concurrentieanalyse.",
          "Identificeren van nieuwe omzetkansen.",
          "Strategische groeiplanning.",
          "Identificeren van nieuwe bedrijfsmodellen en kansen.",
        ],
        challengesAddressed:
          "Organisaties op een keerpunt kampen vaak met stagnerende groei of onvoldoende onderbouwde expansiekeuzes.",
        analyticalMethod:
          "Wij analyseren marktdynamiek en verdienpotentieel vanuit klant- én directieperspectief voordat groeistappen worden ingezet.",
        typicalDeliverables: [
          "Markt- & concurrentieanalyse",
          "Evaluatie van verdienmodel & nieuwe kansen",
          "Geprioriteerd expansieplan",
          "Strategische groeimijlpalen",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[1]!,
        title: "Systemen & operationele ontwikkeling",
        summary:
          "Structurele verbetering van bedrijfsprocessen, operationele aansturing, digitale workflows en ondersteunende systemen.",
        capabilities: [
          "Verbetering van bedrijfsprocessen.",
          "Operationele ontwikkeling.",
          "Digitale transformatie.",
          "Optimalisatie van workflows.",
          "Systeemontwikkeling.",
          "Technologie-integratie.",
        ],
        challengesAddressed:
          "Groeiende ondernemingen ontgroeien vaak informele gewoonten en losse tools, wat wrijving en vertraging veroorzaakt.",
        analyticalMethod:
          "Eerst versimpelen wij rollen en processen, daarna sluiten systemen en technologie daar naadloos op aan.",
        typicalDeliverables: [
          "Proces- en workflowarchitectuur",
          "Operationeel besturingsmodel",
          "Systeem- & integratieplan",
          "Praktische overdracht naar het team",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[2]!,
        title: "Zakelijke probleemoplossing",
        summary:
          "Gerichte diagnostiek om structurele zwaktes bloot te leggen, commerciële knelpunten op te lossen en verspilling te verhelpen.",
        capabilities: [
          "Identificeren van bedrijfsuitdagingen.",
          "Analyseren van operationele zwaktes.",
          "Vinden van oplossingen voor commerciële problemen.",
          "Verhogen van efficiëntie.",
          "Signaleren van onnodige kosten en inefficiënties.",
          "Ontwikkelen van praktische uitvoeringsplannen.",
        ],
        challengesAddressed:
          "Terugkerende uitvoeringsproblemen of margedruk vinden meestal hun oorsprong in verborgen structurele knelpunten.",
        analyticalMethod:
          "Via het tweeperspectievenmodel herleiden wij de oorzaak tussen klantbeleving en leiderschap tot een concreet actieplan.",
        typicalDeliverables: [
          "Diepgaande knelpunt- & oorzaakanalyse",
          "Kosten- en efficiëntieonderzoek",
          "Doelgerichte verbeteropties",
          "Gefaseerd uitvoeringsplan",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[3]!,
        title: "Privékliënten & investeringsgerelateerd advies",
        summary:
          "Discreet strategisch en operationeel advies voor privékliënten, family offices en investeringsgerelateerde organisaties.",
        capabilities: [
          "Zakelijke probleemoplossing voor privékliënten.",
          "Signaleren van kansen binnen ondernemingen.",
          "Ondersteunen van ontwikkeling van portfoliobedrijven.",
          "Strategische bedrijfsverbetering.",
          "Operationele ontwikkeling.",
          "Identificeren van mogelijkheden voor bedrijfsuitbreiding.",
        ],
        challengesAddressed:
          "Particuliere eigenaren en investeringsorganisaties hebben vaak behoefte aan een onafhankelijke partner om onderliggende bedrijven operationeel te versterken.",
        analyticalMethod:
          "In nauwe vertrouwelijkheid begeleiden wij directies bij operationele verbeteringen en uitbreidingsmogelijkheden.",
        typicalDeliverables: [
          "Operationele & commerciële kansbeoordeling",
          "Ontwikkelplan voor portfoliobedrijven",
          "Evaluatie van expansie-initiatieven",
          "Periodieke mijlpaalbegeleiding",
        ],
        regulatoryNote:
          "Verklaring: GVS Consulting verleent uitsluitend bedrijfs-, operationeel en strategisch advies. Wij zijn geen gereguleerd financieel beleggingsadviseur en beheren geen vermogen.",
      },
    ],
  },
  approachSection: {
    eyebrow: "De GVS-aanpak",
    title: "Vijf gestructureerde fasen van diagnose tot meetbare vooruitgang.",
    intro:
      "Elk adviestraject volgt een heldere volgorde gericht op overzicht, uitvoerbaarheid en duurzame versterking.",
    stages: [
      {
        number: "01",
        name: "BEGRIJPEN",
        description:
          "De onderneming, haar doelstellingen, huidige uitdagingen en marktpositie begrijpen.",
      },
      {
        number: "02",
        name: "ANALYSEREN",
        description:
          "Operationele zwaktes, commerciële kansen en verbeterpunten in kaart brengen.",
      },
      {
        number: "03",
        name: "STRATEGIE",
        description:
          "Gestructureerde strategieën ontwikkelen met heldere prioriteiten, doelen en meetbare mijlpalen.",
      },
      {
        number: "04",
        name: "UITVOEREN",
        description:
          "De implementatie van overeengekomen strategieën en praktische oplossingen ondersteunen.",
      },
      {
        number: "05",
        name: "EVALUEREN & ONTWIKKELEN",
        description:
          "Voortgang meten, resultaten evalueren en verdere ontwikkelkansen identificeren.",
      },
    ],
    philosophyEyebrow: "Dubbel perspectief",
    philosophyLead:
      "Wij geloven dat elke onderneming vanuit twee perspectieven moet worden beoordeeld: het klantperspectief en het leiderschapsperspectief.",
    philosophyFollow:
      "Inzicht in beide stelt ons in staat vast te stellen waar problemen ontstaan, waar kansen liggen en wat verbeterd kan worden.",
    commercialModel: {
      eyebrow: "Commercieel model",
      title: "Projectmatig & waardegedreven advies",
      description:
        "Onze opdrachten worden ingericht rondom de reikwijdte van het werk, complexiteit en verwachte bedrijfswaarde. Elk project kent helder gedefinieerde doelstellingen, mijlpalen en resultaten. De commerciële afspraken worden vooraf vastgesteld.",
      pillarsLabel: "Elk project is gebouwd rond",
      pillars: [
        "Reikwijdte van het werk",
        "Bedrijfsdoelstellingen",
        "Verwachte waarde",
        "Projectmijlpalen",
        "Resultaten",
        "Uitvoeringsplannen",
      ],
    },
  },
  industriesSection: {
    eyebrow: "Sectortoepassingen",
    title: "Sectoronafhankelijke methodiek toegepast op uiteenlopende bedrijven.",
    intro:
      "GVS Consulting wordt niet gedefinieerd door één branche, maar door strategische analyse, operationele verbetering en zakelijke probleemoplossing.",
    disclaimer:
      "Onderstaande sectoren zijn voorbeelden van waar onze methodiek kan worden ingezet — geen beperking tot één sector of claim van afgeronde klantopdrachten.",
    items: [
      {
        ...gvsContent.industriesSection.items[0]!,
        name: "Commerciële ondernemingen",
        summary:
          "Versterking van commerciële processen, aansturing en operationele efficiëntie binnen B2B- en B2C-bedrijven.",
        illustrativeChallenges:
          "Versnipperde verkoop- en uitvoeringsprocessen of stijgende kosten.",
        methodologyApplication: [
          "Evaluatie van verdienmodel & propositie",
          "Kosten- en procesoptimalisatie",
          "Plan voor duurzame marktgroei",
        ],
      },
      {
        ...gvsContent.industriesSection.items[1]!,
        name: "Technologie & digitale bedrijven",
        summary:
          "Afstemming van strategie, schaalbare operatie en commerciële uitvoering voor groeiende techbedrijven.",
        illustrativeChallenges:
          "Organisatorische frictie en versnipperde interne workflows bij snelle opschaling.",
        methodologyApplication: [
          "Groei- & verdienmodelstructurering",
          "Workflowoptimalisatie & systeemintegratie",
          "Directie- & klantuitlijning",
        ],
      },
      {
        ...gvsContent.industriesSection.items[2]!,
        name: "Zakelijke dienstverlening",
        summary:
          "Heldere projectstructuur, capaciteitsplanning en efficiënte dienstverlening voor advies- en servicebedrijven.",
        illustrativeChallenges:
          "Knelpunten bij sleutelpersonen en handmatige overdrachten.",
        methodologyApplication: [
          "Waardegerichte propositie-indeling",
          "Digitale werkstromen",
          "Capaciteits- & margebeheersing",
        ],
      },
      {
        ...gvsContent.industriesSection.items[3]!,
        name: "Vastgoed",
        summary:
          "Verbeterde operationele rapportage, coördinatie met partners en commerciële ontwikkelingsanalyses.",
        illustrativeChallenges:
          "Verspreide rapportages en trage coördinatieprocessen.",
        methodologyApplication: [
          "Processtandaardisatie",
          "Digitale integratie & systemen",
          "Evaluatie van groeikansen",
        ],
      },
      {
        ...gvsContent.industriesSection.items[4]!,
        name: "Investeringsgerelateerde bedrijven",
        summary:
          "Operationele ondersteuning en bedrijfsverbetering voor eigenaren en family offices (geen gereguleerd beleggingsadvies).",
        illustrativeChallenges:
          "Inefficiëntie binnen portfoliobedrijven of onbenut groeipotentieel.",
        methodologyApplication: [
          "Analyse van operationele zwaktes",
          "Mijlpalen voor bedrijfsverbetering",
          "Strategische expansie-analyse",
        ],
      },
      {
        ...gvsContent.industriesSection.items[5]!,
        name: "Hospitality & Hotels",
        summary:
          "Een voorbeeldsector waarin klantgericht onderzoek, operationele structuur en systemen de dienstverlening en marge versterken.",
        illustrativeChallenges:
          "Kloof tussen commerciële vraag en dagelijkse operationele afstemming.",
        methodologyApplication: [
          "Dubbel klant- & directieperspectief",
          "Procesverbetering op de werkvloer",
          "Geïntegreerde bedrijfssystemen",
        ],
      },
      {
        ...gvsContent.industriesSection.items[6]!,
        name: "Transport & logistiek",
        summary:
          "Een voorbeeldsector waarin analytische planning, kostenbeheersing en commerciële structuur de betrouwbaarheid verhogen.",
        illustrativeChallenges:
          "Versnipperde planningsprocessen en administratieve inefficiëntie.",
        methodologyApplication: [
          "Optimalisatie van planning & orderstromen",
          "Commerciële tariefstructuur",
          "Systeemintegratie",
        ],
      },
    ],
  },
  leadershipSection: {
    eyebrow: "Leiderschap",
    title: "Ondernemend leiderschap gebaseerd op analytische scherpte en langetermijnvisie.",
    intro:
      "GVS Consulting wordt geleid door de oprichters met een gedeelde ambitie om een onafhankelijk, gerespecteerd adviesbureau te bouwen.",
    principlesNote:
      "Directe betrokkenheid, strategisch inzicht en zorgvuldige bedrijfsvoering staan centraal.",
    executives: [
      {
        name: "Zakaria Osman",
        role: "Founder & CEO",
        mandate:
          "Leidt de strategische koers, bedrijfsontwikkeling en cliëntadvisering binnen GVS Consulting — gericht op het ontdekken van kansen en het vertalen van uitdagingen naar haalbare groeipaden.",
        focusAreas: ["Strategische richting", "Bedrijfsontwikkeling", "Commerciële strategie"],
      },
      {
        name: "Ayub Mumin",
        role: "Co-Founder & COO",
        mandate:
          "Geeft leiding aan operationele ontwikkeling, systemen en uitvoeringsdiscipline — zodat strategieën worden omgezet in betrouwbare workflows en duurzame bedrijfsvoering.",
        focusAreas: ["Operationele ontwikkeling", "Systemen & uitvoering", "Procesarchitectuur"],
      },
    ],
    commitmentsHeading: "Kernwaarden",
    commitments: [
      "Sectoronafhankelijke objectiviteit vanuit bedrijfskundige principes",
      "Evaluatie vanuit klant- én directieperspectief bij elk vraagstuk",
      "Discreet advies met vooraf vastgestelde reikwijdte en mijlpalen",
      "Volledige eerlijkheid tussen analytisch vermogen en bewezen resultaten",
    ],
    disclosureNote:
      "Conform onze norm voor transparantie publiceert GVS Consulting geen verzonnen klantnamen of niet-geverifieerde resultaten.",
  },
  contact: {
    ...gvsContent.contact,
    headline: "Laten we uw volgende kans bepalen.",
    supportingCopy:
      "Of uw organisatie nu voor een zakelijke uitdaging staat, uitbreiding verkent of operationele verbeteringen zoekt — GVS Consulting gaat graag het gesprek aan.",
    confidentialityLabel: "VERTROUWELIJKE AANVRAAG",
    email: {
      address: "Grandvisionstrategy@gmail.com",
      isVerifiedBusinessEmail: true,
      label: "Direct e-mailadres",
    },
    sensitiveDataNotice:
      "Omschrijf uw vraagstuk algemeen — stuur geen wachtwoorden of vertrouwelijke documenten mee.",
    clientTypesHeading: "Organisaties & opdrachtgevers",
    welcomedClients: [
      "Gevestigde ondernemingen",
      "Groeiende bedrijven",
      "Startups",
      "Oprichters & directies",
      "Privékliënten",
      "Family Offices",
      "Investeringsmaatschappijen",
      "Bedrijven gericht op verbetering of expansie",
    ],
    form: {
      fullNameLabel: "Volledige naam",
      fullNamePlaceholder: "Uw naam",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@organisatie.nl",
      organizationLabel: "Organisatie / Type cliënt",
      organizationPlaceholder: "Bedrijf, Family Office, Investeringspartij of Privékliënt",
      bottleneckLabel: "Onderwerp",
      bottleneckPlaceholder: "Selecteer onderwerp",
      bottleneckOptions: gvsContent.contact.form.bottleneckOptions,
      messageLabel: "Korte toelichting",
      messagePlaceholder: "Beschrijf uw doelstellingen, uitdaging of aanleiding...",
      privacyLabel: "Ik ga akkoord met de privacyverklaring voor de verwerking van mijn aanvraag.",
      submitLabel: "Verstuur aanvraag",
      submittingLabel: "Verzenden...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle:
      "Bedrijfsadvies · Strategische groei · Operationele ontwikkeling · Probleemoplossing",
    legalLinks: [{ label: "Privacyverklaring", href: "/privacy" }],
  },
};

const AR_CONTENT: GvsContent = {
  ...gvsContent,
  brand: {
    ...gvsContent.brand,
    tagline: "استشارات الأعمال · النمو الاستراتيجي · تطوير العمليات · حل المشكلات",
    hudDescriptor: "استشارات الأعمال · الاستراتيجية · العمليات",
  },
  chapters: [
    { id: "overview", number: "01", label: "نظرة عامة", navLabel: "نظرة عامة", includeInTopNav: true },
    { id: "about", number: "02", label: "عن GVS", navLabel: "عن GVS", includeInTopNav: true },
    { id: "solutions", number: "03", label: "الحلول", navLabel: "الحلول", includeInTopNav: true },
    { id: "approach", number: "04", label: "منهجيتنا", navLabel: "المنهجية", includeInTopNav: true },
    { id: "industries", number: "05", label: "القطاعات", navLabel: "القطاعات", includeInTopNav: true },
    { id: "leadership", number: "06", label: "القيادة", navLabel: "القيادة", includeInTopNav: true },
    { id: "contact", number: "07", label: "تواصل", navLabel: "تواصل", includeInTopNav: true },
  ],
  hero: {
    eyebrow: "استشارات الأعمال · النمو الاستراتيجي · تطوير العمليات · حل المشكلات",
    headlinePrimary: "تفكير استراتيجي. حلول عملية.",
    headlineAccent: "نمو مستدام.",
    paragraphs: [
      "تعمل GVS Consulting مع الشركات والمؤسسين وصنّاع القرار لتحديد التحديات واستكشاف الفرص وتطوير حلول عملية تدفع الأعمال إلى الأمام.",
      "نجمع بين استشارات الأعمال الاستراتيجية وتطوير العمليات والتفكير المنظومي لمساعدة المؤسسات على تحسين الأداء واغتنام الفرص الجديدة.",
    ],
    primaryCtaLabel: "لنحدد فرصتك القادمة",
    secondaryCtaLabel: "استكشف الخدمات الأساسية",
    pillars: [
      { label: "استشارات الأعمال", detail: "مشورة مستقلة للقيادة والملّاك" },
      { label: "النمو الاستراتيجي", detail: "التوجيه التجاري والتوسع في الأسواق" },
      { label: "تطوير العمليات", detail: "تحسين الإجراءات وبناء الأنظمة" },
      { label: "حل المشكلات", detail: "معالجة منهجية للتحديات التجارية" },
    ],
  },
  aboutSection: {
    eyebrow: "عن GVS Consulting",
    title: "تأسست للتشخيص الدقيق وتحويل الاستراتيجية إلى خطوات عملية.",
    paragraphs: [
      "GVS Consulting شركة استشارات أعمال مستقلة تركز على التطوير الاستراتيجي وتحسين العمليات وحل المشكلات العملية.",
      "هدفنا هو مساعدة الشركات على استكشاف الفرص ومعالجة التحديات وبناء أسس أقوى للنمو المستقبلي.",
      "نؤمن بأن الاستشارة الفعالة تتجاوز مجرد تحديد المشكلات؛ بل تتطلب فهم العمل بدقة، وبناء المنهج المناسب، وترجمة الاستراتيجية إلى تنفيذ عملي.",
    ],
    mandateHeading: "ما يميز GVS Consulting",
    mandateItems: [
      "فهم الأعمال بعمق",
      "تحديد المشكلات",
      "استكشاف الفرص",
      "تطوير الاستراتيجيات",
      "تحسين العمليات التشغيلية",
      "دعم التنفيذ الفعلي",
      "بناء مسارات للنمو المستدام",
    ],
    unifyingMessage:
      "تعمل GVS Consulting على تحديد تحديات الأعمال واستكشاف الفرص وتطوير استراتيجيات وحلول عملية تساعد المؤسسات على المضي قدماً.",
    boardroomImage: {
      ...gvsContent.aboutSection.boardroomImage,
      alt: "قاعة اجتماعات تنفيذية هادئة بتصميم معماري من الحجر الجيري وخشب البلوط والمقاعد السوداء",
    },
  },
  solutionsSection: {
    eyebrow: "خدماتنا الأساسية",
    title: "أربعة مسارات استشارية مصممة حول القيمة العملية.",
    intro:
      "تتوزع خدماتنا على أربعة محاور متكاملة لدعم الشركات، المؤسسين، التنفيذيين، العملاء الخاصين، والجهات المرتبطة بالاستثمار عبر مختلف القطاعات.",
    transparencyNote:
      "التزاماً بالشفافية، يعرض هذا القسم قدراتنا التحليلية والتحديات التي نعالجها دون اختلاق دراسات حالة سابقة أو أرقام غير موثقة.",
    categories: [
      {
        ...gvsContent.solutionsSection.categories[0]!,
        title: "استراتيجية الأعمال والتوسع",
        summary:
          "استشارات استراتيجية مستقلة لتطوير الأعمال ودخول الأسواق وبناء مصادر إيرادات مستدامة.",
        capabilities: [
          "تطوير الأعمال.",
          "استراتيجيات التوسع في الأسواق.",
          "تحليل السوق والمنافسين.",
          "تحديد فرص إيرادات جديدة.",
          "التخطيط الاستراتيجي للنمو.",
          "استكشاف نماذج أعمال وفرص جديدة.",
        ],
        challengesAddressed:
          "تواجه المؤسسات عند مراحل التحول تباطؤاً في النمو أو ضبابية في التموضع التنافسي أو قرارات توسع غير مدروسة.",
        analyticalMethod:
          "نحلل ديناميكيات السوق وهيكل الإيرادات من منظور العميل ومنظور القيادة قبل رسم خطة التوسع.",
        typicalDeliverables: [
          "تقييم السوق والمنافسين",
          "تحليل نموذج الإيرادات والفرص",
          "خارطة طريق للتوسع المرحلي",
          "أولويات النمو وتخصيص الموارد",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[1]!,
        title: "تطوير الأنظمة والعمليات التشغيلية",
        summary:
          "تحسين هيكلي للعمليات الداخلية والحوكمة التشغيلية والتحول الرقمي وتكامل الأنظمة التقنية.",
        capabilities: [
          "تحسين إجراءات العمل.",
          "التطوير التشغيلي.",
          "التحول الرقمي.",
          "تحسين وتبسيط سير العمل.",
          "تطوير الأنظمة.",
          "تكامل التقنيات.",
        ],
        challengesAddressed:
          "غالباً ما تتجاوز الشركات النامية الأساليب غير الرسمية والأدوات المبعثرة، مما يسبب بطئاً وتشابكاً في التنفيذ.",
        analyticalMethod:
          "نبسّط القواعد والمسؤوليات التشغيلية أولاً ثم نبني أو نربط الأنظمة لتخدم واقع العمل بسلاسة.",
        typicalDeliverables: [
          "هيكلة العمليات وتدفق العمل",
          "نموذج الحوكمة والأدوار التشغيلية",
          "مواصفات الأنظمة وخطة التكامل",
          "دعم الانتقال والتطبيق العملي",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[2]!,
        title: "حل مشكلات الأعمال",
        summary:
          "تشخيص مركز لتحديد نقاط الضعف التشغيلية، معالجة العقبات التجارية، خفض التكاليف غير الضرورية، ورفع الكفاءة.",
        capabilities: [
          "تحديد تحديات الأعمال.",
          "تحليل نقاط الضعف التشغيلية.",
          "إيجاد حلول للمشكلات التجارية.",
          "رفع الكفاءة الإنتاجية.",
          "رصد التكاليف غير الضرورية ومواطن الهدر.",
          "وضع خطط تنفيذ عملية.",
        ],
        challengesAddressed:
          "تآكل الهوامش أو تعثر المبادرات غالباً ما ينشأ عن اختناقات هيكلية لا تظهر بوضوح وسط ضغط العمل اليومي.",
        analyticalMethod:
          "عبر الفحص من منظور العميل والقيادة نتتبع مصدر الخلل ونحوّله إلى خطة معالجة مرحلية.",
        typicalDeliverables: [
          "تقرير التشخيص الجذري للتحديات",
          "مراجعة التكاليف ومواطن الهدر",
          "خيارات المعالجة والمفاضلة",
          "خطة تنفيذ بمسؤوليات واضحة",
        ],
      },
      {
        ...gvsContent.solutionsSection.categories[3]!,
        title: "استشارات العملاء الخاصين والجهات الاستثمارية",
        summary:
          "استشارات استراتيجية وتشغيلية بسرية تامة للعملاء الخاصين ومجموعات الملكية والمكاتب العائلية والجهات الاستثمارية.",
        capabilities: [
          "حل المشكلات التجارية للعملاء الخاصين.",
          "استكشاف الفرص الكامنة داخل الشركات.",
          "دعم تطوير شركات المحافظ.",
          "التحسين الاستراتيجي للأعمال.",
          "التطوير التشغيلي.",
          "تحديد فرص التوسع والنمو.",
        ],
        challengesAddressed:
          "يحتاج الملاك والجهات الاستثمارية أحياناً إلى شريك تشغيلي مستقل لتقييم الأداء وتطوير الشركات التابعة ورفع جاهزيتها للتوسع.",
        analyticalMethod:
          "نعمل بسريّة تامة إلى جانب القيادة لتمييز فرص التحسين التجاري والتشغيلي ووضع أولويات التنفيذ.",
        typicalDeliverables: [
          "تقييم الفرص التشغيلية والتجارية",
          "أولويات تطوير شركات المحافظ",
          "دراسة مسارات التوسع",
          "متابعة مرحلية لمعالم التقدم",
        ],
        regulatoryNote:
          "إفصاح: تقدم GVS Consulting استشارات إدارية وتشغيلية واستراتيجية للأعمال فقط، وليست مستشاراً مالياً منظماً ولا تدير أصولاً أو استثمارات.",
      },
    ],
  },
  approachSection: {
    eyebrow: "منهجية GVS",
    title: "خمس مراحل منضبطة من التشخيص العميق إلى التطوير المستمر.",
    intro:
      "يتبع كل تكليف تسلسلاً تحليلياً يضمن وضوح الرؤية وتوافق الفريق والتنفيذ العملي.",
    stages: [
      {
        number: "01",
        name: "الفهم — UNDERSTAND",
        description: "فهم النشاط وأهدافه وتحدياته الحالية وموقعه في السوق.",
      },
      {
        number: "02",
        name: "التحليل — ANALYZE",
        description: "تحديد نقاط الضعف التشغيلية والفرص التجارية ومجالات التحسين.",
      },
      {
        number: "03",
        name: "الاستراتيجية — STRATEGIZE",
        description: "تطوير استراتيجيات منظمة بأولويات وأهداف ومعالم قياس واضحة.",
      },
      {
        number: "04",
        name: "التنفيذ — EXECUTE",
        description: "دعم تطبيق الاستراتيجيات المتفق عليها والحلول العملية.",
      },
      {
        number: "05",
        name: "التقييم والتطوير — EVALUATE & DEVELOP",
        description: "قياس التقدم وتقييم النتائج وتحديد فرص إضافية للتطوير.",
      },
    ],
    philosophyEyebrow: "فلسفة المنظور المزدوج",
    philosophyLead:
      "نؤمن بأن كل عمل يجب أن يُقيّم من منظورين: منظور العميل ومنظور القيادة.",
    philosophyFollow:
      "فهم كلا المنظورين يتيح لنا تحديد منشأ المشكلات، وأين تكمن الفرص، وما الذي يمكن تحسينه.",
    commercialModel: {
      eyebrow: "النموذج التجاري",
      title: "استشارات قائمة على المشاريع والقيمة المتوقعة",
      description:
        "تُهيكَل ارتباطاتنا حول نطاق العمل والتعقيد والقيمة التجارية المتوقعة. ويُدار كل مشروع بأهداف ومعالم ومخرجات محددة بوضوح، مع الاتفاق المسبق على الإطار التجاري قبل بدء التنفيذ.",
      pillarsLabel: "يرتكز كل مشروع على",
      pillars: [
        "نطاق العمل",
        "أهداف العمل",
        "القيمة المتوقعة",
        "معالم المشروع",
        "المخرجات",
        "خطط التنفيذ",
      ],
    },
  },
  industriesSection: {
    eyebrow: "التطبيقات القطاعية",
    title: "منهجية غير مقيدة بقطاع واحد وقابلة للتطبيق في مجالات متعددة.",
    intro:
      "تُعرَّف GVS Consulting بالتفكير الاستراتيجي وتطوير العمليات وحل المشكلات — لا بالانحصار في قطاع واحد. وفيما يلي أمثلة للقطاعات التي يمكن تطبيق منهجيتنا فيها.",
    disclaimer:
      "تمثل القطاعات التالية مجالات تطبيق محتملة لقدراتنا التحليلية والتشغيلية، وليست تخصصاً حصرياً أو ادعاءً بمشاريع سابقة مكتملة.",
    items: [
      {
        ...gvsContent.industriesSection.items[0]!,
        name: "الشركات التجارية",
        summary: "تعزيز نماذج الإيرادات وتكامل المبيعات مع التنفيذ ورفع الكفاءة في الشركات القائمة والنامية.",
        illustrativeChallenges: "تشتت الإجراءات التجارية أو ارتفاع التكاليف عند توسع العمليات.",
        methodologyApplication: ["مراجعة العروض وهيكلة الإيرادات", "تدقيق التكاليف وسير العمل", "خارطة طريق عملية للتوسع"],
      },
      {
        ...gvsContent.industriesSection.items[1]!,
        name: "شركات التقنية والأعمال الرقمية",
        summary: "مواءمة استراتيجية النمو والحوكمة التشغيلية وسلاسة التنفيذ في المؤسسات الرقمية.",
        illustrativeChallenges: "اختلال سير العمل الداخلي أو احتكاكات التوسع بين الفرق.",
        methodologyApplication: ["تخطيط نماذج الأعمال والتوسع", "تحسين التدفقات وتكامل الأنظمة", "مواءمة القيادة وتجربة العميل"],
      },
      {
        ...gvsContent.industriesSection.items[2]!,
        name: "الخدمات المهنية",
        summary: "تنظيم الطاقة الاستيعابية وهيكلة التسليم وتحسين الكفاءة لدى شركات الخدمات المتخصصة.",
        illustrativeChallenges: "اعتماد الأداء على أفراد محددين وضعف توحيد الإجراءات.",
        methodologyApplication: ["هيكلة النطاق والقيمة", "أنظمة العمل الداخلية", "تخطيط القدرة التشغيلية"],
      },
      {
        ...gvsContent.industriesSection.items[3]!,
        name: "العقارات",
        summary: "تحسين التنسيق التشغيلي والتقارير وتطوير مسارات النمو عبر الشركات العقارية.",
        illustrativeChallenges: "تباعد التقارير بين الأصول وبطء التنسيق التشغيلي.",
        methodologyApplication: ["توحيد إجراءات العمل والتقارير", "التحول الرقمي وتكامل الأنظمة", "تقييم فرص التطوير"],
      },
      {
        ...gvsContent.industriesSection.items[4]!,
        name: "الأعمال المرتبطة بالاستثمار",
        summary: "دعم الملاك والمكاتب العائلية في التشخيص التشغيلي وتطوير الشركات التابعة (استشارات أعمال غير تنظيمية).",
        illustrativeChallenges: "تشتت العمليات بعد الاستحواذ أو فرص نمو غير مستثمرة.",
        methodologyApplication: ["تشخيص مواطن الضعف والهدر", "أولويات تحسين شركات المحافظ", "تقييم فرص التوسع"],
      },
      {
        ...gvsContent.industriesSection.items[5]!,
        name: "الضيافة والفنادق",
        summary: "مثال لقطاع يمكن فيه لتقييم منظور العميل والقيادة وتطوير الأنظمة رفع الاتساق والربحية.",
        illustrativeChallenges: "فجوات التنسيق بين قنوات الطلب والتشغيل اليومي.",
        methodologyApplication: ["التقييم من منظور النزيل والقيادة", "تحسين تدفقات العمل اليومية", "تكامل الأنظمة التشغيلية"],
      },
      {
        ...gvsContent.industriesSection.items[6]!,
        name: "النقل والخدمات اللوجستية",
        summary: "مثال لقطاع تساهم فيه إعادة هندسة العمليات وتخطيط الموارد والهيكلة التجارية في استقرار الأداء.",
        illustrativeChallenges: "تعثر التنسيق الإداري وتشتت الجدولة والعمليات.",
        methodologyApplication: ["تحسين إجراءات الجدولة والتشغيل", "مراجعة الهيكلة التجارية", "التكامل التقني والأنظمة"],
      },
    ],
  },
  leadershipSection: {
    eyebrow: "القيادة",
    title: "قيادة ريادية قائمة على الدقة التحليلية والرؤية طويلة المدى.",
    intro:
      "يقود GVS Consulting المؤسسان التزاماً ببناء شركة استشارية مستقلة وموثوقة ترتكز على أساسيات الأعمال والكتمان والتنفيذ العملي.",
    principlesNote: "تجمع القيادة بين المسؤولية المباشرة والتفكير الاستراتيجي المنظم.",
    executives: [
      {
        name: "Zakaria Osman",
        role: "Founder & CEO",
        mandate:
          "يقود التوجه الاستراتيجي وتطوير الأعمال والمهام الاستشارية ومبادرات النمو طويلة الأجل في GVS Consulting، مع التركيز على اكتشاف الفرص وتحويل التحديات إلى مسارات استراتيجية واضحة.",
        focusAreas: ["التوجه الاستراتيجي", "تطوير الأعمال", "الاستراتيجية التجارية"],
      },
      {
        name: "Ayub Mumin",
        role: "Co-Founder & COO",
        mandate:
          "يشرف على التطوير التشغيلي وبناء الأنظمة التحليلية وانضباط التسليم وأطر التنفيذ لضمان تحول الاستراتيجيات إلى عمليات فعالة ونتائج ملموسة.",
        focusAreas: ["التطوير التشغيلي", "الأنظمة والتنفيذ", "هيكلة الإجراءات"],
      },
    ],
    commitmentsHeading: "مبادئ العمل المؤسسي",
    commitments: [
      "موضوعية مستقلة عن القطاعات ترتكز على أساسيات الأعمال السليمة",
      "تقييم مزدوج من منظور العميل والقيادة في كل مهمة",
      "مشورة سرية منضبطة بنطاق عمل ومعالم ومخرجات واضحة",
      "تمييز صادق بين القدرات التحليلية والسجل الموثق",
    ],
    disclosureNote:
      "انسجاماً مع معايير الشفافية المؤسسية، لا تنشر GVS Consulting قوائم عملاء أو نتائج غير موثقة.",
  },
  contact: {
    ...gvsContent.contact,
    headline: "لنحدد فرصتك القادمة.",
    supportingCopy:
      "سواء كانت مؤسستك تواجه تحدياً تجارياً، أو تستكشف التوسع، أو تسعى لتحسين العمليات، ترحب GVS Consulting بالحوار حول فرص العمل المشترك.",
    confidentialityLabel: "استفسار خاص",
    email: {
      address: "Grandvisionstrategy@gmail.com",
      isVerifiedBusinessEmail: true,
      label: "البريد الإلكتروني المباشر",
    },
    sensitiveDataNotice:
      "يرجى تقديم نبذة عامة عن احتياجك دون إرسال كلمات مرور أو بيانات مالية سرية أو وثائق هوية.",
    clientTypesHeading: "نرحب بالتواصل مع",
    welcomedClients: [
      "الشركات القائمة",
      "الشركات النامية",
      "الشركات الناشئة",
      "المؤسسون والتنفيذيون",
      "العملاء الخاصون",
      "المكاتب العائلية (Family Offices)",
      "شركات الاستثمار",
      "الشركات الباحثة عن تطوير العمليات أو التوسع",
    ],
    form: {
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "الاسم",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@organization.com",
      organizationLabel: "الجهة / نوع العميل",
      organizationPlaceholder: "شركة، مكتب عائلي، جهة استثمارية أو عميل خاص",
      bottleneckLabel: "مجال الاستفسار",
      bottleneckPlaceholder: "اختر المحور",
      bottleneckOptions: gvsContent.contact.form.bottleneckOptions,
      messageLabel: "نبذة مختصرة",
      messagePlaceholder: "اذكر أهدافك أو التحدي الحالي أو مجال التعاون المقترح...",
      privacyLabel: "أوافق على سياسة الخصوصية الخاصة بمعالجة استفساري.",
      submitLabel: "إرسال الاستفسار",
      submittingLabel: "جارٍ الإرسال...",
    },
  },
  footer: {
    ...gvsContent.footer,
    subtitle: "استشارات الأعمال · النمو الاستراتيجي · تطوير العمليات · حل المشكلات",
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
    ...EN_UI,
    navCta: "Kontakta oss",
    openMenuLabel: "Öppna navigeringsmeny",
    closeMenuLabel: "Stäng navigeringsmeny",
    languageLabel: "Språk",
    drawer: {
      closeButton: "Stäng",
      exploreScope: "Analys & utmaningar",
      challengesHeading: "Typer av utmaningar vi adresserar",
      methodologyHeading: "Analytiskt & operativt arbetssätt",
      deliverablesHeading: "Strukturerade leveranser",
      previousItem: "Föregående",
      nextItem: "Nästa område",
      discussFocus: "Diskutera detta område",
    },
    leadership: {
      cardEyebrow: "GVS LEDNING",
      inquireLabel: "Kontakta ledningen",
    },
    formFeedback: {
      ...EN_UI.formFeedback,
      requiredError: "Vänligen fyll i alla obligatoriska fält.",
      nameError: "Ange ditt namn (minst 2 tecken).",
      emailError: "Ange en giltig e-postadress.",
      orgError: "Ange företagsnamn eller 'Privatkund'.",
      bottleneckError: "Välj inriktning.",
      messageError: "Skriv en kort beskrivning (minst 20 tecken).",
      privacyError: "Bekräfta integritetspolicyn innan du skickar.",
      successTitle: "Förfrågan mottagen",
      successBody: "Tack för att du hör av dig. Ledningen för GVS Consulting återkommer snarast.",
      sendAnother: "Skicka en ny förfrågan",
      retry: "Försök igen",
      privacyLinkText: "Integritetspolicy",
    },
    footer: {
      navigationTitle: "Navigering",
      languagesTitle: "Språk",
      backToTop: "Tillbaka upp",
      rightsReserved: "Alla rättigheter förbehållna.",
    },
    privacyPage: {
      ...EN_UI.privacyPage,
      backHome: "Tillbaka till GVS Consulting",
      eyebrow: "INTEGRITETSPOLICY",
      title: "Integritet & hantering av förfrågningar",
      subtitle: "Hur GVS Consulting behandlar meddelanden via kontaktformuläret.",
    },
  },
  nl: {
    ...EN_UI,
    navCta: "Contact",
    openMenuLabel: "Navigatiemenu openen",
    closeMenuLabel: "Navigatiemenu sluiten",
    languageLabel: "Taal",
    drawer: {
      closeButton: "Sluiten",
      exploreScope: "Analyse & vraagstukken",
      challengesHeading: "Typen uitdagingen die wij aanpakken",
      methodologyHeading: "Analytische & operationele aanpak",
      deliverablesHeading: "Projectresultaten",
      previousItem: "Vorige",
      nextItem: "Volgende praktijk",
      discussFocus: "Bespreek dit onderwerp",
    },
    leadership: {
      cardEyebrow: "GVS LEIDERSCHAP",
      inquireLabel: "Contact met directie",
    },
    formFeedback: {
      ...EN_UI.formFeedback,
      requiredError: "Vul alle verplichte velden in.",
      nameError: "Vul uw naam in (minimaal 2 tekens).",
      emailError: "Vul een geldig e-mailadres in.",
      orgError: "Vul uw organisatie of 'Privékliënt' in.",
      bottleneckError: "Selecteer een onderwerp.",
      messageError: "Geef een korte toelichting (minimaal 20 tekens).",
      privacyError: "Ga akkoord met de privacyverklaring voordat u verzendt.",
      successTitle: "Aanvraag ontvangen",
      successBody: "Bedankt voor uw bericht. De leiding van GVS Consulting neemt spoedig contact op.",
      sendAnother: "Nog een aanvraag versturen",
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
      ...EN_UI.privacyPage,
      backHome: "Terug naar GVS Consulting",
      eyebrow: "PRIVACYVERKLARING",
      title: "Privacy & verwerking van aanvragen",
      subtitle: "Hoe GVS Consulting omgaat met berichten via het contactformulier.",
    },
  },
  ar: {
    ...EN_UI,
    navCta: "تواصل",
    openMenuLabel: "فتح قائمة التنقل",
    closeMenuLabel: "إغلاق القائمة",
    languageLabel: "اللغة",
    drawer: {
      closeButton: "إغلاق",
      exploreScope: "النطاق التحليلي والتحديات",
      challengesHeading: "أنواع التحديات التي نعالجها",
      methodologyHeading: "المنهجية التحليلية والتشغيلية",
      deliverablesHeading: "المخرجات المهيكلة",
      previousItem: "السابق",
      nextItem: "المجال التالي",
      discussFocus: "ناقش هذا المجال",
    },
    leadership: {
      cardEyebrow: "قيادة GVS",
      inquireLabel: "تواصل مع القيادة",
    },
    formFeedback: {
      ...EN_UI.formFeedback,
      requiredError: "يرجى استكمال جميع الحقول المطلوبة.",
      nameError: "يرجى إدخال الاسم (حرفان على الأقل).",
      emailError: "يرجى إدخال بريد إلكتروني صحيح.",
      orgError: "يرجى إدخال اسم الجهة أو 'عميل خاص'.",
      bottleneckError: "يرجى اختيار مجال الاستفسار.",
      messageError: "يرجى كتابة نبذة لا تقل عن 20 حرفاً.",
      privacyError: "يرجى الموافقة على إشعار الخصوصية قبل الإرسال.",
      notConfiguredTitle: "إرسال البريد المباشر قيد التفعيل",
      notConfiguredBody:
        "تم التحقق من صحة بياناتك بنجاح، غير أن تفعيل الإرسال الفوري ينتظر إعداد خادم البريد من قِبل مالك الموقع.",
      successTitle: "تم استلام الاستفسار",
      successBody: "شكراً لتواصلك مع GVS Consulting. ستتم مراجعة رسالتك والرد عليك قريباً.",
      duplicateTitle: "تم الإرسال مسبقاً",
      duplicateBody: "لقد استلمنا رسالتك بالفعل. يرجى الانتظار قليلاً قبل إعادة الإرسال.",
      errorTitle: "تعذر الإرسال",
      errorFallback: "تعذر إتمام الطلب حالياً. يرجى المحاولة مرة أخرى بعد قليل.",
      sendAnother: "إرسال استفسار آخر",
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
      ...EN_UI.privacyPage,
      backHome: "العودة إلى GVS Consulting",
      eyebrow: "سياسة الخصوصية",
      title: "الخصوصية ومعالجة الاستفسارات",
      subtitle: "كيف تتعامل GVS Consulting مع الرسائل الواردة عبر نموذج التواصل.",
    },
  },
};
