export interface ArchitectureNode {
  step: string;
  label: string;
  sub: string;
  detail: string;
  snippet: string;
}

export interface ArchitectureFlow {
  title: string;
  subtitle: string;
  nodes: ArchitectureNode[];
  payloadPreview: string;
}

export interface ProjectPlate {
  src: string;
  label: string;
  caption: string;
}

export interface CodeSpecimen {
  filename: string;
  language: string;
  title: string;
  explanation: string;
  snippet: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  clientOrContext: string;
  category: string;
  platform: "web" | "mobile";
  teamContext: string;
  year: string;
  role: string;
  timeline: string;
  flagship: boolean;
  surfaceColor: string;
  accentColor: string;
  summary: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  link: string;
  repo: string;
  video?: string;
  award?: string;
  coverImage?: string;
  architectureDiagram?: ArchitectureFlow;
  detail: {
    shortOverview: string;
    problem: string;
    solution: string;
    ownership: string[];
    features: string[];
    techStack: { name: string; icon: string; purpose: string }[];
    process: { title: string; description: string }[];
    challenges: { title: string; description: string }[];
    results: string;
    images: string[];
    plates?: ProjectPlate[];
    codeSpecimen?: CodeSpecimen;
  };
}

export const HERO_DATA = {
  name: "Ade Nugroho",
  role: "Creative Front-End Engineer",
  subRole: "Interactive Interfaces & Server-Driven UI",
  location: "Malang, Indonesia",
  availability: "Available for Full-Time & Internship",
  email: "adenugroho3112@gmail.com",
  manifesto:
    "I engineer web interfaces where architectural precision meets tactile motion — bridging enterprise Server-Driven UI systems at Suitmedia with award-winning interactive storytelling.",
  subManifesto:
    "Information Technology undergraduate at Universitas Brawijaya (3.87 GPA) & Laboratory Assistant mentoring 50+ students in modern web engineering.",
  socials: [
    {
      name: "GitHub",
      label: "github.com/adenugii",
      url: "https://github.com/adenugii",
    },
    {
      name: "LinkedIn",
      label: "linkedin.com/in/adenugroho",
      url: "https://linkedin.com/in/adenugroho",
    },
    {
      name: "Email",
      label: "adenugroho3112@gmail.com",
      url: "mailto:adenugroho3112@gmail.com",
    },
  ],
};

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Selected Work", href: "#work" },
  { name: "Archive", href: "#archive" },
  { name: "Recognition", href: "#recognition" },
  { name: "Contact", href: "#contact" },
];

export const DISCIPLINES = [
  {
    number: "01",
    title: "Interactive Front-End & Motion",
    description:
      "Choreographing fluid 60fps transitions, scroll-linked narratives, and responsive design systems that feel physical rather than static.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Lenis"],
  },
  {
    number: "02",
    title: "Enterprise & Server-Driven UI",
    description:
      "Architecting dynamic component registries driven by headless CMS schemas, resilient API adapters, and production-grade state management.",
    stack: ["Nuxt.js", "Vue.js", "Sitecore JSS", "REST APIs", "Schema Validation"],
  },
  {
    number: "03",
    title: "Cross-Platform & Applied Tech",
    description:
      "Translating complex product flows across native Android, geospatial mapping, generative AI pipelines, and smart-contract commerce.",
    stack: ["Kotlin", "Jetpack Compose", "Node.js", "Leaflet / GeoJSON", "Firebase", "Solidity"],
  },
];

