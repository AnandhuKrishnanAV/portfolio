export type CaseStudyGalleryItem = {
  src: string;
  caption: string;
};

export type CaseStudyLink = {
  label: string;
  href: string;
};

export type ProjectCaseStudy = {
  intro: string;
  highlights: string[];
  gallery: CaseStudyGalleryItem[];
  /** Outbound links — live app, slides, articles, etc. */
  links: CaseStudyLink[];
};

export type ProjectEntry = {
  id: string;
  title: string;
  tag: string;
  year: string;
  description: string;
  /** Card preview — optional until provided for each project */
  thumbnailSrc?: string;
  thumbnailAlt: string;
  caseStudy?: ProjectCaseStudy;
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: "stellenzu",
    title: "Stellenzu",
    tag: "Product / Full Stack",
    year: "2024 – now",
    description:
      "AI-powered career platform (formerly PathPilot) — searches 50+ job boards, removes duplicates, ranks roles by match with AI, and pairs it with resume, cover-letter, and career-guidance tools. Live at stellenzu.com.",
    thumbnailSrc: "/projects/stellenzu/landing.jpg",
    thumbnailAlt:
      "Stellenzu landing page — “Search once. Match everywhere.” hero with AI match score dashboard",
    caseStudy: {
      intro:
        "Stellenzu (rebranded from PathPilot) is a self-built, full-stack career platform and my product analytics portfolio piece. It runs on a relational data model in PostgreSQL (Supabase), fed by an automated Python job-data pipeline that upserts structured listings, de-duplicates them on source URL, and ranks opportunities by match — so job seekers search once instead of across dozens of boards. Around that core sit an ATS-checked resume and cover-letter builder and Kyro, an LLM-powered career assistant. The app runs on Vercel with a custom domain.",
      highlights: [
        "Job discovery across 50+ boards — AI de-duplication, noise removal, and match-score ranking",
        "Job-data pipeline in Python (Playwright, BeautifulSoup) with structured Supabase upserts and de-duplication on source URL",
        "LLM-assisted processing with a locally hosted model (Ollama) to classify and structure unstructured job postings",
        "Usage and data-quality metrics with reporting views to monitor data and product performance",
        "Resume & cover-letter builder with paired, ATS-checked templates and per-template ATS scores",
        "Kyro — AI career assistant for interview prep, salary negotiation, skills gaps, and career pivots",
        "Coin-based Free / Pro / Pro Max pricing so users only pay for the AI features they use",
        "Deployed on Vercel + Supabase with a Cloudflare-registered custom domain (stellenzu.com)",
      ],
      links: [
        {
          label: "Visit live site",
          href: "https://www.stellenzu.com/",
        },
      ],
      gallery: [
        {
          src: "/projects/stellenzu/landing.jpg",
          caption:
            "Landing — “Search once. Match everywhere.” hero with AI match score, top matches, and application stats.",
        },
        {
          src: "/projects/stellenzu/job-finder.jpg",
          caption:
            "Popular jobs — live listings with category filters, top-match highlight, and save-for-later.",
        },
        {
          src: "/projects/stellenzu/why-stellenzu.jpg",
          caption:
            "Why Stellenzu — traditional job search vs. AI-ranked, de-duplicated search in one place.",
        },
        {
          src: "/projects/stellenzu/templates.jpg",
          caption:
            "Templates — resume and matching cover-letter designs, each with an ATS score.",
        },
        {
          src: "/projects/stellenzu/career-guidance.jpg",
          caption:
            "Career Guidance — Kyro AI assistant with suggested prompts, voice input, and topic tabs.",
        },
        {
          src: "/projects/stellenzu/pricing.jpg",
          caption:
            "Pricing — coin-based Free, Pro, and Pro Max plans.",
        },
        {
          src: "/projects/stellenzu/sign-in.jpg",
          caption:
            "Sign in — split layout with Google / GitHub OAuth and email login.",
        },
      ],
    },
  },
  {
    id: "profit-bot",
    title: "Profit Bot",
    tag: "Automation / Trading",
    year: "2026 – now",
    description:
      "Intraday trading automation on Groww's official Trade API — rule-based buy, sell, and hold signals from a custom multi-strategy analytics tool, selling only at a profit. In development.",
    thumbnailSrc: "/projects/profit-bot/cover.jpg",
    thumbnailAlt:
      "Profit Bot — intraday trading automation; Groww Trade API, Python, multi-strategy signals",
    caseStudy: {
      intro:
        "Profit Bot is a personal project, currently in development: an automated intraday trading bot built on Groww's official Trade API. Instead of relying on a single indicator, it is driven by my own analytics tool that combines several strategies into one buy / sell / hold decision, with a hard rule that positions are only sold at a profit. The bot and its dashboard are hosted on a cloud server so they can run all day and be monitored from my phone.",
      highlights: [
        "Built on Groww's official Trade API rather than browser automation — reliable, supported order flow",
        "Own analytics tool combining several strategies to drive buy, sell, and hold decisions",
        "Rule-based signals with a sell-only-at-profit constraint",
        "Cloud-hosted on an Ubuntu VPS so the bot and dashboard run 24/7",
        "Simple mobile-friendly dashboard for monitoring positions and signals on the go",
      ],
      links: [],
      gallery: [
        {
          src: "/projects/profit-bot/cover.jpg",
          caption:
            "Profit Bot — intraday trading automation (project cover; the dashboard is still in development).",
        },
      ],
    },
  },
  {
    id: "deutsch-taeglich",
    title: "Deutsch täglich",
    tag: "Mobile App / AI",
    year: "2026 – now",
    description:
      "A German-learning phone app (PWA) for daily practice — AI voice speaking partner, grammar lessons, word games, exercises, and a new story every day. In development.",
    thumbnailSrc: "/projects/deutsch-taeglich/overview.jpg",
    thumbnailAlt:
      "Deutsch täglich app screens — home, speaking practice, and daily story",
    caseStudy: {
      intro:
        "Deutsch täglich is a mobile app I'm building to practise German every day, with speaking at its core. Lena, an AI voice partner, listens, replies, and gently corrects mistakes. Around her sit a B1–B2 grammar path, word games, exercises generated from my own mistakes, and a fresh story with exercises each day. It runs on free, non-proprietary AI models via Groq, and all learning history stays on the phone so the app adapts to how I learn without a cloud database.",
      highlights: [
        "Voice speaking partner — German speech-to-text (Whisper) plus an LLM tutor that corrects gently",
        "Grammar learning path (A2–B2) with short explanations, listening examples, and quizzes",
        "Personalised practice built from my own mistakes and saved words",
        "Word games — article hunt, picture-to-word, letter scramble, plural practice",
        "New daily story read aloud, with comprehension exercises",
        "Privacy-first: learning history stored locally on the device; installable PWA deployed via GitHub and Vercel",
      ],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/AnandhuKrishnanAV/deutsch-taeglich",
        },
      ],
      gallery: [
        {
          src: "/projects/deutsch-taeglich/overview.jpg",
          caption:
            "Home, speaking practice with Lena, and the daily story.",
        },
        {
          src: "/projects/deutsch-taeglich/learn-practice.jpg",
          caption:
            "Grammar path, personalised exercises and word games, and the weekly streak tracker.",
        },
        {
          src: "/projects/deutsch-taeglich/speak-read.jpg",
          caption:
            "Speaking scenarios, read-aloud story, and practice hub.",
        },
      ],
    },
  },
  {
    id: "remote-ai",
    title: "Remote AI",
    tag: "AI / Automation",
    year: "2026",
    description:
      "A locally installable AI assistant that automates tasks on your machine — powered by Ollama, Mistral, and MCP.",
    thumbnailSrc: "/projects/remote-ai/hero.png",
    thumbnailAlt:
      "Remote AI branding — Intelligent Automation, Anywhere; powered by Ollama and Mistral AI",
    caseStudy: {
      intro:
        "Remote AI is built to run on your laptop as a local automation layer: you install it once, then it can orchestrate work using an LLM stack you control. The project combines Ollama for running models locally, Mistral AI as the reasoning backbone, and MCP (Model Context Protocol) to connect the agent to tools and repeatable automation flows — so tasks can be executed end-to-end without shipping data to a black-box cloud if you do not want to.",
      highlights: [
        "Local-first workflow — designed to be installed and run on your own machine (see repository README and main entrypoint).",
        "Ollama integration for local model serving and fast iteration on open models.",
        "Mistral AI used as part of the language-model pipeline for capable, structured responses.",
        "MCP-based automation — wire tools and context so the agent can act beyond a single chat turn.",
        "Open source on GitHub — Python-heavy codebase with a clear workspace layout for experimentation.",
      ],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/AnandhuKrishnanAV/Remote-Ai",
        },
      ],
      gallery: [
        {
          src: "/projects/remote-ai/hero.png",
          caption:
            "Remote AI — “Intelligent Automation, Anywhere.” Brand visual: local AI assistant concept, powered by Ollama & Mistral AI.",
        },
      ],
    },
  },
  {
    id: "water-pump",
    title: "Predictive Analysis of Rural Water Pump Functionality",
    tag: "Data Science / ML",
    year: "2025",
    description:
      "Analyzing Tanzania's Water Pump Systems Through ML and Interactive Dashboards",
    thumbnailSrc: "/projects/water-pump/presentation.png",
    thumbnailAlt:
      "Project presentation — Tanzania water pump analysis overview",
    caseStudy: {
      intro:
        "A complete end-to-end Data Science workflow built around the Tanzania Water Pump dataset. From EDA → Geospatial Mapping → Machine Learning → Streamlit Dashboard → Presentation, this project has been a great learning experience.",
      highlights: [
        "Project highlight: I developed an interactive Streamlit dashboard that visualizes pump locations, status, geospatial patterns, and key metrics — helping identify areas where water infrastructure needs the most attention.",
        "Machine learning: Using a simple but effective model with 8 key features (pump age, extraction type, basin, payment type, and related signals), the model achieved ~0.75 accuracy on training data and ~0.73 on unseen data — a good balance between simplicity and generalization.",
      ],
      links: [
        {
          label: "View presentation (Google Slides)",
          href: "https://docs.google.com/presentation/d/1IWpjO_I996Cdpv813FHaHxBsstQYBkFA9XXdX40GZa0/edit?usp=sharing",
        },
        {
          label: "Streamlit dashboard walkthrough (LinkedIn)",
          href: "https://www.linkedin.com/posts/anandhu-krishnan-av_dataanalysis-streamlit-python-activity-7398409469879078912-PVI0?utm_source=share&utm_medium=member_desktop&rcm=ACoAADLbdIwB4UGmi-zmeFHLEjkoMTRrBdwry5o",
        },
      ],
      gallery: [
        {
          src: "/projects/water-pump/presentation.png",
          caption:
            "Presentation — final deck covering methodology, EDA, modeling, and dashboard overview.",
        },
        {
          src: "/projects/water-pump/streamlit-dashboard.png",
          caption:
            "Streamlit dashboard — filters, KPIs (functional / non-functional / needs repair), and Pydeck map of pump locations in Tanzania.",
        },
      ],
    },
  },
  {
    id: "sales-interactive-dashboard",
    title: "Sales-Interactive-Dashboard",
    tag: "Excel / BI",
    year: "2024",
    description:
      "Created a sales interactive dashboard in Excel using supermarket sales data — filters, KPIs, and charts for products, cities, payments, and trends.",
    thumbnailSrc: "/projects/sales-dashboard/dashboard.png",
    thumbnailAlt:
      "Excel Sales Interactive Dashboard — slicers and supermarket sales visuals",
    caseStudy: {
      intro:
        "This project is a full Excel-based reporting surface built on supermarket sales records. Interactive slicers drive every chart so stakeholders can slice by city (e.g. Mandalay, Naypyitaw, Yangon), product line, payment type, and time — making ad-hoc exploration possible without leaving the workbook. The layout mirrors a classic BI dashboard: filters across the top, then a grid of complementary visuals so ratings, revenue, payments, and trends stay in one glanceable view.",
      highlights: [
        "Deliverable — average rating by product line (bar chart) to compare perceived quality across categories.",
        "Deliverable — top selling products by city (segmented horizontal bars) to see regional demand.",
        "Deliverable — revenue generated by city (pie / share view) to compare market contribution.",
        "Deliverable — payment mix: which methods appear most often (Ewallet, Cash, Credit card).",
        "Deliverable — gross income by product category (ranked bars) to spotlight highest-yield lines.",
        "Deliverable — sales trend over time (line chart) to surface seasonality and daily volatility.",
        "UX — slicers for city, product line, payment, and a date timeline so the whole board updates together.",
      ],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/AnandhuKrishnanAV/Sales-Interactive-DashBoard",
        },
      ],
      gallery: [
        {
          src: "/projects/sales-dashboard/dashboard.png",
          caption:
            "Sales Interactive Dashboard — Excel workbook with slicers (city, product line, payment, date) and charts for ratings, revenue, payments, gross income, and sales trend.",
        },
      ],
    },
  },
];
