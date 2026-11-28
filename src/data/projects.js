export const projectsData = [
  {
    id: "carebridge",
    title: "CareBridge",
    subtitle: "Cross-Border Medical Tourism & Healthcare Coordination Platform",
    tagline: "A HIPAA/GDPR-compliant healthcare platform connecting international patients with accredited hospitals and clinicians to coordinate medical travel, treatment packages, multi-currency escrow payments, and teleconsultations.",
    category: "Enterprise Healthcare Platform",
    featured: true,
    role: "Full-Stack Software Engineer / Team Lead",
    organization: "CureALife (CureALyF Healthcare System)",
    status: "Active Production Architecture",
    summary: "CareBridge is a comprehensive telemedicine and cross-border medical facilitation platform engineered to streamline international patient care, treatment quotation assembly, clinical record evaluation, and cross-timezone teleconsultations.",
    problemStatement: "Navigating international medical treatments is plagued by opaque pricing, fragmented medical documentation, strict cross-border regulatory hurdles (HIPAA, GDPR, DPDP), and the difficulty of conducting teleconsultations across disparate timezones with multi-currency payment settlement.",
    proposedSolution: "Architected an asynchronous FastAPI backend paired with a dual-variant React Native / Expo mobile application (APP_VARIANT=patient & APP_VARIANT=staff) from a unified codebase. The platform delivers zero-trust Protected Health Information (PHI) encryption, multi-currency escrow handling via Stripe & Razorpay, and WebRTC video teleconsultation.",
    myRoleAndContributions: [
      "Architected an asynchronous, high-throughput backend in FastAPI alongside a dual-variant React Native / Expo mobile app (APP_VARIANT=patient & APP_VARIANT=staff), enabling distinct role-based experiences for international patients, hospital admins, clinicians, and coordinators from a single codebase.",
      "Engineered a zero-trust, HIPAA/GDPR/DPDP-compliant data security layer featuring application-layer Field-Level Encryption (AES-256-GCM via AWS KMS envelope encryption) for all Protected Health Information (PHI) across an 8-schema PostgreSQL database, combined with asymmetric RS256 JWT auth and Redis-backed session/JTI revocation.",
      "Integrated cross-border payment gateways (Stripe & Razorpay) with webhook-driven transaction verification, automated programmatic PDF generation for medical visa invitation letters and invoices via ReportLab, and WebRTC video teleconsultation with cross-timezone slot scheduling.",
      "Formulated normalized relational schemas across 8 dedicated PostgreSQL schemas (core, clinical, travel, ops, finance, compliance, hospital) with automated migration pipelines via Alembic.",
      "Built resilient background tasks using Celery and Redis to handle asynchronous document sanitization, virus scans, and DICOM medical imaging uploads to AWS S3."
    ],
    technologies: [
      "Python 3.11+",
      "FastAPI (Async)",
      "TypeScript",
      "React Native (0.81)",
      "Expo (SDK 54)",
      "PostgreSQL (8 Schemas)",
      "SQLAlchemy 2.0 (asyncpg)",
      "Pydantic v2",
      "AWS KMS (AES-256-GCM)",
      "AWS S3",
      "Redis",
      "Stripe & Razorpay",
      "ReportLab",
      "WebRTC / Twilio"
    ],
    features: [
      {
        title: "Dual-Variant Mobile Architecture",
        description: "Single codebase compiling into distinct Patient and Staff mobile APKs via APP_VARIANT environment injection and customized Gradle pickFirst rules."
      },
      {
        title: "Zero-Trust Envelope Encryption",
        description: "Application-layer Field-Level Encryption (AES-256-GCM) with AWS KMS envelope encryption for all sensitive PHI data."
      },
      {
        title: "Blind-Indexed Database Search",
        description: "Deterministic HMAC-SHA-256 lookup hashes with isolated pepper keys allowing exact-match queries and unique constraints without decrypting plaintext."
      },
      {
        title: "Cross-Border Payment & Invoicing",
        description: "Multi-currency escrow settlement integrating Stripe and Razorpay webhooks, paired with programmatic ReportLab PDF generation for medical visas."
      },
      {
        title: "Cross-Timezone Teleconsultation",
        description: "WebRTC peer-to-peer video rooms paired with timezone-normalized appointment scheduling and Twilio SMS/OTP verification."
      }
    ],
    architecture: {
      client: "Dual-variant React Native mobile client (Expo SDK 54, React Navigation v7, Redux Toolkit, Zustand) and React web dashboards.",
      server: "High-throughput asynchronous FastAPI microservices with SQLAlchemy 2.0 asyncpg connection pooling and Pydantic v2 validation.",
      database: "PostgreSQL with multi-schema isolation (core, clinical, travel, ops, finance, compliance, hospital) and Redis caching.",
      security: "AES-256-GCM Field-Level Encryption via AWS KMS, asymmetric RS256 JWTs, and Redis JTI revocation blacklisting."
    },
    architectureFlow: [
      "Patient/Staff request received via React Native client with RS256 Bearer JWT",
      "FastAPI validates JWT claims against Redis JTI blocklist for real-time revocation checks",
      "Field-Level Encryption module decrypts PHI payloads using AWS KMS envelope data keys",
      "Service layer coordinates clinical quotation, appointment booking, or visa workflows",
      "PostgreSQL persists encrypted records while updating HMAC-SHA-256 blind indexes",
      "Webhooks notify Stripe/Razorpay and push real-time alerts via Expo / SendGrid"
    ],
    challenges: [
      {
        challenge: "Maintaining Database Searchability & Unique Constraints over AES-256-GCM Encrypted PHI.",
        solution: "Engineered a blind-indexing architecture separating data confidentiality from searchability. While raw data was encrypted as binary payloads (nonce + ciphertext + auth tag), a deterministic cryptographic lookup hash (HMAC-SHA-256 using an isolated pepper key) was computed for queryable fields (e.g., email_hash). This allowed exact-match queries and unique constraints at the database level with zero performance overhead, without ever decrypting or exposing sensitive plaintext data in the database engine."
      },
      {
        challenge: "Cross-Platform Multi-Variant Native Build Collisions & C++ Library Duplication.",
        solution: "Implemented custom Expo prebuild automation utilizing environment injection (APP_VARIANT) and tailored Android Gradle packaging options (pickFirst rules across x86, arm64 architectures), achieving 65%+ code reuse with isolated APK release builds."
      }
    ],
    learnings: [
      "Mastered defense-in-depth security architectures for HIPAA/GDPR regulated clinical systems.",
      "Gained deep expertise in cryptographic blind indexing and AWS KMS envelope key rotations.",
      "Refined monorepo cross-platform development using React Native and Expo."
    ],
    github: null, // Enterprise proprietary
    liveDemo: null,
    screenshots: [
      {
        title: "CareBridge Multi-Portal Architecture",
        caption: "Cross-border healthcare coordination connecting international patients, clinicians, and hospital coordinators.",
        placeholderText: "CareBridge Telemedicine Architecture"
      },
      {
        title: "Blind-Indexed PHI Security Flow",
        caption: "Field-level AES-256-GCM encryption with HMAC-SHA-256 blind indexes for zero-leakage searchability.",
        placeholderText: "HIPAA Zero-Trust Cryptography Engine"
      },
      {
        title: "Dual-Variant Mobile Interface",
        caption: "Patient and Clinical Staff mobile applications built on Expo SDK 54 and React Navigation v7.",
        placeholderText: "CareBridge Cross-Platform Mobile Suite"
      }
    ]
  },
  {
    id: "mealno",
    title: "Mealno",
    subtitle: "Hyperlocal Cloud Kitchen & Food Delivery Platform",
    tagline: "A scalable multi-tenant food delivery and cloud kitchen management platform connecting customers, kitchen vendors, zonal administrators, and delivery riders with automated order batching, zone-based routing, and real-time status tracking.",
    category: "Hyperlocal Logistics & E-Commerce",
    featured: true,
    role: "Founder / Lead Architect & Developer",
    organization: "Mealno Tech (Independent Product)",
    status: "Live in Production (mealno.in)",
    summary: "Mealno is a production-deployed food delivery and cloud kitchen operations platform engineered with FastAPI, React 19, React Native, and serverless PostgreSQL/Redis. It automates geospatial delivery routing, vendor catalog management, and transactional order handoffs.",
    problemStatement: "Traditional food delivery aggregators impose steep commission rates (25–35%) on local food businesses, while disjointed single-order dispatch models lead to high rider travel overhead, vehicle capacity underutilization, and delayed fulfillment.",
    proposedSolution: "Engineered an end-to-end multi-tenant marketplace with 5 dedicated role portals (Customer, Kitchen, Rider, Zonal Admin, Super Admin). Built an automated geospatial order batching algorithm using Haversine geodesic distance clustering, cutting delivery logistics overhead.",
    myRoleAndContributions: [
      "Architected Multi-Tenant Backend & Security Layer: Engineered a high-performance REST API in FastAPI and SQLAlchemy across 5 distinct user roles (Customer, Cloud Kitchen, Rider, Zonal Admin, Super Admin), integrating dual-token JWT authentication (access & refresh rotation) with Redis-backed instant token revocation and account lockout protection.",
      "Engineered Geospatial Routing & Order Batching Algorithm: Designed a real-time dispatch and geofencing engine utilizing the Haversine formula to validate vendor serviceability within a 2 km radius and automatically cluster orders within 0.7 km into multi-drop delivery batches, cutting rider dispatch overhead and fulfillment costs.",
      "Implemented Real-Time Notification & Invoicing Pipeline: Integrated Firebase Cloud Messaging (FCM) background tasks for instant order handoffs between kitchens and couriers, and built an automated headless PDF invoice generator with transactional SMTP email dispatch upon order completion.",
      "Built Responsive Portals & PWA Interfaces: Developed 5 dedicated React 19 dashboards styled with Material UI, implementing location-aware menus, dynamic cart validation, real-time analytics with Recharts, and PWA capabilities for offline resilience and mobile-first ordering.",
      "Established Production CI/CD & Infrastructure: Configured Docker multi-stage builds deployed via GitHub Actions to Coolify PaaS, paired with Neon Serverless PostgreSQL (SSL pooling) and Upstash Redis."
    ],
    technologies: [
      "Python 3.11",
      "FastAPI",
      "React 19",
      "React Native / Expo",
      "TypeScript",
      "PostgreSQL (Neon Serverless)",
      "Redis (Upstash)",
      "SQLAlchemy",
      "Pydantic",
      "Docker",
      "Coolify PaaS",
      "GitHub Actions",
      "Firebase Cloud Messaging (FCM)",
      "MapLibre GL / Google Maps",
      "Material UI",
      "Recharts"
    ],
    features: [
      {
        title: "Haversine Geospatial Order Batching",
        description: "Clusters pending orders within a 3–4.5 minute readiness window and 0.7 km radius into optimized multi-drop rider delivery routes."
      },
      {
        title: "5 Role-Based Operational Portals",
        description: "Dedicated React 19 dashboards for Customers, Cloud Kitchens, Delivery Riders, Zonal Admins, and Super Administrators."
      },
      {
        title: "Dual-Token JWT & Redis Invalidation",
        description: "Access & refresh token rotation with Upstash Redis blacklisting for instant cross-device session termination."
      },
      {
        title: "Transactional Cart & Stock Integrity",
        description: "Atomic database transactions preventing inventory race conditions and pricing discrepancies during concurrent checkout surges."
      },
      {
        title: "Instant Push & Invoicing",
        description: "FCM mobile push notifications for instant kitchen-to-courier handoffs, alongside automated headless PDF receipts."
      }
    ],
    architecture: {
      client: "5 React 19 web applications (user-web, vendor-page, delivery-web, admin-web, landing page) + React Native / Expo mobile app.",
      server: "FastAPI asynchronous microservices deployed in Docker containers on Coolify PaaS behind Nginx reverse proxy.",
      database: "Neon Serverless PostgreSQL with SSL connection pooling and Upstash Serverless Redis for distributed rate limiting.",
      security: "SlowAPI rate limiting, Bcrypt password hashing, dual-token rotation, and sanitized SQL parameterized queries."
    },
    architectureFlow: [
      "Customer places order on React 19 client with real-time cart validation",
      "FastAPI verifies vendor 2 km serviceability radius using Haversine coordinates",
      "Atomic transaction commits order to PostgreSQL and triggers FCM kitchen notification",
      "Order batching algorithm clusters nearby orders (0.7 km radius) into multi-drop routes",
      "Rider accepts dispatch and coordinates delivery with live status tracking",
      "System issues automated PDF invoice and transactional confirmation email"
    ],
    challenges: [
      {
        challenge: "Balancing delivery dispatch latency with rider efficiency without stranding single orders or overloading riders with divergent geographic delivery paths.",
        solution: "Engineered an automated clustering and batching algorithm in FastAPI that runs across active orders within a strict 3 to 4.5-minute readiness window. The system uses Haversine geodesic distance calculation to group up to 4 orders within a 0.7 km radius under the same zonal sector, while automatically routing orders with more than 10 items as direct single deliveries to prevent vehicle capacity bottlenecks."
      },
      {
        challenge: "Enforcing stateless JWT invalidation and brute-force defense without degrading API availability during Redis outages.",
        solution: "Built a resilient Redis middleware layer that validates JTI blocklists on logout and tracks login failures with fail-open fallback mechanisms—ensuring core authentication remains operational even if the remote Redis cache experiences latency or intermittent disconnects."
      }
    ],
    learnings: [
      "Architected a complete high-availability marketplace without reliance on expensive third-party platforms.",
      "Gained deep operational mastery of geospatial clustering mathematics and delivery batching heuristics.",
      "Engineered automated containerized CI/CD pipelines deploying to self-hosted PaaS infrastructure."
    ],
    github: "https://github.com/mealno-tech/mealno-backend",
    liveDemo: "https://mealno.in",
    screenshots: [
      {
        title: "Mealno Hyperlocal Ordering & Batching",
        caption: "Customer ordering interface and cloud kitchen operational dispatch system live at mealno.in.",
        placeholderText: "Mealno Hyperlocal Platform UI"
      },
      {
        title: "Geospatial Clustering Engine",
        caption: "Haversine geodesic batching algorithm clustering multi-drop orders within a 0.7 km radius.",
        placeholderText: "Geospatial Dispatch Engine"
      },
      {
        title: "Cloud Kitchen Vendor Portal",
        caption: "Live order processing, real-time item availability toggles, and revenue analytics for restaurant partners.",
        placeholderText: "Mealno Vendor Dashboard"
      }
    ]
  },
  {
    id: "eeg-research",
    title: "EEG Signal Classification & Mental State Analysis Pipeline",
    subtitle: "Biomedical Machine Learning & Deep Learning for Brain-Computer Interfaces",
    tagline: "An end-to-end biomedical machine learning and deep learning pipeline that preprocesses multi-channel EEG brainwave signals, extracts spatio-temporal patterns, and classifies neurological and cognitive states with high accuracy for assistive brain-computer interfaces and mental state monitoring.",
    category: "AI & Biomedical Signal Processing",
    featured: true,
    role: "Researcher & Algorithm Engineer",
    organization: "MAKAUT CSE Department / Academic Research",
    status: "Validated Experimental Pipeline",
    summary: "A scientifically rigorous computational pipeline built with MNE-Python, TensorFlow/Keras, and Scikit-learn. Evaluates Filter Bank Common Spatial Patterns (FB-CSP), Grey Wolf Optimizer (GWO) tuned Support Vector Machines, and compact EEGNet architectures on benchmark BCI Competition IV datasets.",
    problemStatement: "Multi-channel raw EEG signals suffer from high non-stationarity, extremely low signal-to-noise ratios (microvolt level), and significant inter-subject variability, which frequently causes classical machine learning models to overfit or fail across acquisition sessions.",
    proposedSolution: "Formulated an end-to-end leak-free pipeline incorporating standard 10–20 electrode montage mapping, 8–30 Hz Butterworth bandpass filtering (Mu and Beta rhythms), FastICA artifact rejection, and Filter Bank CSP across sub-bands. Evaluated GWO-tuned SVM kernels alongside parameter-efficient EEGNet depthwise separable convolutions under strict Stratified K-Fold cross-validation.",
    myRoleAndContributions: [
      "Architected an End-to-End Signal Preprocessing Pipeline: Designed a scientifically rigorous, leak-free EEG preprocessing workflow using MNE-Python, applying average re-referencing, standard 10–20 electrode montage mapping, 8–30 Hz Butterworth bandpass filtering (Mu and Beta rhythms), and FastICA for ocular and muscular artifact rejection.",
      "Formulated Advanced Spatial & Frequency Feature Extraction: Implemented Common Spatial Patterns (CSP) and Filter Bank CSP (FB-CSP) across sub-bands (8–12 Hz, 12–16 Hz, 16–20 Hz, 20–30 Hz) combined with Multitaper Power Spectral Density (PSD) to maximize class-discriminative spatial covariance.",
      "Engineered Hybrid ML & Deep Learning Architectures: Developed an SVM classification pipeline optimized via Grey Wolf Optimizer (GWO) metaheuristic hyperparameter tuning, and constructed a compact EEGNet convolutional architecture (depthwise and separable 2D convolutions) for end-to-end spatio-temporal feature learning.",
      "Conducted Rigorous Cross-Validation: Evaluated classification accuracy across subject-specific sessions on BCI Competition IV 2a & 2b datasets, preventing data leakage through pipeline-isolated transformers."
    ],
    technologies: [
      "Python",
      "MNE-Python",
      "TensorFlow / Keras",
      "Scikit-learn",
      "NumPy & SciPy",
      "Matplotlib",
      "Common Spatial Patterns (CSP)",
      "Filter Bank CSP (FB-CSP)",
      "Grey Wolf Optimizer (GWO)",
      "EEGNet",
      "FastICA",
      "SVM (RBF Kernel)"
    ],
    features: [
      {
        title: "Leak-Free Preprocessing Pipeline",
        description: "Average re-referencing, 10–20 montage alignment, 8–30 Hz Butterworth filtering, and FastICA ocular artifact removal."
      },
      {
        title: "Filter Bank CSP (FB-CSP)",
        description: "Frequency sub-band decomposition (8–12, 12–16, 16–20, 20–30 Hz) isolating discriminative sensorimotor desynchronization."
      },
      {
        title: "GWO Metaheuristic SVM Tuning",
        description: "Grey Wolf Optimizer algorithm exploring continuous hyperplanes for optimal SVM penalty C and gamma parameters."
      },
      {
        title: "EEGNet Deep Learning",
        description: "Compact CNN with 2D temporal convolution followed by depthwise and separable convolutions for efficient spatial-temporal learning."
      }
    ],
    architecture: {
      client: "MNE interactive topographic visualizers, ERP analysis plots, and analytical evaluation notebooks.",
      server: "Python scientific data processing pipeline utilizing NumPy, SciPy, MNE, and TensorFlow.",
      database: "Binary biomedical signal archives (.gdf - General Data Format) from BCI Competition IV.",
      security: "Anonymized, standardized public scientific benchmark datasets."
    },
    architectureFlow: [
      "Raw Multi-Channel EEG Signals (BCI Competition IV 2a/2b .gdf files)",
      "Average re-referencing & standard 10–20 electrode montage mapping",
      "8–30 Hz Butterworth bandpass filtering (Mu & Beta sensorimotor rhythms)",
      "FastICA component decomposition to remove ocular & muscular artifacts",
      "Filter Bank CSP spatial covariance feature extraction across 4 sub-bands",
      "Classification & evaluation using GWO-tuned SVM vs. End-to-end EEGNet",
      "Leak-free Stratified K-Fold cross-validation metric verification"
    ],
    challenges: [
      {
        challenge: "Multi-channel raw EEG signals suffer from high non-stationarity, extremely low signal-to-noise ratios (SNR at microvolt levels), and significant inter-subject variability, which frequently causes classical models to overfit or fail across sessions.",
        solution: "Applied Filter Bank Common Spatial Patterns (FB-CSP) to isolate frequency-specific spatial projections and integrated strict leak-free Stratified K-Fold cross-validation. Additionally, utilized EEGNet's parameter-efficient depthwise separable convolutions to prevent overfitting on limited trial counts and maintain high generalization across subject recording sessions."
      }
    ],
    learnings: [
      "Mastered mathematical formulations of spatial covariance matrices and eigenvalue decomposition in spatial filtering.",
      "Developed deep expertise in metaheuristic optimization algorithms (GWO) applied to high-dimensional machine learning.",
      "Formulated reproducible, peer-reviewed scientific methodology for neurotechnological signal analysis."
    ],
    github: "https://github.com/Subham-Kundu-05/eeg-mental-health-detection",
    liveDemo: null,
    screenshots: [
      {
        title: "EEG Topographic & Spatial Covariance Analysis",
        caption: "Topographic projection maps distinguishing motor imagery brainwave rhythms across 22 channels.",
        placeholderText: "EEG Spatial Filtering & Topographic Projections"
      },
      {
        title: "Comparative Algorithmic Benchmarking",
        caption: "Cross-validation accuracy and Kappa coefficient comparisons across CSP-SVM, GWO-SVM, and EEGNet.",
        placeholderText: "Biomedical Model Evaluation Benchmarks"
      }
    ]
  },
  {
    id: "edupre",
    title: "Edupre",
    subtitle: "Academic Management & Attendance Portal",
    tagline: "A role-based academic portal that enables institutions, educators, and students to manage department rosters, record daily subject-wise attendance, and audit academic records through specialized dashboards.",
    category: "EdTech & Academic Management",
    featured: false,
    role: "Full-Stack Developer",
    summary: "Built a 3-tier academic management portal featuring isolated workflows for Administrators, Teachers, and Students. Supports department cohort provisioning (BCS3A–BCS3D), real-time subject-wise attendance tracking, and historical record filtering.",
    technologies: ["JavaScript (ES6+)", "HTML5", "CSS3", "React.js", "Web Storage API", "Flexbox/Grid"],
    github: "https://github.com/Subham-Kundu-05/edupre1"
  },
  {
    id: "weather-application",
    title: "Atmosphere",
    subtitle: "Real-Time Weather Forecasting Dashboard",
    tagline: "A responsive weather forecasting dashboard that consumes live meteorological REST APIs to deliver instant city-level weather telemetry, temperature extremes, humidity levels, and atmospheric metrics.",
    category: "Frontend Web Application",
    featured: false,
    role: "Frontend Developer",
    summary: "Engineered a live meteorological dashboard consuming OpenWeatherMap REST APIs with asynchronous Fetch/await patterns, defensive status verification, and responsive multi-card environmental telemetry.",
    technologies: ["JavaScript (ES6+)", "Bootstrap 5", "HTML5", "CSS3", "OpenWeatherMap API", "Fetch API"],
    github: "https://github.com/Subham-Kundu-05/weather-web"
  },
  {
    id: "sk-calculator",
    title: "Interactive Web Calculator",
    subtitle: "Expression Evaluation & Precision Calculation Engine",
    tagline: "A responsive, browser-based arithmetic calculator providing instant expression evaluation, input stream manipulation, and an intuitive glassmorphic user interface.",
    category: "Frontend Web Application",
    featured: false,
    role: "Frontend Developer (CodSoft Internship)",
    summary: "Developed during the CodSoft engineering internship, featuring a chained arithmetic evaluation engine, dynamic input stream sanitization preventing consecutive operators, and a retro-modern glassmorphic UI.",
    technologies: ["JavaScript (ES6+)", "HTML5", "CSS3", "DOM APIs", "Event-Driven Architecture"],
    github: "https://github.com/Subham-Kundu-05/CODSOFT-task3"
  },
  {
    id: "sk-travelers",
    title: "SK Travelers",
    subtitle: "Destination & Tourism Landing Page",
    tagline: "A modern, visually immersive travel exploration landing page designed to showcase destination itineraries, travel guides, and booking call-to-actions across desktop and mobile devices.",
    category: "Frontend Web Application",
    featured: false,
    role: "Frontend Developer",
    summary: "Designed a responsive travel destination showcase featuring transparent sticky navigation, hover-zoom card micro-interactions (Goa, Kashmir, Ladakh), and high-contrast backdrop text overlays.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Remix Icon", "CSS Grid & Flexbox"],
    github: "https://github.com/Subham-Kundu-05/lovebird"
  },
  {
    id: "mili-ai-chatbot",
    title: "Mili Conversational AI Triage Engine",
    subtitle: "Graph-Based FSM Chatbot & Clinical Intake System",
    tagline: "Role-aware conversational AI engine dynamically adapting to Guest, Patient, and Clinician personas with zero hallucination risk.",
    category: "AI & Healthcare Conversational Systems",
    featured: false,
    role: "AI Product Engineer (CureALife)",
    summary: "Engineered a custom Graph-based Finite State Machine (FSM) conversational engine running on FastAPI and asyncpg. Evaluates patient symptoms, routes appointment bookings, and automatically generates support tickets on edge cases.",
    technologies: ["Python", "FastAPI", "PostgreSQL (asyncpg)", "React 18", "Material UI", "FSM Architecture"],
    github: null
  },
  {
    id: "google-auth-service",
    title: "Google OAuth (SSO) & Profile Resolution",
    subtitle: "Smart Account Linking & Family Member Selector",
    tagline: "One-click Google authentication validating ID tokens on FastAPI with automatic email matching and deep-link preservation.",
    category: "Authentication & Security",
    featured: false,
    role: "Backend & Full-Stack Developer (CureALife)",
    summary: "Built both frontend (@react-oauth/google) and backend endpoints verifying Google ID tokens, auto-linking accounts via encrypted email hashes, and enabling family profile selection (rel_id) while preserving appointment booking intent.",
    technologies: ["FastAPI", "Google Identity Services", "OAuth2", "JWT", "PostgreSQL", "React 18"],
    github: null
  },
  {
    id: "notification-scheduler-system",
    title: "Mission-Critical Medication & Vaccine Scheduler",
    subtitle: "Timezone-Aware Interval Engine & High-Priority Push",
    tagline: "Distributed background schedulers enforcing medication adherence and 7-day vaccination advance/overdue tracking.",
    category: "Distributed Schedulers & Alerting",
    featured: false,
    role: "Backend Developer (CureALife)",
    summary: "Engineered Asia/Kolkata timezone-normalized APScheduler jobs checking dosage logs against current time. Dispatches high-priority Android notifications via Expo with interactive lock-screen actions (Take/Snooze/Skip) and SendGrid emails.",
    technologies: ["Python", "APScheduler", "Expo Server Push API", "SendGrid", "PostgreSQL (PGCRYPTO)"],
    github: null
  }
];