export const PROJECTS: ProjectItem[] = [
  // --- FLAGSHIP 01: SlotReality ---
  {
    id: "01",
    title: "SlotReality",
    slug: "slotreality",
    clientOrContext: "ITECHNO CUP 2025",
    category: "Interactive Simulation",
    platform: "web",
    teamContext: "Team of 3 · Lead Front-End & Motion",
    year: "2025",
    role: "Front-End & Motion Engineer",
    timeline: "5-Hour National Hackathon",
    flagship: true,
    surfaceColor: "#171512",
    accentColor: "#F59E0B",
    summary:
      "An experiential anti-gambling simulation built under a strict 5-hour hackathon sprint — combining rigged-odds GSAP reel mechanics with an interactive provincial data map of Indonesia.",
    metrics: [
      { value: "2nd Place", label: "National Front-End" },
      { value: "5 Hours", label: "End-to-End Build" },
      { value: "34 Prov.", label: "Interactive SVG Map" },
    ],
    tags: ["Next.js", "GSAP", "Framer Motion", "Tailwind CSS"],
    link: "https://slot-reality.vercel.app/",
    repo: "https://github.com/adenugii/SlotReality",
    award: "2nd Place · ITECHNO CUP 2025",
    coverImage: "/projects/slotreality-1.png",
    detail: {
      shortOverview:
        "An interactive web campaign exposing the psychological traps and rigged mathematics of online gambling. Built in a strict 5-hour national hackathon, it uses experiential learning so users feel the illusion of winning firsthand.",
      problem:
        "Conventional anti-gambling campaigns rely on static warnings that fail to communicate the emotional pull of 'near-miss' psychology. Our challenge was to ship an impactful interactive simulation in just 5 hours.",
      solution:
        "We engineered a playable rigged slot machine paired with scrollytelling and an interactive provincial data map of Indonesia — contrasting dopamine triggers against real socioeconomic divorce and debt statistics.",
      ownership: [
        "Engineered the playable rigged-odds slot engine and GSAP deceleration reel physics from scratch.",
        "Built the zero-dependency interactive 34-province Indonesia SVG choropleth map with hover/click drill-down.",
        "Directed responsive scrollytelling pacing and branching narrative endings under a strict 5-hour hackathon clock.",
      ],
      features: [
        "Playable Rigged-Odds Slot Machine Simulation",
        "Interactive Provincial Data Map of Indonesia",
        "Scroll-Driven Emotional Narrative & Branching Endings",
        "Digital Literacy & Recovery Hotline Hub",
      ],
      techStack: [
        { name: "Next.js", icon: "SiNextdotjs", purpose: "Component architecture and fast static delivery." },
        { name: "GSAP", icon: "SiGreensock", purpose: "Timeline-driven reel physics and near-miss choreography." },
        { name: "Framer Motion", icon: "SiFramer", purpose: "Section transitions and micro-interactions." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", purpose: "High-speed responsive UI styling during the 5h sprint." },
      ],
      process: [
        { title: "Data Narrative", description: "Synthesized Indonesian demographic and divorce-rate reports into a stark narrative arc." },
        { title: "Emotional Art Direction", description: "Designed the visual transition from bright casino allure to sobering reality." },
        { title: "Parallel Module Build", description: "Constructed Hero, SVG Indonesia Map, and Slot Engine concurrently." },
        { title: "GSAP Choreography", description: "Tuned reel deceleration curves, rigged probability math, and scroll triggers." },
      ],
      challenges: [
        {
          title: "The 5-Hour Clock",
          description:
            "Delivering custom game logic, interactive provincial mapping, and responsive polish in 5 hours required ruthless scoping and zero-bloat animation primitives.",
        },
        {
          title: "Zero-Library SVG Data Map",
          description:
            "Built interactive provincial hover/selection directly over lightweight SVG paths to keep bundle size tiny and frame rates locked at 60fps.",
        },
        {
          title: "Designing Ethical Near-Miss Math",
          description:
            "Calibrated spin outcomes so users experience an early artificial win followed by controlled near-misses — demonstrating rigged house edges without encouraging real play.",
        },
      ],
      results:
        "Won 2nd Place in the National Front-End Development Category at ITECHNO CUP 2025, praised by judges for turning passive awareness into visceral experiential learning.",
      images: [
        "/projects/slotreality-1.png",
        "/projects/slotreality-4.png",
        "/projects/slotreality-7.png",
        "/projects/slotreality-10.png",
        "/projects/slotreality-13.png",
        "/projects/slotreality-16.png",
      ],
      plates: [
        {
          src: "/projects/slotreality-1.png",
          label: "Cross-Device Experience",
          caption: "Responsive presentation across desktop, tablet, and mobile viewports engineered within 5 hours.",
        },
        {
          src: "/projects/slotreality-4.png",
          label: "Scroll-Driven Opening",
          caption: "GSAP ScrollTrigger narrative reveal pulling the viewer from bright allure into the underlying trap.",
        },
        {
          src: "/projects/slotreality-7.png",
          label: "Rigged Slot Simulation",
          caption: "Playable slot machine with artificial early-win baiting and psychological continue-vs-stop prompts.",
        },
        {
          src: "/projects/slotreality-10.png",
          label: "34-Province SVG Choropleth",
          caption: "Zero-library interactive SVG map visualizing regional online gambling intensity from Google Trends data.",
        },
        {
          src: "/projects/slotreality-13.png",
          label: "Reflective Interlude",
          caption: "Minimalist typographic pacing giving users a quiet moment to absorb the statistical reality.",
        },
        {
          src: "/projects/slotreality-16.png",
          label: "Consequence Branching",
          caption: "Interactive decision ending contrasting recovery choices against escalating financial losses.",
        },
      ],
      codeSpecimen: {
        filename: "lib/rigged-engine.ts",
        language: "TypeScript",
        title: "Progressive Near-Miss Probability Curve",
        explanation:
          "Models the classic predatory 'honeymoon phase' — letting new players taste an early win on spin 1–2 before silently tightening real win odds while boosting near-miss reel stops.",
        snippet: `export function resolveRiggedSpin(spinCount: number): SpinOutcome {
  // Early bait win to trigger initial dopamine hook
  if (spinCount === 1) return { result: "small-win", multiplier: 1.4 };

  const houseEdge = Math.min(0.94, 0.55 + spinCount * 0.08);
  const roll = Math.random();

  if (roll > houseEdge) return { result: "small-win", multiplier: 1.1 };
  // 65% of losses land one symbol off to simulate "almost won"
  return roll > houseEdge * 0.35
    ? { result: "near-miss", multiplier: 0 }
    : { result: "loss", multiplier: 0 };
}`,
      },
    },
  },

  // --- FLAGSHIP 02: Corporate Banking Web Portal (Suitmedia) ---
  {
    id: "02",
    title: "Corporate Banking Portal",
    slug: "corporate-banking",
    clientOrContext: "Suitmedia · Enterprise Banking",
    category: "Server-Driven UI Architecture",
    platform: "web",
    teamContext: "Enterprise Front-End Squad · Suitmedia",
    year: "2026",
    role: "Front-End Developer Intern",
    timeline: "Jan — Jun 2026 · Suitmedia",
    flagship: true,
    surfaceColor: "#111722",
    accentColor: "#38BDF8",
    summary:
      "Dynamic Server-Driven UI web portal engineered for a major corporate bank during my Suitmedia internship — rendering arbitrary page layouts seamlessly from Sitecore JSS headless CMS payloads.",
    metrics: [
      { value: "SDUI", label: "Dynamic Layout Engine" },
      { value: "0-Deploy", label: "CMS Page Composition" },
      { value: "Enterprise", label: "Banking Grade QA" },
    ],
    tags: ["Nuxt.js", "Sitecore JSS", "Vue.js", "Tailwind CSS"],
    link: "#",
    repo: "#",
    architectureDiagram: {
      title: "Server-Driven UI Rendering Pipeline",
      subtitle: "Click any pipeline stage below to inspect how headless Sitecore JSS schemas compile into live Nuxt.js banking interfaces without redeployments.",
      nodes: [
        {
          step: "01",
          label: "Sitecore JSS CMS",
          sub: "Editorial layout & copy authoring",
          detail:
            "Banking content authors assemble product pages, FX widgets, and regulatory disclaimers visually inside Sitecore Experience Editor without touching code.",
          snippet: `// Sitecore Layout Service Endpoint
GET /sitecore/api/layout/render/jss?item=/corporate/cash-management&sc_lang=en
Headers: { "sc_apikey": "<enterprise-key>", "Cache-Control": "s-maxage=60" }`,
        },
        {
          step: "02",
          label: "Layout JSON Tree",
          sub: "Typed placeholder & field schema",
          detail:
            "Sitecore returns a recursive placeholder tree containing ordered component identifiers, localized field dictionaries, and optional nested child slots.",
          snippet: `{
  "route": "/corporate/cash-management",
  "placeholders": {
    "main": [
      { "componentName": "EnterpriseHero", "fields": { "theme": "navy", "cta": "Schedule Advisory" } },
      { "componentName": "LiveFXMatrix", "fields": { "currencies": ["USD", "SGD", "EUR"], "interval": 30 } },
      { "componentName": "ComplianceAccordion", "fields": { "region": "ID-OJK" } }
    ]
  }
}`,
        },
        {
          step: "03",
          label: "Nuxt Dynamic Registry",
          sub: "Runtime component resolution",
          detail:
            "A centralized Nuxt component map resolves each `componentName` lazily while stripping malformed or empty fields before mounting Vue components.",
          snippet: `const COMPONENT_REGISTRY: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  EnterpriseHero: defineAsyncComponent(() => import("~/components/blocks/EnterpriseHero.vue")),
  LiveFXMatrix: defineAsyncComponent(() => import("~/components/blocks/LiveFXMatrix.vue")),
  ComplianceAccordion: defineAsyncComponent(() => import("~/components/blocks/ComplianceAccordion.vue")),
};

export const resolveBlock = (name: string) => COMPONENT_REGISTRY[name] ?? null;`,
        },
        {
          step: "04",
          label: "Resilient Banking UI",
          sub: "Validated props & SSR output",
          detail:
            "Every block enforces defensive defaults, consistent vertical rhythm regardless of neighboring blocks, and full SSR hydration verified across enterprise browser matrices.",
          snippet: `<template>
  <section v-for="(block, i) in safeBlocks" :key="block.uid ?? i" :data-block="block.componentName">
    <component :is="resolveBlock(block.componentName)" v-bind="normalizeFields(block.fields)" />
  </section>
</template>`,
        },
      ],
      payloadPreview: `{
  "route": "/corporate/cash-management",
  "placeholders": {
    "main": [
      { "componentName": "EnterpriseHero", "fields": { "theme": "navy", "cta": "Schedule Advisory" } },
      { "componentName": "LiveFXMatrix", "fields": { "currencies": ["USD", "SGD", "EUR"], "interval": 30 } },
      { "componentName": "ComplianceAccordion", "fields": { "region": "ID-OJK" } }
    ]
  }
}`,
    },
    detail: {
      shortOverview:
        "A fully dynamic, Server-Driven UI web portal built for a major corporate banking institution during my internship at Suitmedia. Page layouts and component trees are composed at runtime from Sitecore JSS headless CMS payloads.",
      problem:
        "Enterprise banking divisions frequently launch new products, regulatory notices, and campaigns. Hardcoded page templates create engineering bottlenecks whenever marketing teams need custom layout combinations.",
      solution:
        "Engineered a Server-Driven UI architecture in Nuxt.js integrated with Sitecore JSS. Rather than hardcoding routes, the frontend parses recursive JSON component trees and resolves modular Vue components dynamically with defensive fallback guards.",
      ownership: [
        "Built modular, self-healing Vue/Nuxt UI blocks mapped directly to Sitecore JSS placeholder contracts.",
        "Implemented defensive prop adapters to gracefully handle nullable, localized, or partial CMS responses during SSR.",
        "Collaborated with QA & backend engineers to enforce pixel-accurate responsive parity across strict enterprise banking specs.",
      ],
      features: [
        "Runtime Server-Driven UI Component Resolver",
        "Sitecore JSS Headless CMS Integration",
        "Defensive Prop Fallbacks & Schema Guards",
        "Pixel-Accurate Cross-Browser Banking UI",
      ],
      techStack: [
        { name: "Nuxt.js", icon: "SiNuxtdotjs", purpose: "SSR routing, SEO, and dynamic component orchestration." },
        { name: "Vue.js", icon: "SiVuedotjs", purpose: "Modular reactive UI primitives." },
        { name: "Sitecore JSS", icon: "SiJavascript", purpose: "Enterprise headless CMS layout contract." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", purpose: "Consistent design-token slicing across viewports." },
      ],
      process: [
        { title: "Schema Mapping", description: "Audited Sitecore JSS placeholder contracts and designed the Nuxt component registry." },
        { title: "Modular Component Build", description: "Built self-contained banking blocks capable of rendering in any vertical sequence." },
        { title: "Defensive Guardrails", description: "Handled optional, missing, or malformed CMS fields without breaking page SSR." },
        { title: "Enterprise QA", description: "Verified responsive fidelity across strict banking browser and viewport matrices." },
      ],
      challenges: [
        {
          title: "Arbitrary Component Ordering",
          description:
            "Because CMS authors can stack any block next to another, spacing tokens, contrast boundaries, and missing-data fallbacks had to be completely self-healing.",
        },
        {
          title: "SSR Hydration Safety on Partial Payloads",
          description:
            "Draft CMS entries often omit nested media or CTA links; every Vue block was guarded with typed field extractors so server HTML and client hydration never diverged.",
        },
        {
          title: "Strict Corporate Design Compliance",
          description:
            "Balanced dynamic editorial freedom against rigid banking brand guidelines using constrained theme variants instead of arbitrary inline styles.",
        },
      ],
      results:
        "Empowered the bank's content and product teams to assemble and publish new corporate pages autonomously without waiting on frontend release cycles.",
      images: [],
      codeSpecimen: {
        filename: "composables/useSitecoreField.ts",
        language: "TypeScript",
        title: "Defensive Sitecore Field Extractor",
        explanation:
          "Prevents SSR crashes when editorial teams leave optional CMS fields blank or publish draft schemas mid-campaign.",
        snippet: `export function readTextField(
  fields: Record<string, { value?: unknown }> | undefined,
  key: string,
  fallback = ""
): string {
  const raw = fields?.[key]?.value;
  return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : fallback;
}

export function filterValidPlaceholders<T extends { componentName?: string }>(
  items: unknown,
  registry: Record<string, unknown>
): T[] {
  if (!Array.isArray(items)) return [];
  return items.filter(
    (item): item is T => Boolean(item?.componentName && registry[item.componentName])
  );
}`,
      },
    },
  },

  // --- FLAGSHIP 03: PrediAI ---
  {
    id: "03",
    title: "PrediAI",
    slug: "prediai",
    clientOrContext: "GEMASTIK XVIII National Finals",
    category: "AI Mobile Healthcare",
    platform: "mobile",
    teamContext: "Team of 3 · Sole Android Front-End Engineer",
    year: "2025",
    role: "Mobile Front-End Engineer",
    timeline: "2-Month Competition Build",
    flagship: true,
    surfaceColor: "#121A1B",
    accentColor: "#2DD4BF",
    summary:
      "Needle-free early diabetes screening Android application analyzing tongue and nail visual biomarkers via Deep Learning — selected as a Top 20 National Finalist at GEMASTIK XVIII.",
    metrics: [
      { value: "Top 20", label: "GEMASTIK XVIII" },
      { value: "94.98%", label: "Nail Model Accuracy" },
      { value: "0 Needles", label: "Non-Invasive Flow" },
    ],
    tags: ["Kotlin", "Jetpack Compose", "FastAPI", "Gemini AI"],
    link: "#",
    repo: "https://github.com/dzikrimr/prediai-app",
    award: "Top 20 Finalist · GEMASTIK XVIII",
    coverImage: "/projects/prediai-1.png",
    detail: {
      shortOverview:
        "A non-invasive mobile diabetes screening system created for Indonesia's premier ICT competition, GEMASTIK XVIII. Users photograph their tongue or nails for automated YOLO + MobileNetV2 biomarker analysis.",
      problem:
        "Fear of needles, clinic costs, and limited rural access cause millions to delay early diabetes screening until complications emerge.",
      solution:
        "Crafted a guided Jetpack Compose mobile interface orchestrating precision camera capture, FastAPI Deep Learning inference (YOLO cropping + MobileNetV2 classification), OCR lab report interpretation, and Gemini health guidance.",
      ownership: [
        "Architected and sliced the entire native Android UI in Kotlin & Jetpack Compose with unidirectional state flows.",
        "Engineered the guided tongue/nail capture workflow and multi-stage async screening states connected to FastAPI.",
        "Integrated Firebase patient history, OCR lab report breakdown UI, Gemini health chat, and Google Maps clinic locator.",
      ],
      features: [
        "Guided Tongue & Nail Biomarker Camera UX",
        "OCR + LLM Medical Lab Report Breakdown",
        "Context-Aware Gemini Health Assistant",
        "Nearby Clinic Locator via Google Maps",
      ],
      techStack: [
        { name: "Kotlin", icon: "SiKotlin", purpose: "Type-safe Android architecture and coroutine flows." },
        { name: "Jetpack Compose", icon: "SiJetpackcompose", purpose: "Declarative native UI, custom camera overlays, and state animations." },
        { name: "FastAPI", icon: "SiPostman", purpose: "Inference API serving YOLO & MobileNetV2 models." },
        { name: "Firebase", icon: "SiFirebase", purpose: "Authentication and patient screening history." },
      ],
      process: [
        { title: "Concurrent Engineering", description: "Sliced the full Jetpack Compose interface in parallel with model training." },
        { title: "Repository Orchestration", description: "Unified camera capture, FastAPI inference, Gemini API, and Maps into clean async states." },
        { title: "National Finals Pitch", description: "Validated end-to-end UX latency and presented at GEMASTIK XVIII Finals." },
      ],
      challenges: [
        {
          title: "Multi-Stage Async UX",
          description:
            "Chaining image upload, YOLO region detection, biomarker classification, and generative explanation required crystal-clear progress states so patients never felt anxious.",
        },
        {
          title: "Consistent Biomarker Photo Framing",
          description:
            "Deep Learning accuracy drops sharply on blurry or poorly framed photos; built step-by-step capture instructions and preview verification before firing inference.",
        },
        {
          title: "Parallel Frontend & ML Delivery",
          description:
            "Developed against mocked inference contracts first so UI refinement and clinical UX testing never waited on model retraining cycles.",
        },
      ],
      results:
        "Selected among the Top 20 National Finalists at GEMASTIK XVIII with 94.98% nail and 91.07% tongue classification accuracy.",
      images: [
        "/projects/prediai-1.png",
        "/projects/prediai-2.png",
        "/projects/prediai-3.png",
      ],
      plates: [
        {
          src: "/projects/prediai-1.png",
          label: "Product Identity & Stack",
          caption: "PrediAI mobile ecosystem combining Kotlin Jetpack Compose, TensorFlow/PyTorch models, Firebase, Google Maps, and Gemini AI.",
        },
        {
          src: "/projects/prediai-2.png",
          label: "Dashboard, AI Chat, Lab OCR & Schedule",
          caption: "Core patient flows: risk overview dashboard, contextual Gemini consultation, PDF/photo lab report analysis, and daily checkup reminders.",
        },
        {
          src: "/projects/prediai-3.png",
          label: "Guided Screening & Biomarker Results",
          caption: "Step-by-step nail/tongue framing instructions, confidence score breakdown, nearby clinic recommendations, and longitudinal risk trend charts.",
        },
      ],
      codeSpecimen: {
        filename: "ui/screening/ScreeningUiState.kt",
        language: "Kotlin",
        title: "Sealed Multi-Stage Inference State Machine",
        explanation:
          "Models every camera-to-diagnosis transition explicitly in Jetpack Compose so patients always see transparent status feedback and safe retry paths.",
        snippet: `sealed interface ScreeningUiState {
  data object Idle : ScreeningUiState
  data class Capturing(val target: BiomarkerTarget) : ScreeningUiState
  data class Analyzing(val stageLabel: String, val progress: Float) : ScreeningUiState
  data class Result(
    val riskLevel: RiskTier,
    val confidence: Float,
    val summary: String,
    val nearbyClinics: List<ClinicPin>
  ) : ScreeningUiState
  data class Error(val message: String, val recoverable: Boolean = true) : ScreeningUiState
}`,
      },
    },
  },

  // --- FLAGSHIP 04: Qnectify ---
  {
    id: "04",
    title: "Qnectify",
    slug: "qnectify",
    clientOrContext: "HOLOGY 8.0 Innovation",
    category: "Gamified AI EdTech",
    platform: "web",
    teamContext: "Team of 3 · Full-Stack Front-End Lead",
    year: "2025",
    role: "Full-Stack Front-End Engineer",
    timeline: "Competition · HOLOGY 8.0",
    flagship: true,
    surfaceColor: "#131B16",
    accentColor: "#34D399",
    summary:
      "Decoupled gamified learning platform transforming dense study PDFs into page-cited interactive quizzes with XP and live leaderboards — winning 1st Honorable Mention at HOLOGY 8.0.",
    metrics: [
      { value: "Harapan 1", label: "HOLOGY 8.0 Award" },
      { value: "Page-Cited", label: "Anti-Hallucination AI" },
      { value: "Decoupled", label: "Next.js + Node API" },
    ],
    tags: ["Next.js", "Node.js", "Gemini API", "Tailwind CSS"],
    link: "https://qnectify-cyan.vercel.app/",
    repo: "https://github.com/adenugii/Qnectify",
    award: "1st Honorable Mention · HOLOGY 8.0",
    coverImage: "/projects/qnectify-1.png",
    detail: {
      shortOverview:
        "An AI-powered EdTech web application that converts uploaded PDF textbooks into verifiable, gamified quizzes complete with streaks, XP progression, and competitive leaderboards.",
      problem:
        "Educators spend hours writing assessment questions manually, while generic LLM quiz tools frequently hallucinate claims ungrounded in the syllabus.",
      solution:
        "Separated the Next.js interactive client from a dedicated Node.js backend, enforcing page-citation prompt schemas on Gemini API outputs so every quiz answer references its exact source page.",
      ownership: [
        "Built the Next.js gamified quiz loop, XP/badge reward surfaces, and Study Squad collaborative dashboard.",
        "Designed the decoupled Node.js PDF ingestion & Gemini JSON-schema validation pipeline.",
        "Implemented structured answer-review breakdowns citing exact textbook context for missed questions.",
      ],
      features: [
        "Instant PDF-to-Quiz Pipeline",
        "Mandatory Source-Page Citation Guardrail",
        "XP Streaks, Badges & Study Squad Leaderboards",
        "Decoupled Client-Server Architecture",
      ],
      techStack: [
        { name: "Next.js", icon: "SiNextdotjs", purpose: "Responsive game-like quiz interface and client state." },
        { name: "Node.js", icon: "SiNodedotjs", purpose: "REST API managing quiz generation, XP, and leaderboards." },
        { name: "Gemini API", icon: "SiPostman", purpose: "Structured PDF question extraction with citations." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", purpose: "Tactile gamified UI tokens." },
      ],
      process: [
        { title: "Gamification UX", description: "Designed low-friction quiz loops inspired by modern language apps." },
        { title: "Full-Stack Build", description: "Developed Next.js views alongside Node.js scoring and PDF endpoints." },
        { title: "Citation Verification", description: "Added strict JSON output schemas requiring PDF page references." },
      ],
      challenges: [
        {
          title: "Grounding Generative Output",
          description:
            "Eliminated off-topic questions by constraining prompts to cite exact PDF page indices and rejecting malformed responses.",
        },
        {
          title: "Decoupling Heavy PDF Parsing from UI",
          description:
            "Moved PDF chunking and Gemini generation into a dedicated Node.js service so Next.js client interactions remained crisp and responsive.",
        },
        {
          title: "Balancing Fun vs Academic Rigor",
          description:
            "Paired Duolingo-inspired XP streaks and badges with detailed post-quiz explanations so gamification reinforced comprehension instead of blind guessing.",
        },
      ],
      results:
        "Awarded 1st Honorable Mention (Juara Harapan 1) in Software Innovation at HOLOGY 8.0.",
      images: [
        "/projects/qnectify-1.png",
        "/projects/qnectify-3.png",
        "/projects/qnectify-5.png",
        "/projects/qnectify-8.png",
        "/projects/qnectify-10.png",
      ],
      plates: [
        {
          src: "/projects/qnectify-1.png",
          label: "Landing & Value Proposition",
          caption: "Clean entry point introducing automatic PDF-to-quiz conversion with XP, levels, and achievement badges.",
        },
        {
          src: "/projects/qnectify-3.png",
          label: "Interactive Quiz Flow",
          caption: "Timed quiz execution screen with instant progress feedback and distraction-free question hierarchy.",
        },
        {
          src: "/projects/qnectify-5.png",
          label: "Post-Quiz Review & XP Rewards",
          caption: "Accuracy breakdown, unlocked achievements, XP progression, and detailed explanations for every missed question.",
        },
        {
          src: "/projects/qnectify-8.png",
          label: "Study Squad & Group Leaderboard",
          caption: "Collaborative classroom groups tracking shared quiz pools, active members, and top XP performers.",
        },
        {
          src: "/projects/qnectify-10.png",
          label: "Quiz Creation & History",
          caption: "Upload workflow and personal quiz archive allowing students to revisit weak topics effortlessly.",
        },
      ],
      codeSpecimen: {
        filename: "server/validators/quizSchema.ts",
        language: "TypeScript",
        title: "Strict Page-Cited AI Question Guardrail",
        explanation:
          "Rejects any Gemini-generated quiz item lacking a verifiable source page index or explanation before saving to the student session.",
        snippet: `export interface GroundedQuestion {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  sourcePage: number;
  explanation: string;
}

export function validateCitedQuiz(raw: unknown[], totalPages: number): GroundedQuestion[] {
  return raw.filter((q): q is GroundedQuestion => {
    const item = q as Partial<GroundedQuestion>;
    return (
      typeof item.prompt === "string" &&
      Array.isArray(item.options) &&
      item.options.length === 4 &&
      typeof item.sourcePage === "number" &&
      item.sourcePage >= 1 &&
      item.sourcePage <= totalPages &&
      Boolean(item.explanation?.trim())
    );
  });
}`,
      },
    },
  },

  // --- ARCHIVE 05: Capital Market Web Platform (Suitmedia) ---
  {
    id: "05",
    title: "Capital Market Platform",
    slug: "capital-market",
    clientOrContext: "Suitmedia · Financial Sector",
    category: "Enterprise UAT & API Sync",
    platform: "web",
    teamContext: "Enterprise Maintenance Squad · Suitmedia",
    year: "2026",
    role: "Front-End Developer Intern",
    timeline: "Jan — Jun 2026 · Suitmedia",
    flagship: false,
    surfaceColor: "#14181D",
    accentColor: "#60A5FA",
    summary:
      "Resolved release-blocking REST API synchronization bugs, state mutations, and high-density UI regressions during UAT for an enterprise capital market system.",
    metrics: [
      { value: "0 Blockers", label: "Post-UAT Sign-Off" },
      { value: "Nuxt + Vue", label: "Enterprise Codebase" },
      { value: "UAT Pass", label: "On-Time Release" },
    ],
    tags: ["Nuxt.js", "Vue.js", "REST API"],
    link: "#",
    repo: "#",
    architectureDiagram: {
      title: "Enterprise UAT Stabilization Pipeline",
      subtitle: "Click any triage stage below to inspect how release-blocking API contract mismatches and store race conditions were isolated and fixed.",
      nodes: [
        {
          step: "01",
          label: "UAT Blocker Triage",
          sub: "Severity-ranked QA tickets",
          detail:
            "Audited QA reproduction steps and separated visual layout regressions from asynchronous REST payload mismatches blocking client sign-off.",
          snippet: `// UAT Triage Matrix
[P0-CRITICAL] Ledger filter triggers stale pagination overwrite on fast tab switch
[P0-CRITICAL] Empty nullable financial field crashes formatted currency cell
[P1-HIGH]     Sticky table columns misalign on 1280px enterprise laptop viewports`,
        },
        {
          step: "02",
          label: "REST Payload Audit",
          sub: "Contract & error-code alignment",
          detail:
            "Traced live network responses against frontend TypeScript models, wrapping inconsistent backend payloads in a clean normalization adapter.",
          snippet: `export async function syncMarketLedger(params: LedgerQuery) {
  const response = await apiClient.get("/v2/market/positions", { params });
  if (!response.ok) return createSafeLedgerFallback(response.code);
  return normalizeFinancialRows(response.data);
}`,
        },
        {
          step: "03",
          label: "Store Mutation Guard",
          sub: "Deterministic reactive updates",
          detail:
            "Eliminated race conditions using request cancellation tokens and immutable row updates so rapid filter changes never rendered out-of-order financial rows.",
          snippet: `let activeController: AbortController | null = null;

export async function fetchPositionsSafe(filter: LedgerQuery) {
  activeController?.abort();
  activeController = new AbortController();
  return apiClient.get("/v2/market/positions", {
    params: filter,
    signal: activeController.signal,
  });
}`,
        },
        {
          step: "04",
          label: "Production Release",
          sub: "On-schedule stakeholder sign-off",
          detail:
            "Verified every resolved ticket directly with backend engineers and QA leads, delivering zero-regression release clearance ahead of launch.",
          snippet: `// Regression Sign-Off Summary
✓ Zero stale-response races under rapid tab/filter switching
✓ Graceful fallback cells for nullable financial metrics
✓ Verified responsive table integrity across desktop breakpoints`,
        },
      ],
      payloadPreview: `export async function syncMarketLedger(params: LedgerQuery) {
  const response = await apiClient.get("/v2/market/positions", { params });
  if (!response.ok) return createSafeLedgerFallback(response.code);
  return normalizeFinancialRows(response.data);
}`,
    },
    detail: {
      shortOverview:
        "An enterprise data management platform serving Indonesia's capital market ecosystem. I joined during the high-stakes User Acceptance Testing (UAT) phase at Suitmedia to eliminate critical release blockers.",
      problem:
        "Complex financial endpoints and dense tabular views suffered from payload mismatches, state mutation race conditions, and layout regressions blocking production launch.",
      solution:
        "Rapidly mapped the unfamiliar Nuxt.js repository, traced failing REST API contracts, stabilized reactive store updates, and restored pixel alignment across responsive breakpoints.",
      ownership: [
        "Diagnosed and resolved release-blocking UAT frontend defects across an existing large-scale Nuxt/Vue repository.",
        "Hardened financial table adapters against nullable API payloads, error states, and rapid-filter race conditions.",
        "Coordinated directly with QA and backend teams to validate zero side effects prior to stakeholder sign-off.",
      ],
      features: [
        "Financial REST API Payload Normalization",
        "Deterministic Reactive State Fixes",
        "Graceful Error & Empty-State Recovery",
        "High-Density Financial UI Alignment",
      ],
      techStack: [
        { name: "Nuxt.js", icon: "SiNuxtdotjs", purpose: "Enterprise Vue application framework." },
        { name: "Vue.js", icon: "SiVuedotjs", purpose: "Reactive data tables and state management." },
        { name: "REST API", icon: "SiPostman", purpose: "High-volume capital market data endpoints." },
      ],
      process: [
        { title: "Triage", description: "Ranked UAT defects by business criticality and release impact." },
        { title: "API Tracing", description: "Inspected network payloads and standardized response adapters." },
        { title: "Regression QA", description: "Verified zero side effects alongside backend and QA teams." },
      ],
      challenges: [
        {
          title: "Surgical Debugging Under Deadline",
          description:
            "Onboarding onto a large pre-existing financial codebase mid-UAT required reading unfamiliar state flows fast and shipping regression-free fixes.",
        },
        {
          title: "Eliminating Stale Async Overwrites",
          description:
            "Users rapidly toggling filter tabs triggered overlapping REST calls; introducing abortable fetch guards ensured the latest query always won cleanly.",
        },
      ],
      results:
        "Cleared every assigned critical UAT blocker, securing a smooth and timely production sign-off.",
      images: [],
      codeSpecimen: {
        filename: "utils/normalizeFinancialRow.ts",
        language: "TypeScript",
        title: "Safe Financial Cell Normalizer",
        explanation:
          "Prevents NaN or undefined crashes inside high-density market tables when backend endpoints return partial historical data.",
        snippet: `export function formatMarketMetric(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return "—";
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(parsed);
}`,
      },
    },
  },

  // --- ARCHIVE 06: Karangrejo Digital Village ---
  {
    id: "06",
    title: "Karangrejo Digital Village",
    slug: "karangrejo",
    clientOrContext: "Desa Karangrejo, Blitar",
    category: "Civic GeoJSON Portal",
    platform: "web",
    teamContext: "MMD UB Group 15 · Lead Front-End Engineer",
    year: "2025",
    role: "Lead Front-End Engineer",
    timeline: "Live Production · MMD UB",
    flagship: false,
    surfaceColor: "#141918",
    accentColor: "#38BDF8",
    summary:
      "Official live public portal (karangrejoblitar.com) featuring GeoJSON village boundary mapping and a custom zero-friction news CMS for village staff.",
    metrics: [
      { value: "Live .com", label: "Official Civic Site" },
      { value: "GeoJSON", label: "Territory Mapping" },
      { value: "Staff CMS", label: "Zero-Code Updates" },
    ],
    tags: ["Next.js", "Leaflet", "GeoJSON", "Node.js"],
    link: "https://karangrejoblitar.com/",
    repo: "https://github.com/adenugii/WebKarangrejo",
    coverImage: "/projects/karangrejo-1.png",
    detail: {
      shortOverview:
        "The official digital information platform for Karangrejo Village in Blitar, deployed as a permanent civic asset by MMD Group 15 Universitas Brawijaya.",
      problem:
        "The village had no official web presence for public transparency or local tourism, and needed an admin dashboard simple enough for non-technical staff.",
      solution:
        "Built an SEO-optimized Next.js public portal with interactive Leaflet + GeoJSON territory boundaries, backed by a streamlined Node.js news CMS.",
      ownership: [
        "Led the Next.js public portal architecture, SEO metadata, and mobile-first civic layout for karangrejoblitar.com.",
        "Processed raw territorial GeoJSON coordinates into an interactive Leaflet boundary & village-landmark map.",
        "Designed the simplified admin news publishing interface and conducted hands-on training for village officials.",
      ],
      features: [
        "Interactive GeoJSON Village Boundary Map",
        "Simplified Staff News Publishing CMS",
        "Local Tourism & UMKM Directory",
        "Demographic & Village Officials Ledger",
      ],
      techStack: [
        { name: "Next.js", icon: "SiNextdotjs", purpose: "Fast public portal and search indexing." },
        { name: "Leaflet", icon: "SiJavascript", purpose: "OpenStreetMap + custom GeoJSON polygon rendering." },
        { name: "Node.js", icon: "SiNodedotjs", purpose: "Decoupled admin API for village news." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", purpose: "Accessible mobile-first civic layout." },
      ],
      process: [
        { title: "Field Discovery", description: "Interviewed the Village Head and staff to gather real administrative workflows." },
        { title: "Portal & Map Build", description: "Processed raw GeoJSON boundary coordinates and built the Next.js + Node stack." },
        { title: "Staff Handover", description: "Trained village officials to publish news independently on karangrejoblitar.com." },
      ],
      challenges: [
        {
          title: "Designing for Non-Technical Operators",
          description:
            "Stripped the admin CMS down to essential fields so village staff could publish announcements confidently after one workshop.",
        },
        {
          title: "SSR Compatibility with Leaflet Maps",
          description:
            "Dynamically imported Leaflet client-side with a skeleton map stage so Next.js server rendering stayed fast without window-reference errors.",
        },
      ],
      results:
        "Adopted as the official Karangrejo Village website, continuing to serve residents and visitors in production.",
      images: [
        "/projects/karangrejo-1.png",
        "/projects/karangrejo-3.png",
        "/projects/karangrejo-6.png",
        "/projects/karangrejo-9.png",
        "/projects/karangrejo-11.png",
      ],
      plates: [
        {
          src: "/projects/karangrejo-1.png",
          label: "Official Civic Portal Home",
          caption: "Public-facing homepage deployed on karangrejoblitar.com for village transparency and tourism.",
        },
        {
          src: "/projects/karangrejo-3.png",
          label: "Village Profile & Governance",
          caption: "Structured overview of village leadership, administrative divisions, and public statistics.",
        },
        {
          src: "/projects/karangrejo-6.png",
          label: "GeoJSON Territory Map",
          caption: "Interactive Leaflet polygon layer outlining exact administrative village boundaries.",
        },
        {
          src: "/projects/karangrejo-9.png",
          label: "Local UMKM & Tourism Directory",
          caption: "Highlighting community enterprises and regional attractions to support local economic growth.",
        },
        {
          src: "/projects/karangrejo-11.png",
          label: "Streamlined Staff News CMS",
          caption: "Zero-friction publishing panel built specifically so non-technical village staff can update news autonomously.",
        },
      ],
      codeSpecimen: {
        filename: "components/map/VillageBoundaryMap.tsx",
        language: "TypeScript",
        title: "SSR-Safe Dynamic GeoJSON Map Loader",
        explanation:
          "Loads Leaflet strictly on the browser and fits map bounds automatically to Karangrejo's custom GeoJSON polygon.",
        snippet: `const DynamicLeafletMap = dynamic(() => import("./LeafletCanvas"), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse bg-neutral-900" />,
});

export function fitVillageBounds(map: L.Map, geoJson: GeoJSON.FeatureCollection) {
  const layer = L.geoJSON(geoJson, {
    style: { color: "#111111", weight: 2, fillOpacity: 0.14 },
  }).addTo(map);
  map.fitBounds(layer.getBounds(), { padding: [24, 24] });
}`,
      },
    },
  },

  // --- ARCHIVE 07: SENTINEL Marketplace ---
  {
    id: "07",
    title: "SENTINEL Marketplace",
    slug: "sentinel",
    clientOrContext: "Web3 Warranty Commerce",
    category: "Blockchain E-Commerce",
    platform: "web",
    teamContext: "Capstone Team · Front-End & Web3 Engineer",
    year: "2025",
    role: "Front-End & Web3 Engineer",
    timeline: "Capstone · Grade A",
    flagship: false,
    surfaceColor: "#17141F",
    accentColor: "#A78BFA",
    summary:
      "Hybrid fiat-to-Web3 gadget storefront minting tamper-proof ERC-721 NFT warranty certificates on Ethereum Sepolia upon Midtrans checkout.",
    metrics: [
      { value: "ERC-721", label: "On-Chain Warranty" },
      { value: "Optimistic", label: "Zero-Wait Checkout" },
      { value: "Grade A", label: "Capstone Distinction" },
    ],
    tags: ["Next.js", "Solidity", "Midtrans", "Express.js"],
    link: "https://sentinel-gadget.vercel.app/",
    repo: "https://github.com/adenugii/Sentinel",
    coverImage: "/projects/sentinel-1.png",
    detail: {
      shortOverview:
        "An e-commerce marketplace eliminating counterfeit gadget warranties by pairing familiar Midtrans fiat payments with automated Ethereum ERC-721 digital twin certificates.",
      problem:
        "Paper receipts and warranty cards in secondary electronics markets are easily forged, lost, or disputed.",
      solution:
        "Bridged a Next.js storefront with Midtrans webhooks, Express.js, and Solidity smart contracts on Sepolia — using optimistic UI states to hide block confirmation latency.",
      ownership: [
        "Built the Next.js e-commerce storefront, Midtrans Snap checkout flow, and real-time warranty verification lookup.",
        "Authored the ERC-721 warranty token contract storing immutable device serial metadata on Ethereum Sepolia.",
        "Engineered optimistic mint-queue polling so buyers experience Web2 checkout speed with Web3 cryptographic proof.",
      ],
      features: [
        "Automated ERC-721 Warranty Minting",
        "One-Click Etherscan Proof Verification",
        "Midtrans Payment Gateway Checkout",
        "Optimistic Async Minting Status Queue",
      ],
      techStack: [
        { name: "Next.js", icon: "SiNextdotjs", purpose: "Storefront UX and optimistic transaction states." },
        { name: "Solidity", icon: "SiSolidity", purpose: "ERC-721 smart contract for transferable warranties." },
        { name: "Express.js", icon: "SiNodedotjs", purpose: "Payment webhook listener and Web3 signer." },
        { name: "Midtrans", icon: "SiPostman", purpose: "Indonesian fiat payment checkout." },
      ],
      process: [
        { title: "Smart Contract Schema", description: "Modeled serial numbers and warranty expiry on ERC-721 tokens." },
        { title: "Fiat-to-Chain Bridge", description: "Triggered Sepolia minting automatically from verified Midtrans webhooks." },
        { title: "Optimistic UI", description: "Kept buyer checkout instantaneous while polling block confirmations." },
      ],
      challenges: [
        {
          title: "Masking Blockchain Latency",
          description:
            "Designed an optimistic receipt state that updates live once the Sepolia transaction hash confirms.",
        },
        {
          title: "Zero-Wallet Onboarding for Everyday Buyers",
          description:
            "Abstracted gas fees and wallet signing through a server-side relayer triggered by Midtrans webhooks so non-crypto shoppers could still receive on-chain warranty proofs.",
        },
      ],
      results:
        "Earned a Grade A capstone distinction for applying NFTs to real consumer warranty verification.",
      images: [
        "/projects/sentinel-1.png",
        "/projects/sentinel-3.png",
        "/projects/sentinel-6.png",
        "/projects/sentinel-8.png",
        "/projects/sentinel-10.png",
      ],
      plates: [
        {
          src: "/projects/sentinel-1.png",
          label: "Storefront Landing",
          caption: "Consumer electronics marketplace introducing tamper-proof blockchain warranty certificates.",
        },
        {
          src: "/projects/sentinel-3.png",
          label: "Product Catalog & Serial Specs",
          caption: "Device detail interface pairing retail pricing with verified on-chain warranty duration.",
        },
        {
          src: "/projects/sentinel-6.png",
          label: "Midtrans Fiat Checkout",
          caption: "Familiar Indonesian fiat payment flow triggering backend ERC-721 minting automatically.",
        },
        {
          src: "/projects/sentinel-8.png",
          label: "Optimistic Minting Receipt",
          caption: "Live order state updating seamlessly as the Ethereum Sepolia transaction confirms.",
        },
        {
          src: "/projects/sentinel-10.png",
          label: "On-Chain Warranty Verification",
          caption: "One-click serial lookup & Etherscan transaction proof for transparent resale trust.",
        },
      ],
      codeSpecimen: {
        filename: "hooks/useWarrantyConfirmation.ts",
        language: "TypeScript",
        title: "Optimistic Sepolia Receipt Poller",
        explanation:
          "Shows an immediate order receipt after Midtrans settlement while polling until the ERC-721 transaction hash locks on-chain.",
        snippet: `export type MintStatus = "minting" | "confirmed" | "failed";

export async function pollWarrantyTx(orderId: string): Promise<{ status: MintStatus; txHash?: string }> {
  const res = await fetch(\`/api/warranties/\${orderId}/status\`, { cache: "no-store" });
  if (!res.ok) return { status: "minting" };
  const data = await res.json();
  return data.txHash ? { status: "confirmed", txHash: data.txHash } : { status: "minting" };
}`,
      },
    },
  },

  // --- ARCHIVE 08: EasyGo Inclusive Maps ---
  {
    id: "08",
    title: "EasyGo — Inclusive Maps",
    slug: "easygo",
    clientOrContext: "Accessible Navigation",
    category: "Crowdsourced Geospatial",
    platform: "web",
    teamContext: "Capstone Team · Front-End Engineer",
    year: "2025",
    role: "Front-End Engineer",
    timeline: "Capstone · Grade A",
    flagship: false,
    surfaceColor: "#121A1A",
    accentColor: "#2DD4BF",
    summary:
      "Accessibility-first crowdsourced mapping platform featuring Web Speech voice navigation, OSRM routing, and moderated facility verification.",
    metrics: [
      { value: "Voice UX", label: "Web Speech Search" },
      { value: "2-Stage", label: "Verified Pins" },
      { value: "0 Licensing", label: "Open OSM + OSRM" },
    ],
    tags: ["React", "Leaflet", "Firebase", "Web Speech API"],
    link: "https://easygoid.netlify.app/",
    repo: "https://github.com/muktiabdii/easygo-web",
    video: "https://www.youtube.com/watch?v=ePuniTHnorA&t=1s",
    coverImage: "/projects/easygo-1.png",
    detail: {
      shortOverview:
        "A crowdsourced accessibility map helping people with disabilities locate verified ramps, tactile paving, and accessible restrooms with hands-free voice search.",
      problem:
        "Mainstream navigation apps omit granular disability infrastructure, while unmoderated community maps suffer from unreliable pins.",
      solution:
        "Combined React, Leaflet, OpenStreetMap, and OSRM routing with Web Speech API voice search and a two-stage Firebase admin moderation queue.",
      ownership: [
        "Engineered the accessible React + Leaflet map interface, custom facility markers, and OSRM route polylines.",
        "Implemented hands-free Web Speech API Indonesian voice search with visual listening feedback.",
        "Built the two-stage Firebase moderation dashboard gating community submissions before live publication.",
      ],
      features: [
        "Interactive OpenStreetMap & Custom Pins",
        "Hands-Free Web Speech API Voice Search",
        "Admin-Verified Crowdsourcing Queue",
        "OSRM Fastest Accessible Route Plotting",
      ],
      techStack: [
        { name: "React", icon: "SiReact", purpose: "Map interface and moderation dashboard." },
        { name: "Leaflet", icon: "SiJavascript", purpose: "Lightweight open-source map rendering." },
        { name: "Firebase", icon: "SiFirebase", purpose: "Realtime pending/verified location database." },
        { name: "Web Speech API", icon: "SiHtml5", purpose: "Voice-activated destination search." },
      ],
      process: [
        { title: "Accessibility Audit", description: "Focused on high-contrast controls and voice-first destination input." },
        { title: "Geospatial Stack", description: "Integrated Leaflet markers with OSRM turn-by-turn polylines." },
        { title: "Moderation Queue", description: "Gated public pins behind an admin verification workflow." },
      ],
      challenges: [
        {
          title: "Crowdsourced Data Trust",
          description:
            "Prevented spam submissions via a Firebase staging collection reviewed by moderators before public map publication.",
        },
        {
          title: "Zero-Cost Geospatial Routing",
          description:
            "Replaced paid commercial map APIs by orchestrating OpenStreetMap tiles, Nominatim geocoding, and OSRM routing cleanly in the client.",
        },
      ],
      results:
        "Achieved Grade A in Advanced Web Application Development with zero proprietary map licensing costs.",
      images: [
        "/projects/easygo-1.png",
        "/projects/easygo-2.png",
        "/projects/easygo-3.png",
        "/projects/easygo-4.png",
        "/projects/easygo-5.png",
      ],
      plates: [
        {
          src: "/projects/easygo-1.png",
          label: "Accessible Navigation Hub",
          caption: "High-contrast entry interface built around inclusive urban mobility discovery.",
        },
        {
          src: "/projects/easygo-2.png",
          label: "Verified Accessibility Pins",
          caption: "OpenStreetMap + Leaflet view categorizing wheelchair ramps, tactile paths, and restrooms.",
        },
        {
          src: "/projects/easygo-3.png",
          label: "Voice Search & OSRM Routing",
          caption: "Hands-free Web Speech API destination input plotting accessible turn-by-turn routes.",
        },
        {
          src: "/projects/easygo-4.png",
          label: "Community Facility Contribution",
          caption: "Structured submission form allowing citizens to document disability infrastructure.",
        },
        {
          src: "/projects/easygo-5.png",
          label: "Admin Verification Queue",
          caption: "Two-stage Firebase moderation board ensuring only verified pins appear publicly.",
        },
      ],
      codeSpecimen: {
        filename: "hooks/useVoiceDestination.ts",
        language: "TypeScript",
        title: "Accessible Web Speech Recognition Hook",
        explanation:
          "Wraps browser speech recognition with graceful feature detection so mobility-impaired users can search destinations hands-free.",
        snippet: `export function startVoiceQuery(onTranscript: (text: string) => void) {
  const SpeechAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechAPI) return null;

  const recognition = new SpeechAPI();
  recognition.lang = "id-ID";
  recognition.interimResults = false;
  recognition.onresult = (event: SpeechRecognitionEvent) => {
    const spoken = event.results[0]?.[0]?.transcript?.trim();
    if (spoken) onTranscript(spoken);
  };
  recognition.start();
  return recognition;
}`,
      },
    },
  },

  // --- ARCHIVE 09: CalorEase ---
  {
    id: "09",
    title: "CalorEase",
    slug: "calorease",
    clientOrContext: "Multi-API Health Hub",
    category: "System Integration & AI",
    platform: "web",
    teamContext: "Capstone Team · Front-End & Integration Lead",
    year: "2025",
    role: "Front-End & Integration Engineer",
    timeline: "Capstone · Grade A",
    flagship: false,
    surfaceColor: "#1B1512",
    accentColor: "#FB923C",
    summary:
      "Unified nutrition platform normalizing disparate third-party recipe and marketplace APIs through a typed Next.js adapter layer and Gemini assistant.",
    metrics: [
      { value: "3 APIs", label: "Unified Schema Layer" },
      { value: "Grade A", label: "System Integration" },
      { value: "AI Chat", label: "Nutrition Guardrail" },
    ],
    tags: ["Next.js", "Gemini AI", "REST API"],
    link: "#",
    repo: "https://github.com/dzikrimr/CalorEase",
    coverImage: "/projects/calorease-1.png",
    detail: {
      shortOverview:
        "A centralized Next.js health ecosystem merging daily calorie tracking, public recipe aggregation, healthy product discovery, and a context-aware Gemini nutritionist.",
      problem:
        "Combining multiple external REST APIs with mismatched JSON structures often leaks brittle data shapes directly into UI components.",
      solution:
        "Implemented a clean Next.js adapter layer that normalizes external recipe and commerce responses into unified TypeScript contracts alongside a nutrition-tuned Gemini chatbot.",
      ownership: [
        "Designed canonical TypeScript nutrition models decoupling UI components from third-party API quirks.",
        "Built the Next.js server adapter layer aggregating external recipe, calorie, and marketplace endpoints.",
        "Implemented the nutrition-scoped Gemini AI consultant UI and unified daily calorie tracker.",
      ],
      features: [
        "Typed Multi-API Normalization Layer",
        "Nutrition-Tuned Gemini AI Consultant",
        "Real-Time Recipe & Product Discovery",
        "Unified Monolithic Next.js App",
      ],
      techStack: [
        { name: "Next.js", icon: "SiNextdotjs", purpose: "UI rendering and server-side API normalization." },
        { name: "Gemini API", icon: "SiPostman", purpose: "Context-grounded dietary guidance." },
        { name: "Tailwind CSS", icon: "SiTailwindcss", purpose: "Cohesive cross-module interface." },
      ],
      process: [
        { title: "Contract Design", description: "Defined canonical TypeScript models decoupled from third-party JSON shapes." },
        { title: "Adapter Engineering", description: "Built resilient server fetchers with fallback normalization." },
        { title: "AI Guardrails", description: "System-prompted Gemini for practical, nutrition-scoped responses." },
      ],
      challenges: [
        {
          title: "Inconsistent External Payloads",
          description:
            "Isolated third-party schema quirks inside server adapters so UI components stayed clean and predictable.",
        },
        {
          title: "Resilient Fallback on Rate-Limited APIs",
          description:
            "Added per-source timeout & empty-state guards so an outage in one external recipe API never broke the user's daily calorie dashboard.",
        },
      ],
      results:
        "Earned Grade A in System Integration Technology for clean multi-service orchestration.",
      images: [
        "/projects/calorease-1.png",
        "/projects/calorease-4.png",
        "/projects/calorease-7.png",
        "/projects/calorease-10.png",
        "/projects/calorease-13.png",
      ],
      plates: [
        {
          src: "/projects/calorease-1.png",
          label: "Nutrition Ecosystem Home",
          caption: "Unified wellness dashboard linking daily intake tracking, recipes, and AI consultation.",
        },
        {
          src: "/projects/calorease-4.png",
          label: "Daily Calorie Tracker",
          caption: "Macro and daily calorie logging powered by normalized nutrition contracts.",
        },
        {
          src: "/projects/calorease-7.png",
          label: "Aggregated Recipe Discovery",
          caption: "External recipe API responses transformed into a consistent, searchable card schema.",
        },
        {
          src: "/projects/calorease-10.png",
          label: "Healthy Marketplace Integration",
          caption: "Cross-service healthy product recommendations mapped into the same UI contract.",
        },
        {
          src: "/projects/calorease-13.png",
          label: "Gemini Nutrition Consultant",
          caption: "System-prompted AI assistant delivering practical dietary guidance grounded in user goals.",
        },
      ],
      codeSpecimen: {
        filename: "lib/adapters/nutritionAdapter.ts",
        language: "TypeScript",
        title: "Canonical Multi-API Nutrition Adapter",
        explanation:
          "Maps heterogeneous external recipe & marketplace JSON schemas into one predictable UI contract with safe numeric defaults.",
        snippet: `export interface UnifiedMealItem {
  id: string;
  title: string;
  calories: number;
  source: "recipe-api" | "marketplace-api";
}

export function normalizeExternalMeal(raw: Record<string, unknown>, source: UnifiedMealItem["source"]): UnifiedMealItem {
  const kcal = Number(raw.calories ?? raw.kcal ?? raw.energy ?? 0);
  return {
    id: String(raw.id ?? raw._id ?? crypto.randomUUID()),
    title: String(raw.title ?? raw.name ?? "Untitled Meal"),
    calories: Number.isFinite(kcal) ? Math.round(kcal) : 0,
    source,
  };
}`,
      },
    },
  },
];

export const EXPERIENCE = [
  {
    period: "Jan — Jun 2026 · Completed",
    role: "Front-End Developer Intern",
    organization: "Suitmedia Kreasi Indonesia",
    location: "Indonesia",
    summary:
      "Completed a 6-month engineering internship building dynamic Server-Driven UI modules in Nuxt.js & Sitecore JSS for a corporate banking portal, and resolving critical UAT API/UI blockers for an enterprise capital market platform.",
    proofImage: "/me.jpg",
    proofCaption: "Suitmedia Enterprise Front-End Engineering",
  },
  {
    period: "Aug 2025 — Jun 2026",
    role: "Laboratory Teaching Assistant",
    organization: "FILKOM Universitas Brawijaya",
    location: "Malang, ID",
    summary:
      "Mentored 50+ undergraduates across Modern Web Development and Algorithms & Data Structures — leading weekly code reviews, debugging clinics, and Git workflow standards.",
    proofImage: "/gallery/asprak-paw.jpeg",
    proofCaption: "Mentoring Web App Development @ FILKOM UB",
  },
  {
    period: "2023 — Present",
    role: "B.Sc. in Information Technology (3.87 GPA)",
    organization: "Universitas Brawijaya",
    location: "Malang, ID",
    summary:
      "Specializing in Human-Computer Interaction and Front-End Engineering while representing the university at national software innovation finals.",
    proofImage: "/gallery/asprak-asd.jpeg",
    proofCaption: "FILKOM Universitas Brawijaya · GPA 3.87 / 4.00",
  },
];

export const AWARDS = [
  {
    year: "2025",
    honor: "2nd Place Winner",
    competition: "ITECHNO CUP 2025 — National Front-End Dev",
    projectTitle: "SlotReality",
    projectSlug: "slotreality",
    proofImage: "/gallery/itechno.png",
    certificateImage: "/gallery/sertif-itechno.png",
  },
  {
    year: "2025",
    honor: "Top 20 National Finalist",
    competition: "GEMASTIK XVIII — Software Development",
    projectTitle: "PrediAI",
    projectSlug: "prediai",
    proofImage: "/gallery/gemastik.jpeg",
  },
  {
    year: "2025",
    honor: "1st Honorable Mention",
    competition: "HOLOGY 8.0 — Software Innovation",
    projectTitle: "Qnectify",
    projectSlug: "qnectify",
    proofImage: "/gallery/sertif-hology.jpg",
  },
];

export const GALLERY_ITEMS = [
  {
    src: "/gallery/itechno.png",
    caption: "Awarding Night — 2nd Place ITECHNO CUP 2025 (Jakarta)",
    tag: "National Podium",
  },
  {
    src: "/gallery/gemastik.jpeg",
    caption: "GEMASTIK XVIII National Software Development Finalist",
    tag: "National Finals",
  },
  {
    src: "/gallery/asprak-paw.jpeg",
    caption: "Web Application Development Lab Assistant — FILKOM UB",
    tag: "Mentorship",
  },
  {
    src: "/gallery/sertif-itechno.png",
    caption: "Official Winner Certificate — ITECHNO CUP 2025",
    tag: "Recognition",
  },
  {
    src: "/gallery/asprak-asd.jpeg",
    caption: "Algorithms & Data Structures Lab Assistant — FILKOM UB",
    tag: "Mentorship",
  },
  {
    src: "/gallery/sertif-hology.jpg",
    caption: "1st Honorable Mention (Juara Harapan 1) — HOLOGY 8.0",
    tag: "Recognition",
  },
];
