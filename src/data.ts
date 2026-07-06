import { Skill, Service, TimelineEntry, CaseStudy, FAQItem } from "./types";

export const PERSONAL_INFO = {
  name: "Mouenis Sahraoui",
  role: "Business & Marketing Strategist",
  credentials: [
    "MBA",
    "PMP® Certified",
    "Master’s in Marketing",
    "Bachelor's in International Trade"
  ],
  bio: "I bridge the gap between visionary marketing and rigorous project execution. Holding an MBA, a Master’s in Marketing, and a PMP certification, I help businesses navigate complex markets, optimize their digital presence, and build sustainable growth engines. With a foundational background in International Trade, I bring a global perspective to local challenges, ensuring your business is not just competing, but leading.",
  email: "businessmoris00@gmail.com",
  linkedin: "https://www.linkedin.com/in/mouenis-sahraoui",
  location: "Kütahya, Türkiye 🇹🇷 / Batna, Algeria 🇩🇿",
  headquarters: [
    { city: "Kütahya", country: "Türkiye", flag: "🇹🇷" },
    { city: "Batna", country: "Algeria", flag: "🇩🇿" }
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Professional Working Proficiency" },
    { name: "English", level: "Professional Working Proficiency" }
  ],
  languageSentence: "I provide consulting and professional services in Arabic, French, and English.",
  availability: "Accepting New Client Engagements",
  bookingUrl: "mailto:businessmoris00@gmail.com?subject=Strategic Consultation Request",
  stats: [
    { value: "10+", label: "Years Experience" },
    { value: "15+", label: "Industries Served" },
    { value: "50+", label: "Projects Delivered" },
    { value: "4", label: "Elite Credentials" }
  ]
};

export const SKILLS: Skill[] = [
  {
    name: "Strategic Leadership",
    category: "Strategy",
    description: "Aligning corporate vision with sustainable market opportunities.",
    progress: 96,
    iconName: "Compass"
  },
  {
    name: "Data-Driven Marketing",
    category: "Marketing",
    description: "Utilizing performance analytics to optimize digital campaign ROI.",
    progress: 92,
    iconName: "BarChart3"
  },
  {
    name: "Operational Excellence",
    category: "Operations",
    description: "Deploying rigid PMP methodologies for seamless cross-functional project execution.",
    progress: 94,
    iconName: "CheckSquare"
  },
  {
    name: "Global Expansion",
    category: "Global",
    description: "Navigating cross-border trade, international logistics, and regulatory compliance.",
    progress: 88,
    iconName: "Globe"
  },
  {
    name: "Market Entry & Brand Positioning",
    category: "Marketing",
    description: "Defining your competitive edge and capturing target audience share.",
    progress: 95,
    iconName: "Target"
  },
  {
    name: "Digital Transformation",
    category: "Strategy",
    description: "Adopting modern analytics, CRM, and cloud-hosted operations structures.",
    progress: 90,
    iconName: "Cpu"
  }
];

