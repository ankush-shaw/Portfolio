export type ProjectCategory = "All" | "Web & UI" | "Web3" | "IoT & Concept";

export interface OrbitNode {
  id: string;
  label: string;
  fullName: string;
  layer: string;
  detail: string;
  ring: number; // 1 inner, 2 outer
  angleDeg: number;
}

export interface ArchitectureNode {
  step: string;
  label: string;
  tech: string;
  detail: string;
}

export interface EngineeringNotes {
  constraint: string;
  whyThisStack: string;
  nextIteration: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  year: string;
  role: string;
  categories: Exclude<ProjectCategory, "All">[];
  tags: string[];
  summary: string;
  problem: string;
  built: string;
  highlights: string[];
  highlightMetric: { value: string; label: string };
  image: string;
  darkCard?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  note?: string;
  architecture?: ArchitectureNode[];
  engineeringNotes?: EngineeringNotes;
}

export interface CapabilityRow {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  tools: string[];
  metric: { value: string; label: string };
  tint: string;
  snippet: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  org: string;
  detail: string;
  year: string;
  bg: string;
  fg: string;
  muted: string;
  href?: string;
}

export interface LabItem {
  index: string;
  title: string;
  badge: string;
  description: string;
  stack: string[];
  status: string;
  href?: string;
  githubUrl?: string;
}

export interface ProcessStep {
  step: string;
  label: string;
  title: string;
  description: string;
  variant: "photo" | "dark" | "light";
  image?: string;
}

