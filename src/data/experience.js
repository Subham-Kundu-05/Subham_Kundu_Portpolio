export const experienceData = [
  {
    id: "curealife-healthtech",
    company: "CureALife (CureALyF / CareBridge Healthcare System)",
    role: "Full-Stack Developer / AI Product Engineer",
    period: "August 2025 – Present",
    employmentType: "Full-time / Active",
    location: "Kolkata, India",
    department: "Core Engineering & AI Product Innovation",
    summary: "An integrated enterprise healthcare and telemedicine platform empowering patients, doctors, and clinic administrators with end-to-end clinical workflows, automated medicine/vaccine schedulers, dynamic clinical vitals trackers, and 'Mili'—an intelligent role-aware AI triage chatbot.",
    responsibilities: [
      "Architected and Engineered the 'Mili' Conversational AI Chatbot: Designed a dynamic Graph / Finite State Machine (FSM) engine in FastAPI and PostgreSQL (asyncpg) with role-based flows (guest, patient, clinician), context-aware state persistence, free-text input capture, automated support ticket escalation, and a responsive React/MUI chat widget with multi-bubble delayed rendering.",
      "Engineered Mission-Critical Background Schedulers & Multi-Channel Notifications: Developed distributed background schedulers using APScheduler for real-time medication intake verification and 7-day vaccination advance/overdue tracking; implemented high-priority mobile push notifications via Expo with interactive response actions, alongside SendGrid email dispatches.",
      "Integrated Secure Google OAuth (SSO) & Context-Aware Profile Resolution: Implemented Google OAuth2 authentication across frontend and backend, incorporating Google token verification, automated profile matching with encrypted email hashes, 1-click registration, and a multi-profile family member selector (rel_id) that preserves deep-link appointment navigation.",
      "Implemented 20+ Validated Clinical Decision-Support Trackers: Developed and upgraded interactive, standardized clinical scoring engines (including PHQ-9, GAD-7, MMSE, ASCVD, Child-Pugh, NAFLD, CURB-65, COPD BODE, STOP-Bang, DAS28, and Palliative ECOG/ESAS-r) within @curealyf/shared-ui, modernizing UI/UX workflows across patient and physician portals.",
      "Modernized Monorepo Component Architecture (@curealyf/shared-ui): Re-engineered shared UI components across user-web, doctor-web, and admin-web, including multi-step modal dialogs for appointment slot booking, patient UHID search, walk-in/charity token generation (WalkinToken.jsx), and client IP activity auditing.",
      "Pioneered the AIMD (AI in Medical Diagnostics) Strategy: Established a clinically safe, deterministic foundation eliminating hallucination risks in regulated healthcare workflows, while laying the technical roadmap for hybrid neuro-symbolic LLM RAG (Google Gemini API / Med-PaLM) for clinical protocol retrieval and automated SOAP consultation notes."
    ],
    technologies: [
      "Python 3.11+",
      "FastAPI",
      "PostgreSQL (PGCRYPTO)",
      "SQLAlchemy 2.0",
      "Pydantic v2",
      "asyncpg",
      "APScheduler",
      "Expo Push API",
      "SendGrid",
      "React 18",
      "Vite Monorepo",
      "Material UI",
      "Google OAuth 2.0",
      "JWT & RBAC",
      "Docker"
    ],
    technicalChallenge: {
      challenge: "Preventing duplicate notification storms and managing race conditions across distributed background schedulers (APScheduler) for medicine dose reminders across different patient timezones, while ensuring notifications immediately halt if a patient marks a dose as taken or skipped in the app.",
      solution: "Engineered an idempotent daily-log synchronization model in medicine_scheduler.py using Asia/Kolkata timezone normalization. Before dispatching any push notification, the scheduler verifies or atomically initializes today's medicine log record; if the status has transitioned from pending to taken or skipped, notification dispatch is safely terminated. Furthermore, mobile push payloads utilize dedicated Android notification channels (curealyf-urgent-alerts) and category tags (MEDICINE_CATEGORY) to handle user actions directly from the lock screen."
    },
    highlights: [
      "Built 'Mili' AI triage chatbot serving patients, clinicians, and guests with zero-hallucination state execution.",
      "Engineered automated adherence tracking covering daily dosage cycles and 7-day vaccination alerts.",
      "Delivered 20+ interactive medical calculators adopted across doctor consultations and patient dashboards."
    ]
  }
];
