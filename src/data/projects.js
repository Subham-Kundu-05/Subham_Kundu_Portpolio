export const projectsData = [
  {
    id: "carebridge",
    title: "CareBridge",
    subtitle: "Medical Tourism Application & Healthcare Coordination Platform",
    tagline: "End-to-end healthcare platform connecting international patients with hospital networks, clinicians, and medical package coordinators.",
    category: "Full-Stack & Healthcare Tech",
    featured: true,
    role: "Full-Stack Developer / Team Lead",
    organization: "CureALife Healthtech Private Limited",
    status: "Implemented & Active",
    summary: "A comprehensive medical tourism platform engineered to digitize healthcare workflows, streamline cross-border treatment inquiries, and coordinate multi-stakeholder interactions between patients, medical facilitators, and hospital clinicians.",
    problemStatement: "Navigating international medical care is often fragmented and opaque. Patients struggle to obtain transparent package pricing, submit diagnostic records securely, and coordinate with specialized doctors across timezones. Coordinators lack unified dashboards to manage quotes, hospital bookings, and clinician assignments.",
    proposedSolution: "CareBridge was developed as a unified portal offering role-based experiences for Patients, Hospital Coordinators, and Clinicians. The application provides end-to-end inquiry workflows, custom medical package generation, secure document uploads, and automated notification loops.",
    myRoleAndContributions: [
      "Led the end-to-end technical design and implementation across the React frontend and Python/FastAPI backend.",
      "Designed the relational PostgreSQL schema covering users, medical inquiries, hospital departments, treatment packages, and audit trails.",
      "Implemented strict Role-Based Access Control (RBAC) ensuring patients only access their records while hospital staff manage assigned cases.",
      "Integrated secure notification and messaging systems for quotation milestones and booking confirmations.",
      "Created an intuitive clinical dashboard enabling doctors to review patient history and recommend customized treatment paths.",
      "Integrated conversational AI intake flows to assist users in categorizing their medical specialty needs."
    ],
    technologies: ["React.js", "Python", "FastAPI", "PostgreSQL", "Material UI", "REST APIs", "JWT", "Emotion"],
    features: [
      {
        title: "Role-Based Workflows",
        description: "Distinct, secured dashboards tailored for Patients, Care Coordinators, and Medical Clinicians."
      },
      {
        title: "Medical Package Engine",
        description: "Configurable package builder allowing hospital coordinators to assemble itemized quotes including surgery, stay, and post-op care."
      },
      {
        title: "Clinician Portal",
        description: "Enables consulting physicians to review diagnostic records, recommend care pathways, and sign off on travel feasibility."
      },
      {
        title: "Inquiry & Quotation Lifecycle",
        description: "Transparent status tracking from initial inquiry to cost estimation, visa assistance, and appointment confirmation."
      },
      {
        title: "Automated Notifications",
        description: "Timely alerts for quotation approvals, message updates, and schedule changes."
      },
      {
        title: "Security & Privacy",
        description: "Sanitized data handling, encrypted token exchange, and protected patient record storage."
      }
    ],
    architecture: {
      client: "Single Page Application built with React.js, React Router, and Material UI with responsive layout abstractions.",
      server: "Asynchronous Python backend powered by FastAPI, leveraging dependency injection for auth validation and business services.",
      database: "PostgreSQL relational database with normalized schema, foreign key constraints, and transactional consistency.",
      security: "JWT-based stateless authentication with role claims, CORS protection, and input validation via Pydantic."
    },
    architectureFlow: [
      "User / Patient interacts via React UI (CareBridge Web Client)",
      "Requests routed to FastAPI REST Gateway with JWT Bearer Token validation",
      "RBAC middleware checks permission against role (Patient / Coordinator / Clinician)",
      "Service layer executes business rules (Quotes, Packages, Inquiries)",
      "PostgreSQL persists encrypted records and transactional updates",
      "Notification dispatcher pushes status updates to stakeholders"
    ],
    challenges: [
      {
        challenge: "Handling complex, multi-stage healthcare quotation lifecycles with differing stakeholder permissions.",
        solution: "Modeled a state-machine workflow in FastAPI and PostgreSQL, ensuring state transitions only execute when authorized by appropriate role gates."
      },
      {
        challenge: "Maintaining high responsiveness when loading detailed clinical package lists and doctor profiles.",
        solution: "Optimized database joins, implemented indexed foreign keys, and structured lightweight response payloads on the frontend."
      }
    ],
    learnings: [
      "Gained deep expertise in designing domain-driven architectures for sensitive healthcare workflows.",
      "Mastered multi-tenant and role-based data isolation practices in relational databases.",
      "Strengthened leadership skills by guiding team technical decisions and setting API contract standards."
    ],
    github: null, // Private company repository
    liveDemo: null, // Internal enterprise healthcare application
    screenshots: [
      {
        title: "CareBridge Dashboard Overview",
        caption: "Role-tailored coordinator dashboard displaying active medical inquiries and package workflows.",
        placeholderText: "CareBridge Portal Interface"
      },
      {
        title: "Medical Package Quotation Builder",
        caption: "Interactive quotation module for customizing treatment options, estimates, and hospital stays.",
        placeholderText: "Package Quotation System"
      },
      {
        title: "Clinician Review & Records",
        caption: "Secure clinical records review view for consulting physicians.",
        placeholderText: "Clinician Case Management"
      }
    ]
  },
  {
    id: "mealno",
    title: "Mealno",
    subtitle: "Independent Food Delivery & Restaurant Platform",
    tagline: "A scalable, independently developed platform supporting restaurant onboarding, menu logistics, customer ordering, and status notifications.",
    category: "Full-Stack & E-Commerce",
    featured: true,
    role: "Founder / Lead Developer",
    organization: "Independent Product",
    status: "Implemented & Active Development",
    summary: "Mealno is a food delivery platform built from the ground up to solve logistical friction between local eateries and customers. Built with a high-performance Python backend and PostgreSQL, it provides streamlined ordering, inventory-aware menus, and operational dashboards.",
    problemStatement: "Small and medium food businesses often face steep commissions and cumbersome interfaces on traditional aggregator apps. Mealno was conceived to provide a clean, streamlined ordering architecture with real-time operational transparency.",
    proposedSolution: "Architected a dual-sided marketplace with an intuitive customer ordering UI and a resilient backend handling transactional order placement, cart calculations, address management, and order lifecycle statuses.",
    myRoleAndContributions: [
      "Designed and implemented the core backend services using Python and RESTful API standards.",
      "Engineered the PostgreSQL database schema encompassing restaurants, menus, modifiers, carts, orders, and delivery tracking.",
      "Implemented secure user registration, token-based authentication, and profile management.",
      "Built restaurant-side management endpoints for real-time item availability toggles and price updates.",
      "Designed structured notification endpoints for order status transitions (Placed, Confirmed, Preparing, Out for Delivery, Delivered)."
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "React.js", "JWT", "CSS3"],
    features: [
      {
        title: "Customer Ordering Workflow",
        description: "Seamless browse-to-checkout flow with menu categorization, item customization, and cart validation."
      },
      {
        title: "Restaurant Menu Management",
        description: "Dynamic menu hierarchy supporting categories, item variants, pricing, and instantaneous availability toggles."
      },
      {
        title: "Order Lifecycle Engine",
        description: "State-driven order tracking with structured status notifications and order history."
      },
      {
        title: "Data Integrity & Transactions",
        description: "Transactional order placement preventing race conditions in item inventory or pricing discrepancies."
      }
    ],
    architecture: {
      client: "Responsive client application presenting quick menu access, search filtering, and checkout steps.",
      server: "Modular Python REST API with separation of routes, business controllers, and data access layers.",
      database: "PostgreSQL database with indexed lookups on restaurant IDs and active customer sessions.",
      security: "Encrypted password hashing (bcrypt), bearer tokens, and sanitized SQL parameters."
    },
    architectureFlow: [
      "Customer selects menu items and triggers checkout",
      "Backend validates cart items, live prices, and restaurant open status",
      "Atomic database transaction commits order and clears active cart",
      "Order status pipeline publishes updates to restaurant and customer views",
      "Delivery and completion lifecycle recorded in audit history"
    ],
    challenges: [
      {
        challenge: "Handling concurrent orders without race conditions in pricing or item availability.",
        solution: "Implemented database-level transactional locks during checkout commit to ensure price consistency."
      },
      {
        challenge: "Designing an extensible menu schema capable of supporting complex item customizations (sizes, add-ons).",
        solution: "Created normalized modifier and option relation tables linked to base menu items."
      }
    ],
    learnings: [
      "Deepened practical understanding of transactional database isolation levels and order processing pipelines.",
      "Engineered end-to-end product architecture without third-party template dependencies.",
      "Gained valuable perspective on business workflow modeling for on-demand logistics."
    ],
    github: "https://github.com/Subham-Kundu/mealno-platform", // Configurable link
    liveDemo: null,
    screenshots: [
      {
        title: "Mealno Ordering Experience",
        caption: "Responsive ordering interface showcasing restaurant menus, category filters, and active carts.",
        placeholderText: "Mealno Customer UI"
      },
      {
        title: "Restaurant Menu & Item Management",
        caption: "Partner management dashboard for editing prices, item availability, and operating hours.",
        placeholderText: "Restaurant Admin Console"
      }
    ]
  },
  {
    id: "eeg-research",
    title: "EEG Signal Classification & BCI Research",
    subtitle: "Machine Learning & Deep Learning for Brain-Computer Interfaces",
    tagline: "Signal processing, feature extraction, and neural network classification for EEG motor imagery on BCI Competition benchmark datasets.",
    category: "AI & Machine Learning Research",
    featured: true,
    role: "Researcher & Algorithm Engineer",
    organization: "Academic Research",
    status: "Completed Experimental Phase",
    summary: "An in-depth scientific study exploring Machine Learning and Deep Learning architectures for electroencephalography (EEG) motor imagery classification. Investigates spatial filtering (CSP), meta-heuristic optimization (Grey Wolf Optimizer), and lightweight convolutional architectures (EEGNet) on BCI Competition IV datasets.",
    problemStatement: "EEG signals possess low signal-to-noise ratios, non-stationarity, and high intra-subject variability, making accurate motor imagery intention detection extremely challenging for assistive brain-computer interfaces.",
    proposedSolution: "Applied advanced signal preprocessing, bandpass filtering, Common Spatial Patterns (CSP) for spatial covariance optimization, combined with Grey Wolf Optimizer (GWO) for hyperparameter tuning of Support Vector Machines (SVM). Evaluated performance in comparison with compact convolutional models (EEGNet).",
    myRoleAndContributions: [
      "Processed raw EEG signal time-series from standard BCI Competition IV 2a/2b datasets.",
      "Implemented frequency band filtering (Mu and Beta rhythms: 8–30 Hz) and artifact reduction.",
      "Formulated Common Spatial Pattern (CSP) spatial filters to maximize variance between motor imagery classes.",
      "Developed a meta-heuristic optimization pipeline using Grey Wolf Optimizer (GWO) to tune SVM classification kernels.",
      "Implemented and evaluated EEGNet architecture for end-to-end temporal-spatial feature extraction.",
      "Conducted rigorous cross-validation and comparative analysis across subject-specific sessions."
    ],
    technologies: ["Python", "Machine Learning", "EEG Signal Processing", "CSP", "SVM", "GWO", "EEGNet", "NumPy", "SciPy"],
    features: [
      {
        title: "Signal Preprocessing Pipeline",
        description: "Butterworth bandpass filtering, epoch segmentation, and spatial baseline correction."
      },
      {
        title: "Common Spatial Patterns (CSP)",
        description: "Calculates spatial projections that maximize the variance of one class while minimizing that of the other."
      },
      {
        title: "GWO-Tuned Support Vector Machine",
        description: "Uses Grey Wolf Optimizer to explore optimal penalty parameter C and RBF kernel parameter gamma."
      },
      {
        title: "Deep Learning with EEGNet",
        description: "Compact convolutional neural network featuring 2D temporal convolution followed by depthwise and separable convolutions."
      }
    ],
    architecture: {
      client: "Analytical data visualization notebooks and performance evaluation charts.",
      server: "Python signal processing pipelines leveraging NumPy, SciPy, and ML frameworks.",
      database: "Standardized BCI Competition IV dataset archives (GDF/MAT format).",
      security: "Anonymized, publicly benchmarked scientific datasets."
    },
    architectureFlow: [
      "Raw Multi-channel EEG Data (BCI Competition IV 2a/2b)",
      "Bandpass Filtering (8-30 Hz Mu/Beta rhythm extraction)",
      "Trial Segmentation & Baseline Normalization",
      "Spatial Covariance Filtering via Common Spatial Patterns (CSP)",
      "Feature Vector Formulation & GWO Hyperparameter Optimization",
      "Classification using Optimized SVM vs. End-to-end EEGNet",
      "Subject-wise Accuracy & Kappa Metric Evaluation"
    ],
    challenges: [
      {
        challenge: "High inter-subject variability across different EEG acquisition sessions.",
        solution: "Employed subject-specific calibration models and spatial filtering to isolate distinctive individual motor rhythms."
      },
      {
        challenge: "Risk of overfitting due to high-dimensional channel features and limited trial counts.",
        solution: "Utilized regularized CSP filtering and strict k-fold cross-validation routines to prevent data leakage."
      }
    ],
    learnings: [
      "Deepened algorithmic knowledge of neurotechnological signal processing and mathematical spatial filtering.",
      "Acquired hands-on experience in meta-heuristic optimization techniques applied to machine learning.",
      "Strengthened scientific rigor in evaluating machine learning models against benchmark literature."
    ],
    github: "https://github.com/Subham-Kundu-05/eeg-mental-health-detection",
    liveDemo: null,
    screenshots: [
      {
        title: "EEG Signal Processing & CSP Flow",
        caption: "Spatial pattern projections distinguishing left-hand vs. right-hand motor imagery trials.",
        placeholderText: "EEG Spatial Filtering & Feature Space"
      },
      {
        title: "Model Accuracy & Evaluation Comparison",
        caption: "Comparative metric evaluation across CSP-SVM, GWO-SVM, and EEGNet.",
        placeholderText: "Algorithmic Performance Analysis"
      }
    ]
  },
  {
    id: "ai-chatbot",
    title: "AI Conversational Chatbot",
    subtitle: "Contextual Query Resolution & NLP Integration",
    tagline: "Intelligent chatbot service for user inquiry triage and contextual assistance.",
    category: "AI & Integrations",
    featured: false,
    role: "Full-Stack Developer",
    summary: "Designed and integrated a conversational chatbot module to handle customer FAQs, triage medical inquiries, and deliver guided navigation for web applications.",
    technologies: ["Python", "FastAPI", "NLP", "React.js", "REST APIs"],
    github: null
  },
  {
    id: "google-auth-service",
    title: "OAuth2 & Google Authentication Service",
    subtitle: "Secure Single Sign-On Architecture",
    tagline: "Standardized authentication micro-module supporting OAuth2 verification and JWT token lifecycle.",
    category: "Security & Auth",
    featured: false,
    role: "Backend Developer",
    summary: "Built a reusable OAuth2 authentication module enabling Google Single Sign-On, token refresh mechanisms, and secure user claim mapping across distributed services.",
    technologies: ["Python", "OAuth2", "Google APIs", "JWT", "PostgreSQL"],
    github: null
  },
  {
    id: "notification-system",
    title: "Multi-Channel Notification Engine",
    subtitle: "Asynchronous Alerting & Email Dispatch",
    tagline: "Event-driven notification system for transaction milestones, appointment reminders, and user alerts.",
    category: "Backend & Messaging",
    featured: false,
    role: "Backend Developer",
    summary: "Engineered an asynchronous notification dispatcher that formats and sends transactional email notifications, in-app badges, and administrative alerts.",
    technologies: ["Python", "REST APIs", "PostgreSQL", "SMTP", "Asynchronous Workers"],
    github: null
  },
  {
    id: "edupre",
    title: "Edupre Learning Platform",
    subtitle: "Educational Resources & Quiz Engine",
    tagline: "Interactive learning platform with curated study guides, self-assessment quizzes, and student analytics.",
    category: "Web Applications",
    featured: false,
    role: "Frontend & Backend Developer",
    summary: "Developed a responsive web platform facilitating course notes distribution, mock tests, and performance tracking for engineering and competitive students.",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    github: "https://github.com/Subham-Kundu-05/edupre1"
  },
  {
    id: "weather-application",
    title: "Atmosphere Real-time Weather",
    subtitle: "Global Weather Tracking & Dynamic Forecasts",
    tagline: "Live meteorological application providing multi-city weather insights, atmospheric metrics, and dynamic conditions.",
    category: "Web Applications",
    featured: false,
    role: "Frontend Developer",
    summary: "Built a weather dashboard fetching real-time telemetry from public weather APIs, presenting animated weather states, UV index, humidity, and hourly trends.",
    technologies: ["React.js", "REST APIs", "CSS Modules", "JavaScript"],
    github: "https://github.com/Subham-Kundu-05/weather-web"
  },
  {
    id: "recipe-book",
    title: "Culinary Recipe Book",
    subtitle: "Interactive Cooking Companion & Recipe Catalog",
    tagline: "Recipe organization portal featuring nutritional filters, ingredient checklists, and step-by-step guides.",
    category: "Web Applications",
    featured: false,
    role: "Frontend Developer",
    summary: "Created a modern culinary application allowing users to search, filter by dietary preferences, bookmark favorite recipes, and scale ingredient quantities dynamically.",
    technologies: ["React.js", "JavaScript", "Material UI", "Local Storage"],
    github: null
  }
];
