export const personalData = {
  name: "Subham Kundu",
  role: "Full-Stack Software Engineer & AI Product Developer",
  specialization: "AI Product Development | Full-Stack Engineering | Backend Architecture | Distributed Systems",
  tagline: "Building resilient enterprise healthcare platforms, high-throughput backend microservices, and clinically safe AI systems.",
  introduction: "I build practical, scalable software products by combining full-stack engineering, robust backend architecture, and AI-driven solutions. Currently engineering enterprise healthcare platforms, automated clinical schedulers, and role-aware conversational AI systems at CureALife.",
  extendedBio: [
    "I am a Full-Stack Software Engineer with specialized experience in architecting high-performance asynchronous backends (FastAPI, PostgreSQL, Redis), building modern multi-portal frontends (React 18/19, Material UI, Vite monorepos), and engineering production-grade AI product workflows.",
    "At CureALife (CureALyF / CareBridge Healthcare System), which I joined in August 2025, I lead the development of mission-critical healthcare infrastructure—ranging from 'Mili' (a graph-based conversational AI triage engine) and timezone-aware medication/vaccination background schedulers (APScheduler, Expo Push, SendGrid) to 20+ standardized clinical decision-support trackers (PHQ-9, GAD-7, ASCVD, ECOG) and secure Google OAuth SSO account linking.",
    "As an independent founder and engineer, I architected Mealno, a hyperlocal cloud kitchen and food delivery platform (live at mealno.in) featuring Haversine geospatial order batching, multi-tenant RBAC, and serverless PostgreSQL/Redis. My academic research focuses on biomedical signal processing, developing leak-free EEG classification pipelines using MNE-Python, Filter Bank CSP, GWO-tuned SVMs, and EEGNet."
  ],
  location: "Kolkata, West Bengal, India",
  email: "subhamkundu703@gmail.com",
  phone: "+91 8116952030",
  phoneRaw: "+918116952030",
  profileImage: "/images/profile/SubhamProfile.jpeg",
  // Image framing and zoom controls for header avatar:
  avatarSettings: {
    objectPosition: "center 20%", // Vertical/horizontal focus: e.g. "center top", "center 15%", "50% 30%"
    zoom: 1.15, // Zoom scale: 1 = normal, 1.2 = zoom in 20%, 0.9 = zoom out
  },
  github: "https://github.com/Subham-Kundu-05",
  githubUsername: "Subham-Kundu-05",
  linkedin: "https://www.linkedin.com/in/subham-kundu-050802sk",
  resumePath: "/resume.pdf",
  availableForHire: true,
  focusAreas: [
    {
      title: "Enterprise Healthcare & Telemedicine",
      description: "Engineering multi-portal clinical platforms (CureALife / CareBridge), HIPAA/GDPR data protection, and 20+ interactive diagnostic scorecards.",
      icon: "ShieldCheck"
    },
    {
      title: "Conversational AI & Clinical Triage",
      description: "Designing deterministic Graph/FSM AI engines ('Mili') for safe patient triage, symptom evaluation, and automated ticket escalation.",
      icon: "Bot"
    },
    {
      title: "Backend Microservices & Async APIs",
      description: "Architecting high-throughput FastAPI REST services, SQLAlchemy 2.0 ORM, Pydantic v2 schemas, and connection-pooled asyncpg.",
      icon: "Server"
    },
    {
      title: "Distributed Schedulers & Real-Time Push",
      description: "Timezone-aware APScheduler background jobs, Expo mobile push with interactive categories, and transactional SendGrid dispatchers.",
      icon: "Zap"
    },
    {
      title: "Full-Stack Frontends & Monorepos",
      description: "Building responsive React 18/19 applications, shared UI design systems (@curealyf/shared-ui), and cross-platform React Native/Expo apps.",
      icon: "Layers"
    }
  ]
};