export interface EducationEntry {
  period: string;
  label: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * =========================================================================
 *  ANKUSH SHAW — VERIFIED PORTFOLIO DATA (Single Source of Truth)
 * =========================================================================
 *  Compiled directly from ankush_shaw_portfolio_details.md.
 *  Update email / resumeUrl / [VERIFY] items anytime in this one file.
 */
export const PROFILE = {
  brand: "ANKUSH.DEV",
  firstName: "ANKUSH",
  lastName: "SHAW",
  fullName: "Ankush Shaw",
  initials: "AS",
  roleLabel: "FULL-STACK DEVELOPER & CREATIVE ENGINEER",
  email: "ankushshaw764@gmail.com",
  location: "West Bengal, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST · GMT+5:30",
  availability: "Open for Internships & Projects",
  availabilityShort: "INTERNSHIPS · 2027",
  resumeUrl: "/Ankush_Shaw_Resume.pdf",
  resumeMeta: "B.TECH CSE · CLASS OF 2029",
  heroSubtitle:
    "Full-stack student building clean React apps, Web3 demos, and IoT prototypes.",
  cardIntroPre: "Hi, I'm Ankush. I build ",
  cardIntroAccent: "fast, thoughtful",
  cardIntroPost: " web and hardware products.",
  manifesto:
    "Responsive interfaces, decentralized apps, and connected hardware — built to ship.",
  openTo: [
    "Software Internships",
    "Frontend / UI Roles",
    "Full-Stack Builds",
    "Hackathon Collabs",
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/ankush-shaw",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/ankush-shaw-091a26386/",
    },
  ],
  stats: [
    { value: 1, suffix: "st", label: "Data Drift, Jadavpur Univ.", sub: "GLOSA Bharat" },
    { value: 2, suffix: "×", label: "Ideathon Winner", sub: "Product & tech pitches" },
    { value: 6, suffix: "+", label: "Featured Builds & Concepts", sub: "Web, Web3 & IoT" },
    { value: 9.11, suffix: "", decimals: 2, label: "1st Sem CGPA", sub: "B.Tech CSE · NIT" },
  ],
  orbitNodes: [
    {
      id: "react",
      label: "REACT",
      fullName: "React",
      layer: "FRONTEND",
      detail: "Interactive dashboards, components & clean UI flows",
      ring: 2,
      angleDeg: 32,
    },
    {
      id: "ts",
      label: "TS",
      fullName: "TypeScript",
      layer: "LANGUAGE",
      detail: "Actively building typed React & web applications",
      ring: 2,
      angleDeg: 145,
    },
    {
      id: "js",
      label: "JS",
      fullName: "JavaScript",
      layer: "CORE WEB",
      detail: "DOM logic, async APIs & responsive interactions",
      ring: 1,
      angleDeg: 25,
    },
    {
      id: "tailwind",
      label: "CSS",
      fullName: "Tailwind CSS",
      layer: "STYLING",
      detail: "Responsive grid layouts & tactile design tokens",
      ring: 1,
      angleDeg: 195,
    },
    {
      id: "python",
      label: "PY",
      fullName: "Python",
      layer: "DSA & LOGIC",
      detail: "Problem solving & Data Structures practice",
      ring: 2,
      angleDeg: 215,
    },
    {
      id: "stellar",
      label: "WEB3",
      fullName: "Stellar / Soroban",
      layer: "DECENTRALIZED",
      detail: "Testnet dApps, wallet flows & quiz mechanics",
      ring: 2,
      angleDeg: 300,
    },
    {
      id: "esp32",
      label: "IOT",
      fullName: "ESP32",
      layer: "HARDWARE",
      detail: "Hall sensors, RGB LEDs, buzzer & local Wi-Fi UI",
      ring: 1,
      angleDeg: 320,
    },
  ] satisfies OrbitNode[],
  platformCounts: [
    { name: "HTML & CSS", count: "Core" },
    { name: "JavaScript", count: "Core" },
    { name: "React", count: "UI Builds" },
    { name: "TypeScript", count: "Learning" },
    { name: "Tailwind CSS", count: "Styling" },
    { name: "Python & DSA", count: "Active" },
    { name: "Stellar / Soroban", count: "Web3" },
    { name: "ESP32 & IoT", count: "Prototype" },
  ],
  tickerItems: [
    "REACT",
    "TYPESCRIPT",
    "TAILWIND CSS",
    "JAVASCRIPT",
    "PYTHON",
    "STELLAR",
    "SOROBAN",
    "ESP32",
    "ARDUINO",
    "GIT & GITHUB",
    "VERCEL",
    "CLOUDFLARE PAGES",
  ],
  waveItems: "REACT ✦ TYPESCRIPT ✦ STELLAR ✦ PYTHON ✦ ESP32",
  roleCycle: ["DEVELOPER", "BUILDER", "ENGINEER", "CREATOR"],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "glosa-bharat",
    index: "01",
    title: "GLOSA Bharat",
    subtitle: "Green Light Optimal Speed Advisory Dashboard",
    status: "1st Place · Data Drift",
    year: "2026",
    role: "Frontend UI & Dashboard Development",
    categories: ["Web & UI"],
    tags: ["Frontend UI", "Dashboard", "Smart Mobility", "Cloudflare Pages"],
    summary:
      "A smart traffic-signal assistance dashboard presenting recommended vehicle speeds and signal countdowns to help reduce avoidable stops at intersections.",
    problem:
      "Drivers often approach urban intersections without knowing the signal phase, leading to unnecessary braking, idling, and fuel waste.",
    built:
      "Contributed the frontend interface and live dashboard experience displaying speed advisories and countdown visuals, while the broader team explored future IoT/traffic-signal integration.",
    highlights: [
      "Optimal speed recommendation & signal countdown UI",
      "Clean, readable dashboard layout for quick glance checks",
      "Won 1st Place at Jadavpur University's Data Drift event",
      "Deployed publicly on Cloudflare Pages",
    ],
    highlightMetric: { value: "1st", label: "Data Drift, Jadavpur Univ." },
    image: "/images/project-pulseboard.jpg",
    darkCard: false,
    liveUrl: "https://glosa-frontend.pages.dev/dashboard",
    githubUrl: "https://github.com/ashishh-tech/GLOSA-BHARAT",
    note: "Concept & software dashboard prototype — not a city-wide deployed traffic system.",
    architecture: [
      { step: "01", label: "Signal Inputs", tech: "Simulated / Telemetry", detail: "Represents intersection timing phases, distance-to-signal, and current approach speed." },
      { step: "02", label: "Speed Advisory Logic", tech: "Client Calculations", detail: "Maps remaining green/red countdown windows to an easy-to-read recommended speed range." },
      { step: "03", label: "Dashboard UI", tech: "Frontend Dashboard", detail: "High-contrast glanceable cards displaying optimal speed, countdown timers, and corridor status." },
      { step: "04", label: "Static Hosting", tech: "Cloudflare Pages", detail: "Edge-deployed frontend for fast demo access during judging and follow-ups." },
    ],
    engineeringNotes: {
      constraint: "Keeping speed advisories readable in under a second while balancing countdown timers and status indicators.",
      whyThisStack: "A lightweight frontend deployed on Cloudflare Pages kept iteration ultra-fast during the Jadavpur University hackathon.",
      nextIteration: "Pair the dashboard with live MQTT/WebSocket feeds from real sensor nodes and route-level map overlays.",
    },
  },
  {
    slug: "decentralized-quiz-app",
    index: "02",
    title: "Decentralized Quiz App",
    subtitle: "Stellar & Soroban Testnet dApp",
    status: "Live Testnet Demo",
    year: "2026",
    role: "Developer (Rise In / GDG Context)",
    categories: ["Web3", "Web & UI"],
    tags: ["Stellar", "Soroban", "Web3", "Vercel"],
    summary:
      "A Web3 quiz application exploring decentralized participation, testnet wallet workflows, and leaderboard concepts built on the Stellar ecosystem.",
    problem:
      "Most quiz platforms lock participation and scoring inside closed databases — I wanted to explore how blockchain tooling fits a familiar web app.",
    built:
      "Built and deployed the web interface and explored wallet connection flows (Freighter, Albedo, xBull, Hana) and Soroban testnet interactions in a bootcamp/community setting.",
    highlights: [
      "Interactive quiz interface deployed on Vercel",
      "Explored Stellar & Soroban testnet workflows",
      "Leaderboard and participation UI concepts",
      "Shortlisted in Builder Sprint · Stellar Journey (June 2026)",
    ],
    highlightMetric: { value: "Web3", label: "Stellar & Soroban Testnet" },
    image: "/images/project-relay.jpg",
    darkCard: true,
    liveUrl: "https://decentralized-quiz-app.vercel.app/",
    githubUrl: "https://github.com/ankush-shaw/DecentralizedQuizApp-2.0",
    note: "Built on testnet for learning and hackathon/bootcamp exploration.",
    architecture: [
      { step: "01", label: "Wallet Connect", tech: "Freighter / Albedo / xBull", detail: "Users connect a Stellar testnet wallet to identify participation without traditional passwords." },
      { step: "02", label: "Quiz Interface", tech: "React Web App", detail: "Interactive question flow, instant selection feedback, and clear testnet status prompts." },
      { step: "03", label: "Contract Flow", tech: "Stellar & Soroban", detail: "Explores signing and recording quiz/leaderboard actions against testnet smart-contract workflows." },
      { step: "04", label: "Deployment", tech: "Vercel", detail: "Public preview link making it effortless to share and review during Builder Sprint." },
    ],
    engineeringNotes: {
      constraint: "Designing a friendly quiz UX when wallet extensions, approvals, and testnet states add extra user friction.",
      whyThisStack: "Stellar + Soroban gave low-fee, beginner-friendly smart-contract tooling alongside a fast React/Vercel frontend.",
      nextIteration: "Add transaction-history feedback, stricter error recovery for rejected wallet prompts, and verified on-chain score proofs.",
    },
  },
  {
    slug: "pilltrack-smart-pill-box",
    index: "03",
    title: "PillTrack",
    subtitle: "ESP32 Four-Compartment Smart Pill Box",
    status: "Hardware Prototype",
    year: "2026",
    role: "IoT & Local Web Dashboard Builder",
    categories: ["IoT & Concept"],
    tags: ["ESP32", "Hall Sensors", "RGB LEDs", "Local Wi-Fi UI"],
    summary:
      "A low-cost four-compartment medicine organizer prototype combining Hall-effect compartment sensors, LED/buzzer reminders, and a local Wi-Fi dashboard.",
    problem:
      "Cloud-dependent smart pill boxes are expensive and require constant internet. This college IoT project keeps everything running over local Wi-Fi.",
    built:
      "Designed and tested the prototype workflow pairing ESP32 Wi-Fi connectivity, NTP time sync, compartment-state sensing, LED/buzzer alerts, and a browser dashboard.",
    highlights: [
      "4 compartments with Hall-effect sensors & magnets",
      "RGB LED states: taken (green), due (blue), overdue (red)",
      "Buzzer reminder alerts & local Wi-Fi browser dashboard",
      "Tested HTTP endpoints for schedule management (prototype)",
    ],
    highlightMetric: { value: "4", label: "Smart Compartments" },
    image: "/images/project-opspulse.jpg",
    darkCard: false,
    note: "College IoT prototype in development/testing — not a certified medical device.",
    architecture: [
      { step: "01", label: "Sensors & Magnets", tech: "Hall-Effect × 4", detail: "Detects physical open/close transitions for each of the four medicine compartments." },
      { step: "02", label: "Controller Logic", tech: "ESP32 + NTP Sync", detail: "Tracks dose windows locally over Wi-Fi, syncing real time without paid cloud servers." },
      { step: "03", label: "Physical Feedback", tech: "RGB LEDs + Buzzer", detail: "Color-codes taken (green), due (blue), and overdue (red) alongside buzzer reminders." },
      { step: "04", label: "Local Dashboard", tech: "Wi-Fi HTTP Endpoints", detail: "Browser UI connected directly to the ESP32 for managing schedules and viewing slot status." },
    ],
    engineeringNotes: {
      constraint: "Keeping costs low and avoiding external cloud dependencies while staying reliable over local Wi-Fi.",
      whyThisStack: "ESP32 combines Wi-Fi, GPIO pins, and an embedded HTTP server on one affordable board.",
      nextIteration: "Add persistent flash storage for schedules across power cuts and cleaner mobile-first controls on the local dashboard.",
    },
  },
  {
    slug: "decentralized-auction-app",
    index: "04",
    title: "Decentralized Auction",
    subtitle: "Web3 Auction Workflow Exploration",
    status: "Exploration",
    year: "2026",
    role: "Developer",
    categories: ["Web3"],
    tags: ["Stellar", "Soroban", "Web3 Concept"],
    summary:
      "An ongoing exploration of decentralized auction lifecycles and transparent bidding logic within the Stellar/Soroban ecosystem.",
    problem:
      "Understanding how time-bound bidding and trust-minimized settlement can map onto smart-contract workflows.",
    built:
      "Early exploration and architecture planning as part of continued Web3 learning following the Decentralized Quiz App.",
    highlights: [
      "Exploring bidding state transitions on decentralized infrastructure",
      "Planned wallet-connected frontend workflow",
      "Repository & live demo links ready to attach once finalized",
    ],
    highlightMetric: { value: "dApp", label: "In Exploration" },
    image: "/images/project-ledger.jpg",
    darkCard: true,
    note: "Early exploration — details will be updated once shipped.",
    architecture: [
      { step: "01", label: "Auction Lifecycle", tech: "State Planning", detail: "Maps open, active-bid, deadline-reached, and settled auction states cleanly." },
      { step: "02", label: "Wallet Identity", tech: "Stellar Testnet", detail: "Uses wallet addresses to distinguish bidders and prevent spoofed submissions." },
      { step: "03", label: "Contract Rules", tech: "Soroban Concepts", detail: "Explores transparent bid validation, minimum increments, and time-bound closure." },
      { step: "04", label: "Frontend Flow", tech: "React UI (Planned)", detail: "Live countdown timer, bid history feed, and clear wallet-status feedback." },
    ],
    engineeringNotes: {
      constraint: "Modeling edge cases like simultaneous bids near the deadline and failed wallet signatures.",
      whyThisStack: "Continuing with Stellar/Soroban builds directly on lessons from the Decentralized Quiz App.",
      nextIteration: "Ship a minimal end-to-end testnet demo and publish full repository documentation.",
    },
  },
  {
    slug: "pageforge-builder",
    index: "05",
    title: "PageForge",
    subtitle: "Mini Visual Website Builder (No AI)",
    status: "Concept & Architecture",
    year: "2026",
    role: "Frontend Architect",
    categories: ["Web & UI", "IoT & Concept"],
    tags: ["React", "Tailwind CSS", "Grid vs Flex", "UI Tooling"],
    summary:
      "A non-AI visual editor concept featuring a component sidebar, top tool controls, live canvas, and inspector properties panel.",
    problem:
      "Many modern builders lean entirely on AI prompts instead of giving developers clean, direct layout control over Grid and Flexbox.",
    built:
      "Explored the editor architecture, panel hierarchy, CSS Grid vs Flexbox abstractions, Tailwind output ideas, and fast linting tooling.",
    highlights: [
      "4-zone layout: sidebar, top bar, canvas & properties panel",
      "Focus on crisp manual control without AI clutter",
      "Architectural exploration of Tailwind & layout tooling",
    ],
    highlightMetric: { value: "UI", label: "Builder Concept" },
    image: "/images/project-atelier.jpg",
    darkCard: false,
    note: "Concept and architecture study.",
    architecture: [
      { step: "01", label: "Component Sidebar", tech: "Block Palette", detail: "Structured list of layout primitives (containers, grids, flex rows, typography, cards)." },
      { step: "02", label: "Live Canvas", tech: "Grid / Flex Model", detail: "Renders the active node tree directly using real CSS Grid and Flexbox rules." },
      { step: "03", label: "Inspector Panel", tech: "Properties State", detail: "Edits spacing, alignment, colors, and responsive overrides without prompt guessing." },
      { step: "04", label: "Export Ideas", tech: "Tailwind Classes", detail: "Maps visual node properties cleanly toward readable React + Tailwind code." },
    ],
    engineeringNotes: {
      constraint: "Avoiding confusing state coupling when translating nested Flexbox/Grid edits back into clean code.",
      whyThisStack: "React + Tailwind CSS provides a predictable component tree that maps 1:1 with visual inspector controls.",
      nextIteration: "Prototype undo/redo history, drag reordering, and live copyable JSX/Tailwind output.",
    },
  },
  {
    slug: "brandguard-ai",
    index: "06",
    title: "BrandGuard AI",
    subtitle: "Codex 48 Hackathon · Brand Consistency Concept",
    status: "Team Lead · Round 2",
    year: "2026",
    role: "Team Leader & Architecture Coordinator",
    categories: ["IoT & Concept", "Web & UI"],
    tags: ["Team Lead", "Architecture", "Hackathon", "Brand Systems"],
    summary:
      "Led a hackathon team planning a brand-guideline management concept covering versioning, tone consistency, accessibility, and collaboration checks.",
    problem:
      "Growing teams frequently publish off-brand copy, outdated claims, or inconsistent visual elements across channels.",
    built:
      "Coordinated solution architecture, backend/AI planning, and database coordination across teammates during Codex 48 Round 2.",
    highlights: [
      "Team Leader during Codex 48 Round 2",
      "Planned guideline versioning & claim-evidence workflows",
      "Coordinated accessibility, visual & tone-check modules",
    ],
    highlightMetric: { value: "Lead", label: "Codex 48 Round 2" },
    image: "/images/project-syncpad.jpg",
    darkCard: true,
    note: "Hackathon concept & planning role.",
    architecture: [
      { step: "01", label: "Brand Guidelines", tech: "Versioned Rules", detail: "Central structure for approved claims, tone rules, color tokens, and visual constraints." },
      { step: "02", label: "Review Pipeline", tech: "Check Modules", detail: "Planned checks across tone consistency, claim verification, and accessibility contrast." },
      { step: "03", label: "Team Coordination", tech: "Role Split", detail: "Aligned frontend, backend, database, and AI planning tracks under hackathon time limits." },
      { step: "04", label: "Review Output", tech: "Actionable Flags", detail: "Clear issue breakdown so teams know what failed and how to fix it quickly." },
    ],
    engineeringNotes: {
      constraint: "Coordinating multiple technical tracks within Codex 48 Round 2 without over-promising unbuilt features.",
      whyThisStack: "Modular system planning kept frontend, backend, and database discussions decoupled and parallel.",
      nextIteration: "Turn the Round 2 architecture into a focused v1 checker for contrast, tone, and token drift.",
    },
  },
];