export const SERVICES: Service[] = [
  {
    id: "marketing-brand",
    name: "Marketing & Brand Strategy",
    description: "Transform your vision into market leadership. I build comprehensive, data-backed marketing and brand strategies that define your competitive edge, capture market share, and resonate with your target audience.",
    longDescription: "A company's brand is its commercial core. I go deep into market dynamics and buyer psychology to create bulletproof marketing playbooks that align your team and compel your customers.",
    iconName: "Target",
    features: [
      "Competitive Landscape Auditing & Mapping",
      "Brand DNA & Core Positioning Playbooks",
      "Customer Persona Modeling & Journey Maps",
      "Go-To-Market (GTM) Launch Blueprints"
    ]
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing Consulting & Analytics",
    description: "Optimize your digital footprint. From multi-channel campaigns to deep-dive performance analysis, I decode data to maximize your acquisition, retention, and digital ROI.",
    longDescription: "Stop guessing which 50% of your marketing budget is wasted. I implement rigid analytics tracking and optimization processes to track every dollar from impression to long-term customer lifetime value.",
    iconName: "TrendingUp",
    features: [
      "Conversion Rate Optimization (CRO) Audits",
      "Multi-Channel Campaign Architecture",
      "Marketing Attribution Modeling & Dashboards",
      "Performance Marketing Channel Audits"
    ]
  },
  {
    id: "project-management",
    name: "Project Management & PMO Governance",
    description: "Bring structure to chaos. Leveraging PMP methodologies, I streamline workflows, eliminate operational bottlenecks, and ensure your critical business initiatives are delivered on time and within budget.",
    longDescription: "Vision without structured execution is just an expensive hallucination. I establish lightweight, hyper-effective project management offices (PMO) using modern tools and PMP governance to ensure flawless delivery.",
    iconName: "Layers",
    features: [
      "Agile/Waterfall Hybrid Delivery Frameworks",
      "PMO Setup, Process Design & Governance",
      "Operational Bottleneck & Friction Audits",
      "Cross-Functional Team Alignment Workshops"
    ]
  },
  {
    id: "business-planning",
    name: "Business Planning & Market Research",
    description: "Minimize risk with validated insights. I conduct rigorous market research and draft investment-ready business plans to help you launch new ventures or enter new verticals with confidence.",
    longDescription: "Before capital is deployed, validation is mandatory. I synthesize macroeconomic trends, customer feedback, and financial models into robust plans suitable for board reviews, VC fundraising, or internal alignment.",
    iconName: "FileText",
    features: [
      "TAM / SAM / SOM Market Sizing Analytics",
      "Multi-Year Financial Forecasting & Cost Models",
      "Competitor Threat Vector & SWOT Audits",
      "New Vertical Feasibility Studies"
    ]
  },
  {
    id: "international-trade",
    name: "International Trade Consulting",
    description: "Expand your horizons. Navigate the complexities of global commerce with expert guidance on international market entry, regulatory landscapes, and cross-border trade mechanics.",
    longDescription: "Global expansion holds immense promise but fatal friction. I map out logistics channels, trade tariff configurations, and compliance structures to ensure frictionless physical and digital cross-border expansion.",
    iconName: "Globe2",
    features: [
      "Cross-Border Logistics Network Design",
      "Regulatory & Compliance Risk Mapping",
      "Local Distribution & Channel Matchmaking",
      "Trade Tariff & Supply-Chain Optimization"
    ]
  }
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2022 – 2023",
    title: "Bachelor's Degree in International Trade",
    issuer: "Faculty of International Business & Commerce",
    description: "Foundational mastery in cross-border trade economics, global supply chain structures, logistics optimization, and multi-country regulatory frameworks.",
    iconName: "GraduationCap"
  },
  {
    year: "2024 – 2025",
    title: "Master's Degree in Marketing",
    issuer: "Graduate School of Business & Management",
    description: "Advanced thesis on data-driven customer acquisition, conversion rate optimization, brand architecture, and multi-channel campaign analytics.",
    iconName: "Award"
  },
  {
    year: "2026",
    title: "MBA",
    issuer: "Executive Business School",
    description: "Strategic executive-level education spanning corporate finance, merger feasibility, market entry playbooks, organizational leadership, and investment forecasting.",
    iconName: "Bookmark"
  },
  {
    year: "2026",
    title: "PMP Certification",
    issuer: "Project Management Institute (PMI) — License #3194056",
    description: "Global gold-standard executive credential. In-depth mastery of hybrid frameworks, project lifecycles, structured risk mitigation, and cross-functional team execution.",
    iconName: "ShieldCheck"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "saas-scale",
    title: "Scaling a Global B2B SaaS Brand",
    industry: "SaaS Startup",
    challenge: "A high-potential B2B marketing automation SaaS was struggling with a fragmented positioning strategy, resulting in high customer acquisition costs (CAC) and inconsistent brand messaging across three European markets.",
    approach: "Overhauled their market positioning by conducting complete customer value research, mapped out streamlined customer journeys, and established a rigorous agile marketing delivery framework utilizing hybrid project management.",
    result: "Achieved a 40% increase in digital acquisition, a 28% increase in organic signups, and a 15% reduction in operational project overhead within 6 months.",
    fullDescription: "The company had excellent technology but struggled to communicate its premium value proposition. By conducting deep competitor positioning audits and setting up high-conversion buyer funnels, we targeted high-intent decision-makers. Combined with a structured PMO implementation, the marketing team increased their speed-to-market by 35% through standardized sprint schedules.",
    metric: "40%",
    metricLabel: "Acquisition Lift",
    gradientFrom: "#3B82F6",
    gradientTo: "#22D3EE",
    tags: ["Marketing Strategy", "PMO Setup", "Analytics"]
  },
  {
    id: "market-entry",
    title: "Cross-Border Market Entry Strategy",
    industry: "Retail SME",
    challenge: "An established luxury retail boutique wanted to scale physical and digital operations internationally into two highly competitive neighboring European countries, but lacked regulatory clearance and audience maps.",
    approach: "Conducted rigorous macroeconomic feasibility studies, resolved import/export compliance hurdles, and formulated a localized go-to-market plan that aligned local influencers with digital geo-fenced campaigns.",
    result: "Seamless multi-city launch with sustained 28% quarter-over-quarter revenue growth and zero customs or compliance delays.",
    fullDescription: "Expanding across borders requires more than translation—it demands legal, logical, and emotional localization. I conducted comprehensive risk audits for import compliance and local employment laws while structuring a localized brand identity that respected cultural nuances without diluting the core premium brand asset.",
    metric: "28%",
    metricLabel: "QoQ Revenue Growth",
    gradientFrom: "#06B6D4",
    gradientTo: "#3B82F6",
    tags: ["International Trade", "Market Entry", "Logistics"]
  },
  {
    id: "operational-pmo",
    title: "Operations Optimization & Digital Overhaul",
    industry: "Supply Chain & Logistics SME",
    challenge: "A mid-sized regional transport and shipping company suffered from operational silos, manual Excel-dependent project trackers, and a static legacy website that captured zero commercial leads.",
    approach: "Designed a digital transformation roadmap, implemented cloud-based CRM and real-time shipment transparency boards, and trained cross-functional managers on modern agile project delivery structures.",
    result: "Reduced project execution cycles by 22%, increased active commercial digital leads by 180%, and reclaimed 12 hours/week in manual overhead per executive.",
    fullDescription: "Operating at scale requires modern coordination systems. We migrated their legacy paper-heavy tracking system to an integrated web tracking dashboard, while redesigning their digital brand presence to highlight enterprise capability. Managers were certified on customized project management frameworks to maintain continuous delivery pipelines.",
    metric: "-22%",
    metricLabel: "Project Cycle Time",
    gradientFrom: "#10B981",
    gradientTo: "#3B82F6",
    tags: ["Digital Overhaul", "PMP Governance", "Business Plan"]
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What types of businesses do you work with?",
    answer: "I partner primarily with small and mid-sized enterprises (SMEs), fast-growing venture-backed startups (Seed to Series B), and established corporations. My ideal clients are ambitious leadership teams who require senior-level marketing strategy, structured project delivery expertise, or international expansion guidance without the overhead of a full-time C-suite executive."
  },
  {
    id: "faq-2",
    question: "How do your PMP® and MBA credentials benefit my project?",
    answer: "Many marketing consultants offer creative ideas but struggle with structured execution. Conversely, traditional project managers often lack commercial marketing acumen. My unique credentials combine both: my MBA and Master's in Marketing ensure your initiatives are rooted in financial realism and customer psychology, while my PMP certification ensures projects are executed with absolute transparency, managed risk, strict timelines, and budget discipline."
  },
  {
    id: "faq-3",
    question: "What does a typical client engagement look like?",
    answer: "We begin with a thorough, free 30-minute Discovery Call to map your bottlenecks and strategic goals. If we align, I prepare a detailed diagnostic proposal detailing milestones, KPIs, and deliverables. Engagement formats range from intensive 1-month strategic sprints (e.g., building a complete market entry blueprint) to long-term fractional growth advisory (typically 3 to 12 months)."
  },
  {
    id: "faq-4",
    question: "Do you advise early-stage startups on business plans and fundraising?",
    answer: "Yes, frequently. I assist founders in refining their business models, formulating TAM/SAM/SOM market sizing models, and creating pitch-ready business plans. My background in International Trade and strategic modeling provides founders with highly credible, validated data points that stand up to rigorous investor due diligence."
  },
  {
    id: "faq-5",
    question: "How do we measure the success of an advisory engagement?",
    answer: "Every contract contains clearly defined, quantifiable key performance indicators (KPIs). Depending on the scope, these might include Customer Acquisition Cost (CAC) reduction, digital conversion rate lift, PMO milestone completion rates, operational cycle-time reductions, or international regulatory compliance approval rates. I focus on business metrics, not vanity indicators."
  },
  {
    id: "faq-6",
    question: "Are your advisory services available remotely or internationally?",
    answer: "Yes. I operate globally and am fully equipped for remote collaboration. My background in International Trade makes me highly effective at navigating cross-border business environments. I am based in France but coordinate client operations across North America, Europe, and the Middle East effortlessly."
  }
];
