export const skillCategories = [
  {
    category: "Programming Languages",
    description: "Core languages used for asynchronous backend services, machine learning pipelines, and frontend clients.",
    skills: [
      { name: "Python (3.11+)", level: "Advanced", icon: "Code2", note: "FastAPI, SQLAlchemy, MNE-Python, asyncpg, ML scripting" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "Code", note: "Asynchronous patterns, DOM APIs, event-driven architecture" },
      { name: "TypeScript", level: "Proficient", icon: "Code", note: "Type safety, interfaces, React Native & backend typing" },
      { name: "SQL (PostgreSQL)", level: "Advanced", icon: "Database", note: "Multi-schema design, PGCRYPTO encryption, indexing" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: "Layout", note: "Responsive Flexbox/Grid, animations, accessible semantics" }
    ]
  },
  {
    category: "Backend & Microservices",
    description: "High-concurrency asynchronous API design, background scheduling, and ORM data layers.",
    skills: [
      { name: "FastAPI", level: "Advanced", icon: "Zap", note: "Async endpoints, Pydantic v2 validation, OpenAPI documentation" },
      { name: "SQLAlchemy 2.0", level: "Advanced", icon: "Table", note: "Async ORM mapping, connection pooling, Alembic migrations" },
      { name: "Pydantic v2", level: "Advanced", icon: "ShieldCheck", note: "Data contract modeling, payload sanitization, type validation" },
      { name: "APScheduler", level: "Advanced", icon: "Bell", note: "Timezone-aware cron & interval jobs for medicine/vaccine alerts" },
      { name: "Uvicorn & Gunicorn", level: "Proficient", icon: "Server", note: "ASGI production servers, worker process management" }
    ]
  },
  {
    category: "Frontend & Mobile",
    description: "Multi-portal web applications, shared monorepo component systems, and cross-platform mobile apps.",
    skills: [
      { name: "React 18 & 19", level: "Advanced", icon: "Component", note: "Hooks, Context, custom interceptors, state management" },
      { name: "React Native & Expo", level: "Proficient", icon: "Smartphone", note: "SDK 54, React Navigation v7, multi-variant app builds" },
      { name: "Material UI (MUI v5)", level: "Advanced", icon: "Palette", note: "Custom design systems, Emotion CSS-in-JS, theme overrides" },
      { name: "Vite Monorepos", level: "Advanced", icon: "Package", note: "NPM workspaces (@curealyf/shared-ui, multi-web portals)" },
      { name: "React Router v6/v7", level: "Advanced", icon: "Navigation", note: "Dynamic routing, nested layouts, protected route guards" },
      { name: "Recharts & Visuals", level: "Proficient", icon: "Activity", note: "Interactive analytics dashboards and metric visualizations" }
    ]
  },
  {
    category: "Database & Security",
    description: "Enterprise persistence, field-level encryption, blind indexing, and caching.",
    skills: [
      { name: "PostgreSQL", level: "Advanced", icon: "Database", note: "PGCRYPTO AES encryption at rest, multi-schema isolation" },
      { name: "Redis", level: "Proficient", icon: "Boxes", note: "Upstash Serverless, JTI token revocation, rate limiting" },
      { name: "Field-Level Encryption", level: "Advanced", icon: "Key", note: "AES-256-GCM via AWS KMS, blind indexing with HMAC-SHA-256" },
      { name: "asyncpg", level: "Advanced", icon: "Database", note: "High-throughput async connection pooling for chatbot queries" },
      { name: "Google Identity / OAuth2", level: "Advanced", icon: "ShieldCheck", note: "@react-oauth/google, ID token validation, smart profile linking" }
    ]
  },
  {
    category: "AI, ML & Chatbots",
    description: "Conversational state machines, biomedical signal processing, and AI product integrations.",
    skills: [
      { name: "Mili AI Chatbot Engine", level: "Advanced", icon: "Bot", note: "Graph/Finite State Machine (FSM), dynamic role-based triage" },
      { name: "AIMD AI Vision & RAG", level: "Specialized", icon: "Brain", note: "Clinical protocol RAG, Gemini API integration, medical NLP" },
      { name: "MNE-Python & EEG", level: "Specialized", icon: "Activity", note: "Artifact rejection (FastICA), 10-20 montage, BCI Competition IV" },
      { name: "CSP & FB-CSP", level: "Advanced", icon: "Sparkles", note: "Common Spatial Patterns across sub-bands for spatial covariance" },
      { name: "GWO & EEGNet", level: "Advanced", icon: "Cpu", note: "Grey Wolf Optimizer for SVM tuning, depthwise separable CNNs" }
    ]
  },
  {
    category: "Notifications & Integrations",
    description: "Multi-channel alerting pipelines, payment gateways, and third-party APIs.",
    skills: [
      { name: "Expo Push Notifications", level: "Advanced", icon: "Bell", note: "High-priority Android channels, lock-screen interactive categories" },
      { name: "SendGrid & SMTP", level: "Advanced", icon: "Send", note: "Transactional vaccination alerts, appointment notifications" },
      { name: "Firebase Cloud Messaging", level: "Proficient", icon: "Bell", note: "Real-time order handoff push notifications (Mealno)" },
      { name: "Stripe & Razorpay", level: "Proficient", icon: "Share2", note: "Cross-border payment gateways, webhook transaction verification" },
      { name: "WebRTC & Twilio", level: "Intermediate", icon: "Network", note: "Video teleconsultation, SMS OTP verification" }
    ]
  },
  {
    category: "DevOps & Cloud Tools",
    description: "Containerization, continuous integration, static hosting, and Linux administration.",
    skills: [
      { name: "Docker", level: "Proficient", icon: "Package", note: "Multi-stage production container builds, microservice orchestration" },
      { name: "Coolify PaaS & GitHub Actions", level: "Proficient", icon: "Cloud", note: "Automated CI/CD pipelines, containerized deployments" },
      { name: "Cloudflare Pages & Nginx", level: "Advanced", icon: "Cloud", note: "Static SPA deployment, edge caching, reverse proxy routing" },
      { name: "Git & GitHub", level: "Advanced", icon: "GitBranch", note: "Trunk-based development, code reviews, organization repos" }
    ]
  }
];
