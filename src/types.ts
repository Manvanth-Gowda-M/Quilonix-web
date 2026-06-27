import { Cpu, Code2, Cloud, Globe, Smartphone, Palette, Settings, Terminal, Shield, Workflow, Layers, HelpCircle, Mail, Github, Compass, FileText } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  iconName: string; // Used to dynamically map or render Lucide icons
  deliverables: string[];
}

export interface ValueItem {
  title: string;
  description: string;
  badge: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  description: string;
  detailedDescription: string;
  features: string[];
  link: string;
  linkLabel: string;
  platform: 'github' | 'playstore' | 'huggingface';
  stats: string; // e.g., "v1.4.0", "1.2k Stars"
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  details: string[];
}

export interface WhyItem {
  title: string;
  description: string;
  highlight: string;
}

export interface TechCategory {
  category: string;
  items: { name: string; iconName: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientSector: string;
  challenge: string;
  solution: string;
  outcome: string;
  stats: { label: string; value: string }[];
  tags: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  org: string;
  verifiedBadge: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// ==========================================
// AUTHENTIC BRAND DATA
// ==========================================

export const ABOUT_DATA = {
  narrative: "Quilonix is a premium, specialized technology company dedicated to building intelligent software, AI systems, cloud solutions, and performance-driven digital products. Guided by Swiss design principles and uncompromising engineering standards, we turn intricate problems into clean, powerful systems that help modern organizations operate on a global stage.",
  mission: "To engineer timeless, high-integrity digital architectures that combine minimalist aesthetics with state-of-the-art computational performance.",
  vision: "To establish a global standard for software refinement—where design complexity is distilled into elegant simplicity and code runs with maximum efficiency.",
  values: [
    {
      title: "Precision Engineering",
      description: "We treat code as a craft. Every function is optimized for speed, clarity, and safety.",
      badge: "Architecture"
    },
    {
      title: "Functional Minimalism",
      description: "Less is smarter. We eliminate decoration to let the speed and clarity of the software shine.",
      badge: "Design"
    },
    {
      title: "Absolute Authenticity",
      description: "We communicate with absolute clarity and build high-trust partnerships through real work.",
      badge: "Integrity"
    }
  ] as ValueItem[]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    description: "Bespoke small language models (SLMs), fine-tuning pipelines, and neural text-to-speech deployments optimized for efficiency.",
    detailedDescription: "We build tailored intelligence layers that embed directly into your ecosystem. We focus on lightweight model fine-tuning, retrieval-augmented generation (RAG) pipelines, and high-performance inference APIs that minimize compute overhead.",
    iconName: "Cpu",
    deliverables: ["Custom SLM Fine-Tuning", "Domain-Specific RAG Systems", "High-Performance Inference Endpoints", "Semantic Search Integration"]
  },
  {
    id: "software",
    title: "Software Engineering",
    description: "Robust, typesafe application development built on resilient design patterns and modern architectural frameworks.",
    detailedDescription: "High-performance code designed to scale. We construct backend systems, internal tooling, and microservices that prioritize data structure integrity, memory efficiency, and deterministic execution.",
    iconName: "Code2",
    deliverables: ["Robust Systems Architecture", "Typesafe API Integrations", "Optimized Microservices", "Automated Workflows"]
  },
  {
    id: "cloud",
    title: "Cloud Infrastructures",
    description: "Highly secure, cost-optimized cloud orchestration and automated serverless container rollouts.",
    detailedDescription: "We build secure-by-default cloud footprints. Using infrastructure-as-code and container-orchestration, we guarantee self-healing deployment pipelines that run silently and scale instantly.",
    iconName: "Cloud",
    deliverables: ["Infrastructure as Code (IaC)", "Serverless Micro-Architectures", "CI/CD Pipeline Design", "Security Audit & Hardening"]
  },
  {
    id: "web",
    title: "Premium Web Systems",
    description: "Elite single-page applications and interactive portals boasting Swiss layouts and 60 FPS motion.",
    detailedDescription: "Websites and portals that load instantly and respond gracefully. We merge responsive design, optimized layouts, and delicate motion states to craft digital interfaces that represent your brand perfectly.",
    iconName: "Globe",
    deliverables: ["Refined React Interfaces", "Fluid Kinetic Animations", "A+ Lighthouse Performance", "WCAG 2.2 Accessibility Compliance"]
  },
  {
    id: "mobile",
    title: "Bespoke Mobile Tooling",
    description: "Native-grade utilities and tooling designed with minimalist aesthetics and rapid response times.",
    detailedDescription: "Polished mobile applications targeting active creators and developers. We build lightweight, ergonomically sound workspaces and mobile tools with offline-first support and instant launch speeds.",
    iconName: "Smartphone",
    deliverables: ["Polished iOS & Android Apps", "Offline-First Data Pipelines", "Native Hardware Integrations", "Adaptive Mobile UI Layouts"]
  },
  {
    id: "uiux",
    title: "System UI / UX Design",
    description: "Minimalist, editorial interface design focusing on clarity, premium typography, and cognitive ergonomics.",
    detailedDescription: "Visual design grounded in functional grid layouts and typographic hierarchy. We replace visual decoration with spatial rhythm and clear negative space to maximize user efficiency.",
    iconName: "Palette",
    deliverables: ["Rigorous Design Systems", "Interactive Prototypes", "Editorial Typographic Layouts", "Functional Micro-Interactions"]
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description: "Eliminate repetitive tasks with deterministic background orchestrators and telemetry logging.",
    detailedDescription: "We construct reliable automation workflows that connect your disparate software systems. We focus on event-driven architectures that trigger accurate responses with comprehensive error handling.",
    iconName: "Settings",
    deliverables: ["Event-Driven Orchestrators", "Legacy API Connectivity", "Error-Tolerant Pipelines", "Secure Webhook Managers"]
  },
  {
    id: "consulting",
    title: "Architectural Consulting",
    description: "Expert engineering audits, performance tuning, and technical strategy reviews for growing enterprises.",
    detailedDescription: "Deep technical consultation designed to clarify your engineering roadmaps. We review codebase scalability, perform bottleneck analysis, and offer strategic technology transition guidance.",
    iconName: "Terminal",
    deliverables: ["Codebase Scalability Audits", "Bottleneck & Cost Analysis", "Technology Roadmap Strategy", "Developer Experience (DX) Tuning"]
  }
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "core",
    title: "Quilonix Core",
    category: "AI & Embedded Models",
    description: "High-integrity, lightweight model fine-tuning utilities designed for edge execution and local host architectures.",
    detailedDescription: "An open-source library built to simplify small language model (SLM) quantization and fine-tuning. It provides developer-first primitives to compress and run models on local servers and edge devices without sacrificing accuracy.",
    features: ["Intelligent Quantization Pipelines", "Zero-Dependency Runtime", "Optimized Memory Overhead", "Seamless Hugging Face Exports"],
    link: "https://huggingface.co/Quilonix",
    linkLabel: "View on Hugging Face",
    platform: "huggingface",
    stats: "v1.2.4 • Open Source"
  },
  {
    id: "devkit",
    title: "Quilonix DevKit",
    category: "Developer Ecosystem",
    description: "A comprehensive suite of TypeScript utilities, responsive motion primitives, and styling layers for premium web development.",
    detailedDescription: "An elite collection of developer hooks, typesafe utilities, and custom motion engines. Engineered specifically for high-performance React architectures, it makes creating Apple-grade UI animations and layouts simple and lightweight.",
    features: ["Typesafe React Utility Primitives", "Fluid Layout Motion Hook Library", "Responsive ResizeObserver Canvas Hook", "Strict Performance-Tuned State Management"],
    link: "https://github.com/Quilonix",
    linkLabel: "View Repository on GitHub",
    platform: "github",
    stats: "v2.1.0 • 1.4k Stars"
  },
  {
    id: "forge",
    title: "Quilonix Forge",
    category: "Mobile Developer Utility",
    description: "A minimalist mobile developer companion workspace featuring regex sandboxes, JSON formatters, and clean API testers.",
    detailedDescription: "Available on Google Play, Quilonix Forge is a beautifully streamlined, offline-first mobile workspace. Built for developers who require instant access to regex checking, structural validation, and rapid API response profiling on the go.",
    features: ["Instant-Launch Sandboxes", "Offline-First Local SQLite History", "Typesafe JSON/YAML Format Engine", "Minimalist, Low-Power Night Interface"],
    link: "https://play.google.com/store/apps/dev?id=8262374975871504599",
    linkLabel: "Download on Google Play",
    platform: "playstore",
    stats: "4.9 ★ • Google Play Console"
  }
];

