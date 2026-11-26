export const skillCategories = [
  {
    category: "Programming Languages",
    description: "Core languages used for backend logic, algorithmic processing, and client applications.",
    skills: [
      { name: "Python", level: "Advanced", icon: "Code2", note: "FastAPI, Data Science, AI/ML scripting" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "Code", note: "Modern asynchronous JS, event loop, DOM" },
      { name: "SQL", level: "Proficient", icon: "Database", note: "Complex queries, joins, window functions" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: "Layout", note: "Semantic structure, responsive styling" }
    ]
  },
  {
    category: "Frontend Development",
    description: "Building responsive, accessible, and high-performance user interfaces.",
    skills: [
      { name: "React.js", level: "Advanced", icon: "Component", note: "Hooks, Context, State management, Component design" },
      { name: "React Native", level: "Intermediate", icon: "Smartphone", note: "Cross-platform mobile UI development" },
      { name: "Material UI (MUI)", level: "Advanced", icon: "Palette", note: "Custom design systems, theme overrides, Emotion" },
      { name: "React Router", level: "Advanced", icon: "Navigation", note: "Dynamic routing, nested routes, guards" },
      { name: "Framer Motion", level: "Proficient", icon: "Sparkles", note: "Layout animations, gesture recognition, scroll effects" }
    ]
  },
  {
    category: "Backend Development",
    description: "Designing secure, modular, and high-concurrency server applications.",
    skills: [
      { name: "FastAPI", level: "Advanced", icon: "Zap", note: "Async routes, Pydantic validation, OpenAPI specs" },
      { name: "RESTful APIs", level: "Advanced", icon: "Network", note: "API versioning, CRUD contracts, status modeling" },
      { name: "Python Backend", level: "Advanced", icon: "Server", note: "Business logic layers, modular package design" },
      { name: "Microservice Concepts", level: "Intermediate", icon: "Boxes", note: "Service boundaries, asynchronous jobs" }
    ]
  },
  {
    category: "Database Management",
    description: "Relational persistence, data modeling, and query execution.",
    skills: [
      { name: "PostgreSQL", level: "Proficient", icon: "Database", note: "Schema design, migrations, relational modeling" },
      { name: "SQL Query Optimization", level: "Proficient", icon: "FileSearch", note: "Indexing, execution plans, foreign keys" },
      { name: "ORM & Query Builders", level: "Proficient", icon: "Table", note: "SQLAlchemy, raw SQL fallback" }
    ]
  },
  {
    category: "AI & Machine Learning",
    description: "Applying intelligence models and signal processing to practical products.",
    skills: [
      { name: "AI/LLM Integration", level: "Proficient", icon: "Bot", note: "Context orchestration, prompt engineering, RAG concepts" },
      { name: "Machine Learning", level: "Proficient", icon: "Brain", note: "Feature extraction, SVM, model evaluation" },
      { name: "EEG Signal Processing", level: "Specialized", icon: "Activity", note: "CSP, Grey Wolf Optimizer (GWO), EEGNet" },
      { name: "Chatbot Systems", level: "Proficient", icon: "MessageSquare", note: "Intent parsing, contextual conversation flows" }
    ]
  },
  {
    category: "Authentication & Integrations",
    description: "Security protocols, third-party authentication, and notification workflows.",
    skills: [
      { name: "OAuth2 / Google Auth", level: "Proficient", icon: "Key", note: "Token validation, OAuth flow integration" },
      { name: "JWT & RBAC", level: "Advanced", icon: "ShieldCheck", note: "Role-based authorization, session security" },
      { name: "Notification Services", level: "Proficient", icon: "Bell", note: "Email dispatch, asynchronous alerts, in-app triggers" },
      { name: "Third-party APIs", level: "Advanced", icon: "Share2", note: "Webhook consumption, payment & booking gateways" }
    ]
  },
  {
    category: "Tools & Platforms",
    description: "Development environments, version control, and static deployment.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", icon: "GitBranch", note: "Branching strategies, PR reviews, CI basics" },
      { name: "Webpack", level: "Proficient", icon: "Package", note: "Custom bundling, loaders, code splitting" },
      { name: "Cloudflare Pages", level: "Proficient", icon: "Cloud", note: "Static hosting, SPA rewrites, Edge caching" },
      { name: "Postman / Thunder Client", level: "Advanced", icon: "Send", note: "API contract testing, environment management" }
    ]
  }
];