export const CAPABILITIES: CapabilityRow[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend & Interactive UI",
    tagline: "Interfaces that feel thoughtful and alive.",
    description:
      "Building responsive web interfaces and clean dashboards with HTML, CSS, JavaScript, React, Tailwind CSS, and actively advancing in TypeScript.",
    deliverables: [
      "Responsive landing pages & dashboards",
      "Interactive UI states & clean hierarchy",
      "Component structure with React & Tailwind",
      "Performance & mobile-first layout polish",
    ],
    tools: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
    metric: { value: "Core", label: "Primary strength" },
    tint: "#F6D2C2",
    snippet: [
      "const features = [",
      "  'Responsive React layouts',",
      "  'Clean Tailwind design tokens',",
      "  'Smooth, accessible motion',",
      "];",
      "export const ship = () => features.map(polish);",
    ],
  },
  {
    id: "fullstack",
    index: "02",
    title: "Full-Stack & Problem Solving",
    tagline: "Expanding from UI across the whole stack.",
    description:
      "Actively practicing Data Structures & Algorithms in Python while building out practical full-stack workflows, deployments, and clean Git collaboration.",
    deliverables: [
      "Python & DSA problem-solving practice",
      "Git & GitHub team branch workflows",
      "Deployments on Vercel & Cloudflare Pages",
      "Connecting frontend UIs to live APIs",
    ],
    tools: ["Python", "DSA", "Git", "GitHub", "Vercel", "Cloudflare Pages"],
    metric: { value: "Growing", label: "Active focus" },
    tint: "#CFE3F2",
    snippet: [
      "def binary_search(nums: list[int], target: int) -> int:",
      "    lo, hi = 0, len(nums) - 1",
      "    while lo <= hi:",
      "        mid = (lo + hi) // 2",
      "        if nums[mid] == target: return mid",
      "        lo, hi = (mid + 1, hi) if nums[mid] < target else (lo, mid - 1)",
      "    return -1",
    ],
  },
  {
    id: "web3",
    index: "03",
    title: "Decentralized Apps (Web3)",
    tagline: "Exploring Stellar & Soroban workflows.",
    description:
      "Hands-on exploration of Stellar testnet dApps, wallet integration flows, and quiz/auction mechanics developed through Rise In bootcamp and GDG community sprints.",
    deliverables: [
      "Stellar & Soroban testnet app exploration",
      "Wallet connection flows (Freighter, Albedo, etc.)",
      "Frontend-to-contract interaction concepts",
      "Hackathon & sprint shipping",
    ],
    tools: ["Stellar", "Soroban", "Freighter", "Albedo", "Testnet"],
    metric: { value: "2026", label: "Stellar Journey" },
    tint: "#F1E2C9",
    snippet: [
      "// Decentralized Quiz App — testnet flow",
      "const network = 'TESTNET';",
      "const wallets = ['Freighter', 'Albedo', 'xBull', 'Hana'];",
      "await connectWallet({ network, fallback: wallets[0] });",
    ],
  },
  {
    id: "iot",
    index: "04",
    title: "IoT & Hardware Dashboards",
    tagline: "Connecting browser UIs to ESP32 sensors.",
    description:
      "Prototyping affordable embedded systems using ESP32-WROOM-32, Hall-effect sensors, RGB LEDs, buzzers, and local Wi-Fi web interfaces.",
    deliverables: [
      "ESP32 Wi-Fi & NTP time sync concepts",
      "Hall-effect sensor state monitoring",
      "LED & buzzer status feedback logic",
      "Local-network browser control dashboard",
    ],
    tools: ["ESP32", "Arduino IDE", "Hall Sensors", "Local HTTP UI"],
    metric: { value: "ESP32", label: "College IoT build" },
    tint: "#D3E8D6",
    snippet: [
      "// PillTrack — compartment status states",
      "enum DoseState { TAKEN, DUE, OVERDUE };",
      "void setIndicator(DoseState s) {",
      "  if (s == TAKEN)   ledColor(0, 255, 0);",
      "  if (s == DUE)     ledColor(0, 120, 255);",
      "  if (s == OVERDUE) ledColor(255, 40, 0);",
      "}",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "data-drift",
    index: "01 / 05",
    badge: "1ST PLACE",
    title: "Winner — Data Drift, Jadavpur University",
    org: "GLOSA Bharat",
    detail:
      "Recognized for building the smart traffic-signal speed advisory dashboard concept designed to reduce avoidable stops at Indian intersections.",
    year: "2026",
    bg: "var(--ink)",
    fg: "var(--paper)",
    muted: "#9E978E",
    href: "/work/glosa-bharat",
  },
  {
    id: "ideathons",
    index: "02 / 05",
    badge: "2× WINNER",
    title: "Two-Time Ideathon Winner & Debugging Finalist",
    org: "College & Inter-College Events",
    detail:
      "Won two ideathons with practical software concepts, placed 2nd in a college debugging competition, and finished Top 8 at KnowDecay.",
    year: "2025–26",
    bg: "#403C38",
    fg: "var(--paper)",
    muted: "#C8C1B6",
  },
  {
    id: "stellar",
    index: "03 / 05",
    badge: "SHORTLISTED",
    title: "Stellar Builder Sprint & Stellar Journey",
    org: "Rise In · GDG Community",
    detail:
      "Shortlisted during Builder Sprint alongside the Decentralized Quiz App and earned the Stellar Journey certificate (June 2026).",
    year: "2026",
    bg: "#C9C2B6",
    fg: "var(--ink)",
    muted: "#4F4941",
    href: "/work/decentralized-quiz-app",
  },
  {
    id: "arcade",
    index: "04 / 05",
    badge: "RANGER",
    title: "Google Arcade Cohort 2 — Ranger Achievement",
    org: "Google Cloud Arcade",
    detail:
      "Completed cloud labs and technical challenges across Cohort 2 (2025) to earn the Ranger-level milestone.",
    year: "2025",
    bg: "#E4DDD0",
    fg: "var(--ink)",
    muted: "#5B554C",
  },
  {
    id: "mckinsey",
    index: "05 / 05",
    badge: "COMPLETED",
    title: "McKinsey Forward Program",
    org: "McKinsey & Company",
    detail:
      "Completed structured learning focused on problem-solving, clear communication, adaptability, and practical workplace skills.",
    year: "2025–26",
    bg: "var(--paper)",
    fg: "var(--ink)",
    muted: "var(--mute)",
  },
];