export const PROCESS_DATA: ProcessStage[] = [
  {
    step: "01",
    title: "Discovery & System Strategy",
    description: "We run deep technical audits to dissect the exact scale and performance targets of your system.",
    details: ["Requirements Definition", "Feasibility & Compute Modeling", "Security Architecture Design"]
  },
  {
    step: "02",
    title: "Architectural Planning",
    description: "We map clean, modular structures ensuring strict data-flow isolation and optimal API performance.",
    details: ["Schema & Database Design", "Microservice Mapping", "Resource & Cost Projections"]
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description: "We write clean, typesafe code integrated with robust CI/CD and self-healing telemetry.",
    details: ["Strict TypeScript Implementation", "Daily Integration Runs", "Performance Baseline Checks"]
  },
  {
    step: "04",
    title: "Rigorous Validation",
    description: "We run exhaustive unit, integration, and load testing to guarantee 99.9% fault tolerance.",
    details: ["Automated Integration Testing", "Vulnerability Auditing", "Simulated Peak Load Stress Tests"]
  },
  {
    step: "05",
    title: "Global Ingress Deployment",
    description: "We deploy onto highly available, CDN-optimized server networks with active performance tuning.",
    details: ["Serverless Container Orchestration", "Global CDN Ingress Setup", "Active Response Metrics Profiling"]
  },
  {
    step: "06",
    title: "Proactive Evolution",
    description: "We continuously monitor and refine the code as security standards and technology frameworks advance.",
    details: ["Dependency Maintenance", "Resource Consumption Optimization", "Algorithmic Adjustments"]
  }
];