export const LABS: LabItem[] = [
  {
    index: "01",
    title: "PageForge",
    badge: "UI Architecture",
    description:
      "A non-AI mini website builder concept exploring a sidebar, toolbar, properties panel, and live CSS Grid/Flexbox canvas.",
    stack: ["React", "Tailwind CSS", "Canvas UI"],
    status: "Concept study",
    href: "/work/pageforge-builder",
  },
  {
    index: "02",
    title: "BrandGuard AI",
    badge: "Hackathon · Lead",
    description:
      "Codex 48 Round 2 concept for managing brand guidelines, versioning approved claims, tone checks, and accessibility.",
    stack: ["Architecture", "AI Planning", "Team Lead"],
    status: "Codex 48",
    href: "/work/brandguard-ai",
  },
  {
    index: "03",
    title: "Decentralized Auction",
    badge: "Web3 Lab",
    description:
      "Exploring time-bound bidding workflows and transparent auction logic within the Stellar & Soroban ecosystem.",
    stack: ["Stellar", "Soroban", "Testnet"],
    status: "Exploration",
    href: "/work/decentralized-auction-app",
    githubUrl: "https://github.com/ankush-shaw",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    label: "Understand",
    title: "Frame the real problem",
    description:
      "Clarify who the project helps, what belongs in v1, and separate working features from future ideas.",
    variant: "photo",
    image: "/images/hero-studio.jpg",
  },
  {
    step: "02",
    label: "Structure",
    title: "Map layout & flow",
    description:
      "Design clean navigation, mobile-first grids, and data states so every screen stays easy to scan.",
    variant: "dark",
  },
  {
    step: "03",
    label: "Build",
    title: "Code & iterate fast",
    description:
      "Ship in focused React/TypeScript milestones, test early on real devices, and keep commits tidy on GitHub.",
    variant: "light",
  },
  {
    step: "04",
    label: "Ship",
    title: "Deploy & document",
    description:
      "Publish live demos on Vercel or Cloudflare Pages with clear READMEs explaining what works and what's next.",
    variant: "photo",
    image: "/images/project-atelier.jpg",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: "Expected 2029",
    label: "Now",
    title: "B.Tech, Computer Science & Engineering",
    detail: "Narula Institute of Technology · 1st-sem CGPA: 9.11",
  },
  {
    period: "2025",
    label: "Class 12",
    title: "CBSE Senior Secondary — 89.5%",
    detail: "Kendriya Vidyalaya No. 2, Kanchrapara",
  },
  {
    period: "2023",
    label: "Class 10",
    title: "CBSE Secondary — 85.5%",
    detail: "Kendriya Vidyalaya No. 2, Kanchrapara",
  },
  {
    period: "2025 — 2026",
    label: "Programs",
    title: "McKinsey Forward · Stellar Journey · Rise In",
    detail: "Google Arcade Cohort 2 (Ranger)",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What opportunities are you currently looking for?",
    answer:
      "I'm open to software development, full-stack, and frontend/UI engineering internships, plus interesting hackathon collaborations and practical web projects.",
  },
  {
    question: "Which technologies are you most comfortable with today?",
    answer:
      "HTML, CSS, JavaScript, React, Tailwind CSS, Python (DSA), Git/GitHub, and deploying web apps on Vercel and Cloudflare Pages. I'm actively growing with TypeScript, backend engineering, Stellar/Soroban Web3, and ESP32 IoT.",
  },
  {
    question: "Are the live demos real?",
    answer:
      "Yes — GLOSA Bharat runs on Cloudflare Pages and the Decentralized Quiz App runs on Vercel (testnet). Projects still in prototype or exploration stages, like PillTrack and PageForge, are clearly labeled honestly.",
  },
  {
    question: "Where can I update the placeholder email or résumé link?",
    answer:
      "Every link, project, metric, achievement, and bio line lives in src/data/portfolio.ts. Drop your PDF inside /public/resume.pdf and update PROFILE.resumeUrl and PROFILE.email.",
  },
];