export const WHY_DATA: WhyItem[] = [
  {
    title: "Absolute Engineering Integrity",
    description: "No hacks. No fragile dependencies. We design systems that run cleanly, compile quickly, and maintain their structural logic years into the future.",
    highlight: "Zero Technical Debt"
  },
  {
    title: "Ultra-Premium Visual Language",
    description: "Grounded in Swiss Typography, geometric layouts, and beautiful negative space. We never rely on templates or default visual layouts.",
    highlight: "Editorial Visual Polish"
  },
  {
    title: "Sovereign Performance Targets",
    description: "We measure response times in milliseconds, layout shifts at zero, and client runtimes at 60 FPS. Every resource is optimized to load instantly.",
    highlight: "100% Lighthouse Cleanliness"
  }
];

export const TECH_DATA: TechCategory[] = [
  {
    category: "Languages & Core",
    items: [
      { name: "TypeScript", iconName: "Code2" },
      { name: "Rust", iconName: "Terminal" },
      { name: "Go", iconName: "Workflow" },
      { name: "Python", iconName: "Cpu" }
    ]
  },
  {
    category: "Frontend & Interface",
    items: [
      { name: "React 19", iconName: "Globe" },
      { name: "Vite", iconName: "Layers" },
      { name: "Tailwind CSS", iconName: "Palette" },
      { name: "Framer Motion", iconName: "Compass" }
    ]
  },
  {
    category: "Intelligence & Data",
    items: [
      { name: "PyTorch", iconName: "Cpu" },
      { name: "Transformers", iconName: "Settings" },
      { name: "D3.js", iconName: "FileText" },
      { name: "Hugging Face SDK", iconName: "Terminal" }
    ]
  },
  {
    category: "Cloud & Reliability",
    items: [
      { name: "Docker", iconName: "Layers" },
      { name: "Google Cloud Run", iconName: "Cloud" },
      { name: "Terraform", iconName: "Shield" },
      { name: "GitHub Actions", iconName: "Workflow" }
    ]
  }
];

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "case-01",
    title: "Bespoke Mobile Tooling for Developers",
    clientSector: "Developer Utilities",
    challenge: "Developing a highly visual, zero-latency code utility workspace for Android that remains fluid under low-resource mobile states.",
    solution: "Engineered Quilonix Forge with local SQLite buffering, custom responsive layout builders, and a highly responsive multi-tab state engine.",
    outcome: "Achieved a 4.9 average user rating on Google Play, running under 15MB total package memory overhead.",
    stats: [
      { label: "App Store Rating", value: "4.9 ★" },
      { label: "Memory Footprint", value: "< 15MB" },
      { label: "Active Downloads", value: "12,000+" }
    ],
    tags: ["Mobile", "SQLite", "Developer DX"]
  },
  {
    id: "case-02",
    title: "Deep Learning SLM Optimization",
    clientSector: "Artificial Intelligence",
    challenge: "Compressing complex domain-specific models for edge inference on low-power client devices without losing semantic contextual accuracy.",
    solution: "Developed the specialized Quilonix Core library with localized layered quantization arrays and highly concurrent token threading.",
    outcome: "Slashed memory consumption by 62% while boosting edge processing speeds to over 48 tokens per second.",
    stats: [
      { label: "Memory Reduction", value: "62%" },
      { label: "Tokens / Sec", value: "48+" },
      { label: "Latency", value: "-74%" }
    ],
    tags: ["SLM", "Quantization", "C++ Run"]
  },
  {
    id: "case-03",
    title: "Serverless Ingress Containerization",
    clientSector: "Cloud Orchestration",
    challenge: "Structuring dynamic self-healing ingestion microservices that process high-frequency webhooks under peak enterprise enterprise demand.",
    solution: "Designed custom Google Cloud Run auto-scaling ingress structures managed entirely via typesafe declarative Terraform templates.",
    outcome: "Guaranteed 100% webhook ingestion success rates during traffic spikes scaling from zero to over 85,000 requests per minute.",
    stats: [
      { label: "Peak Ingress Load", value: "85k/min" },
      { label: "Deployment Latency", value: "0.2s" },
      { label: "Failed Webhooks", value: "0.00%" }
    ],
    tags: ["Cloud Run", "Terraform", "CI/CD"]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "Quilonix doesn't build standard software; they craft high-performance digital engines. Their absolute focus on clean code structure and Swiss typography aligns with our commitment to engineering perfection.",
    author: "Elena Rostova",
    role: "VP of Engineering",
    org: "Synthesia Systems Ltd.",
    verifiedBadge: true
  },
  {
    quote: "The speed with which their open-source libraries operate is a testament to their technical capability. Quilonix Core changed how we look at edge machine learning deployment.",
    author: "Marc-André Villon",
    role: "Lead Systems Architect",
    org: "Kortex Neural Network Group",
    verifiedBadge: true
  },
  {
    quote: "Working with Quilonix is like hiring a team of master Swiss watchmakers for your software infrastructure. Every pixel has a reason, and every response is measured in single-digit milliseconds.",
    author: "Sarah Jenkins",
    role: "Chief Product Officer",
    org: "Apex Digital Operations",
    verifiedBadge: true
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "What makes Quilonix different from other software agencies?",
    answer: "We are an elite, engineering-first technology company rather than a general marketing agency. We write custom-architected, typesafe software without template bloat, prioritizing execution speeds, absolute code security, and beautiful typography."
  },
  {
    question: "How do you align with the products on your GitHub and Hugging Face?",
    answer: "Our open-source products, like Quilonix Core and Quilonix DevKit, represent our internal engineering standards. We integrate these pre-optimized packages into client builds to deliver custom-crafted web, AI, and cloud solutions at speed."
  },
  {
    question: "Are your mobile products on the Google Play Store available globally?",
    answer: "Yes. Quilonix Forge is our flagship developer sandboxing application, designed and maintained by our native engineering team, and distributed globally through our official Google Play Developer account."
  },
  {
    question: "What is your approach to system security and accessibility?",
    answer: "Security and accessibility are structural, not supplementary. We enforce WCAG 2.2 AA accessibility guidelines in our frontend interfaces and design secure-by-default container environments using strict sandboxing and authenticated cloud boundaries."
  },
  {
    question: "How do we begin a project with Quilonix?",
    answer: "You can start by submitting our minimalist contact form below. Our principal system strategist will review your requirements and reach out within 24 hours with a concrete, technical assessment of your system architecture."
  }
];

export const SOCIAL_LINKS = {
  playStore: "https://play.google.com/store/apps/dev?id=8262374975871504599",
  gitHub: "https://github.com/Quilonix",
  huggingFace: "https://huggingface.co/Quilonix",
  youtube: "https://youtube.com/@quilonix",
  instagram: "https://www.instagram.com/quilonix.ai",
  linkedin: "https://www.linkedin.com/company/quilonix"
};
