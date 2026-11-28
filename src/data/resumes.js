// Centralized Resume Data Model for 5 Target Specializations
// Perfectly aligns with Subham Kundu's real background and verified achievements

export const resumeHeader = {
  name: "SUBHAM KUNDU",
  phone: "+918116952030",
  email: "subhamkundu703@gmail.com",
  linkedin: "linkedin.com/in/subham-kundu",
  github: "github.com/Subham-Kundu-05",
  location: "Kolkata,WestBengal,India",
};

export const educationData = [
  {
    institution: "Techno India University, West Bengal",
    degree: "B.Tech | Computer Science Engineering | 2022 – 2026",
    score: "CGPA: 7.87",
  },
  {
    institution: "Dabcha Nabokola High School",
    degree: "WBCHSE Board | 2021",
    score: "Score 94.6 %",
  },
  {
    institution: "Chandrakona Road S.M High School",
    degree: "WBBSE Board | 2019",
    score: "Score 89.5 %",
  },
];

export const resumeRoles = {
  backend: {
    id: "backend",
    roleName: "Backend Developer",
    badge: "Backend & Systems",
    fileName: "Subham_Kundu_Backend_Developer_Resume.pdf",
    shortDescription: "Specialized in Python, FastAPI, PostgreSQL, asynchronous architectures, REST APIs, and background job scheduling.",
    summary:
      "Backend-focused software developer with 1+ year of professional experience engineering production web and mobile platforms. Hands-on expertise developing high-concurrency REST APIs using Python, FastAPI, and SQLAlchemy, and designing resilient relational schemas in PostgreSQL. Proficient in database encryption (PGCRYPTO), connection pooling (asyncpg), OAuth2/JWT security, and timezone-aware distributed job scheduling. Demonstrated track record building scalable services supporting React and React Native client applications.",
    skills: [
      { category: "Programming", items: "Python (3.11+), JavaScript, SQL, C, C++" },
      { category: "Backend Development", items: "FastAPI, Pydantic v2, SQLAlchemy 2.0, Uvicorn, RESTful API Design, Node.js" },
      { category: "Database & Persistence", items: "PostgreSQL, PGCRYPTO (AES Encryption), asyncpg (Connection Pooling), SQL, Firebase" },
      { category: "Background & Schedulers", items: "APScheduler (Cron & Interval Jobs), Expo Server Push API, pywebpush, SendGrid SMTP" },
      { category: "Security & Authentication", items: "Google Identity Services, OAuth2, JWT (python-jose, bcrypt), RBAC Authorization" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), DBMS, Data Structures & Algorithms, Clean Architecture" },
      { category: "Tools & Deployment", items: "Git, GitHub Actions, Docker, Linux, Nginx, Postman API Testing" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Architect and maintain high-performance asynchronous RESTful APIs using Python (3.11+), FastAPI, and Pydantic v2 for production healthcare web and mobile ecosystems.",
        "Design relational PostgreSQL schemas with SQLAlchemy 2.0 and PGCRYPTO envelope encryption at rest, securing sensitive patient health records (EHR/PHI).",
        "Implement async connection pooling via asyncpg to handle high-throughput concurrent conversational queries for the Mili AI triage service.",
        "Engineer timezone-aware (Asia/Kolkata) background scheduling engines using APScheduler, comparing dosage logs against current time to fire automated medication reminders.",
        "Build distributed notification dispatchers integrating Expo Server Push API (Android high-priority channels & screen-waking) and SendGrid transactional emails.",
        "Develop Google OAuth2 token validation and smart account linking workflows on FastAPI, enforcing strict Role-Based Access Control (RBAC).",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Architected backend microservices and relational database models using Python, FastAPI, SQLAlchemy ORM, and PostgreSQL.",
          "Designed RESTful APIs for customer ordering, restaurant vendor menus, delivery routing, and administrative moderation.",
          "Implemented JWT authentication, role-based access control (RBAC), request validation via Pydantic schemas, and secure CRUD operations.",
          "Built business logic for real-time order lifecycle tracking, address management, and automated notification dispatchers.",
          "Enforced API error handling, database connection pooling, and continuous integration via Git version control.",
        ],
      },
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Developed backend signal processing and ML model serving pipeline using Python, NumPy, and FastAPI.",
          "Extracted spectral frequency bandpower features (Alpha, Beta, Theta, Gamma) from multi-channel EEG datasets.",
          "Implemented Random Forest, SVM, and CNN classification models exposing real-time prediction endpoints.",
          "Optimized inference response times and structured analytical data payloads for diagnostic visualization dashboards.",
        ],
      },
    ],
  },

  fullstack: {
    id: "fullstack",
    roleName: "Full Stack Developer",
    badge: "Full-Stack Web & Mobile",
    fileName: "Subham_Kundu_Full_Stack_Developer_Resume.pdf",
    shortDescription: "End-to-end engineering across FastAPI microservices, React 18 / Material UI frontends, and PostgreSQL.",
    summary:
      "Full-stack software developer with 1+ year of professional experience building and scaling production web and mobile platforms. Experienced in engineering high-throughput REST APIs using Python & FastAPI and building responsive, modular frontends using React 18, Vite monorepos, and Material UI. Proficient in PostgreSQL schema modeling, JWT/OAuth2 authentication, asynchronous background workers, and seamless API integration across web and mobile clients.",
    skills: [
      { category: "Programming", items: "Python (3.11+), JavaScript (ES6+), JSX, SQL, C, C++" },
      { category: "Frontend Engineering", items: "React 18, Material UI (MUI v5), Vite Monorepo Workspaces, React Native (Expo), HTML5, CSS3" },
      { category: "Backend Frameworks", items: "FastAPI, Pydantic v2, SQLAlchemy 2.0, REST APIs, Node.js, Uvicorn" },
      { category: "Database & Security", items: "PostgreSQL (PGCRYPTO), asyncpg, SQL, OAuth2, JWT, Role-Based Access Control (RBAC)" },
      { category: "System Architecture", items: "Asynchronous Scheduling (APScheduler), Push Notifications, WebSockets, State Machines" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS, Clean Architecture" },
      { category: "DevOps & Tools", items: "Git, GitHub Actions, Docker, Linux, Cloudflare Pages, Postman" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Lead end-to-end full-stack feature engineering connecting multi-portal Vite monorepos (user-web, doctor-web, admin-web) to scalable FastAPI microservices.",
        "Develop reusable, theme-aware frontend interfaces in React 18 & Material UI (MUI v5) integrated with backend REST APIs via custom Axios interceptors.",
        "Build Google OAuth2 Single Sign-On with encrypted email account linking and intelligent family profile routing (`rel_id`) while preserving navigation intent.",
        "Implement 20+ standardized clinical calculators and vital trackers (PHQ-9, GAD-7, ECOG, ASCVD) embedded into doctor consultation flows.",
        "Architect asynchronous background workers (APScheduler) dispatching high-priority Expo push notifications and SendGrid email alerts for medication adherence.",
        "Coordinate monorepo workspace configurations, manage Dockerized services, and support React Native / Expo mobile application deployments.",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Engineered full-stack architecture with FastAPI backend services and modular React.js client interfaces.",
          "Designed relational PostgreSQL schemas with SQLAlchemy ORM and Pydantic validation for high-integrity orders.",
          "Implemented comprehensive JWT authentication and role-based access control (Customer, Vendor, Admin, Rider).",
          "Built real-time order lifecycle management, address lookup services, and transactional notification alerts.",
          "Managed end-to-end testing, responsive cross-device layout design, Git version control, and production deployment.",
        ],
      },
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Developed end-to-end diagnostic application with Python signal processing backend and responsive UI visualizations.",
          "Extracted Alpha, Beta, Theta, and Gamma wave features from multi-channel EEG datasets for mental state assessment.",
          "Integrated trained Random Forest, SVM, and CNN model inference endpoints with real-time diagnostic reporting.",
          "Constructed responsive data dashboard visualizing power spectral density (PSD) distributions across emotional states.",
        ],
      },
    ],
  },

  frontend: {
    id: "frontend",
    roleName: "Frontend Developer",
    badge: "Frontend UI/UX & Web",
    fileName: "Subham_Kundu_Frontend_Developer_Resume.pdf",
    shortDescription: "Specialized in React 18, JavaScript (ES6+), Material UI, responsive layouts, client state, and API integration.",
    summary:
      "Frontend-focused software developer with hands-on experience building modern, responsive, and performance-driven web and mobile applications using React 18, JavaScript (ES6+), and Material UI. Experienced in translating complex product requirements into intuitive user interfaces, implementing client-side state management, and seamlessly consuming RESTful APIs. Passionate about component reusability, accessibility, mobile-first design, and interactive data visualization.",
    skills: [
      { category: "Frontend Frameworks", items: "React 18, React Native (Expo), Vite Monorepo Workspaces" },
      { category: "Web Core & Styling", items: "JavaScript (ES6+), JSX, HTML5, CSS3, Material UI (MUI v5), Emotion, Responsive CSS, Framer Motion" },
      { category: "Architecture & Routing", items: "Component Design, React Router DOM v6, Custom Hooks, Form Validation, Context API" },
      { category: "State & API Integration", items: "Axios Interceptors, REST API Consumption, Automated Token Refreshing, Error Boundaries" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), Data Structures & Algorithms, UI Optimization, Performance" },
      { category: "Backend Collaboration", items: "Python, FastAPI, PostgreSQL Schema Understanding, JSON Contracts, Postman" },
      { category: "Tools & Build Systems", items: "Git, GitHub, Webpack 5, Babel, npm Workspaces, Cloudflare Pages" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Engineer multi-portal enterprise web applications (user-web, doctor-web, admin-web) using React 18, Material UI (MUI v5), and Vite monorepo workspaces.",
        "Build the Mili Chatbot conversational widget (`DynamicChat.jsx`) featuring multi-bubble delayed delivery (delimiters), typing indicators, and sessionStorage persistence.",
        "Develop 20+ interactive clinical screening scorecards and medical calculators (PHQ-9, GAD-7, ECOG, ASCVD) with real-time score computation and risk alerts.",
        "Architect resilient client-side API consumption layers using Axios interceptors for automated JWT token refreshing and unified error boundary handling.",
        "Implement Google Identity Services (@react-oauth/google) with seamless profile selection and dynamic redirection preserving appointment booking intent.",
        "Ensure rigorous mobile-first responsive design, fluid viewport constraints, and accessible 44px+ touch targets across mobile, tablet, and desktop screens.",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Developed rich, multi-role web interfaces for customers, vendor restaurant managers, and administrative control panels in React.js.",
          "Implemented reactive shopping cart state, dynamic menu filters, live address pickers, and multi-step checkout workflows.",
          "Connected frontend client interfaces with FastAPI REST endpoints with real-time form validation and toast feedback notifications.",
          "Created modular, reusable UI component library following clean Material Design guidelines and dark/light theming.",
          "Optimized bundle performance, asset loading, and client-side routing using modern JavaScript and React Router.",
        ],
      },
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Built interactive analytical dashboard visualizing EEG band power distributions across cognitive and mental states.",
          "Created intuitive charts, diagnostic metrics summary cards, and prediction confidence gauges for clinical researchers.",
          "Designed client-side signal upload interface with progress feedback, validation checks, and responsive layouts.",
          "Engineered responsive UI data tables and visual diagnostic report generation workflows using modern React components.",
        ],
      },
    ],
  },

  aiml: {
    id: "aiml",
    roleName: "AI / ML Engineer",
    badge: "AI & Signal Processing",
    fileName: "Subham_Kundu_AIML_Engineer_Resume.pdf",
    shortDescription: "Specialized in EEG signal processing, neural network classification (CNN/SVM/RF), and conversational FSM triage engines.",
    summary:
      "AI & Machine Learning-oriented software engineer with practical experience developing computational diagnostic pipelines, signal processing algorithms, and conversational AI state engines. Hands-on expertise preprocessing multi-channel biosignals, extracting spectral frequency bands, and training classification models (CNN, SVM, Random Forest). Proven track record integrating AI/ML services with FastAPI microservices and building clinically safe FSM triage systems.",
    skills: [
      { category: "AI & Machine Learning", items: "Signal Processing, CNN, Random Forest, Support Vector Machines (SVM), Classification, Predictive Modeling" },
      { category: "Data Science Libraries", items: "Python (3.11+), NumPy, SciPy, MNE-Python, Scikit-learn, Matplotlib, Pandas" },
      { category: "Conversational AI & FSM", items: "Graph-based Finite State Machines (FSM), Session State Persistence, Dynamic Triage Routing, RAG Architectures" },
      { category: "Backend & Model Serving", items: "FastAPI, Uvicorn, REST API Endpoints, Pydantic v2 Schemas, Asynchronous Pipelines" },
      { category: "Database & Storage", items: "PostgreSQL, asyncpg (Async Connection Pooling), SQL, PGCRYPTO (Encrypted Clinical Health Records)" },
      { category: "Computer Science Fundamentals", items: "Data Structures & Algorithms, OOP, Linear Algebra, Statistical Feature Extraction" },
      { category: "Tools & Environments", items: "Git, GitHub, Docker, Linux, Jupyter Notebook, Postman" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Architect and deploy the Mili AI Conversational Triage Engine using a deterministic Graph-based Finite State Machine (FSM) in FastAPI and PostgreSQL.",
        "Design role-based state transition graphs (Guest, Patient, Clinician) evaluating reported patient complaints and symptom severity prior to doctor booking.",
        "Implement high-throughput session state persistence (`chatbot_flows`, `chatbot_state`) using asyncpg connection pooling for sub-millisecond graph evaluations.",
        "Engineer intelligent automated escalation pipelines capturing free-text inputs and creating structured triage support tickets when safety thresholds trigger.",
        "Integrate standardized clinical assessment instruments (PHQ-9, GAD-7, ECOG) providing algorithmic score computation and diagnostic risk categorization.",
        "Contribute to the AIMD (AI in Medical Diagnostics) roadmap exploring LLM augmentation (RAG over clinical protocols) and automated SOAP note transcription.",
      ],
    },
    projects: [
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Developed end-to-end signal processing and classification pipeline for EEG-based mental state detection in Python.",
          "Extracted Alpha, Beta, Theta, and Gamma spectral bandpowers using Common Spatial Patterns (CSP) and FFT transforms.",
          "Trained, benchmarked, and tuned Random Forest, SVM, and CNN classification models on multi-channel BCI benchmark data.",
          "Built analytical visualizers plotting power spectral density (PSD) and band power distributions across emotional states.",
          "Exposed model inference endpoints via FastAPI for real-time mental health triage and assessment reporting.",
        ],
      },
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Implemented backend services and algorithmic business logic for automated order assignment and restaurant dispatch.",
          "Designed normalized relational PostgreSQL schemas handling concurrent transactional data with SQLAlchemy and asyncpg.",
          "Built automated notification scheduling and alert dispatch services with role-based access validation.",
          "Engineered request validation pipelines using Pydantic schemas and integrated modular payment workflows.",
        ],
      },
    ],
  },

  sde: {
    id: "sde",
    roleName: "Software Development Engineer (SDE)",
    badge: "Core Software Engineering",
    fileName: "Subham_Kundu_Software_Engineer_Resume.pdf",
    shortDescription: "Specialized in core CS fundamentals, OOP, Data Structures & Algorithms, robust backend systems, and clean architecture.",
    summary:
      "Software Development Engineer with a solid foundation in Computer Science fundamentals, Object-Oriented Programming (OOP), Data Structures & Algorithms, and relational database design. Experience developing production-grade REST APIs, asynchronous background schedulers, and integrated web applications. Adept at writing clean, maintainable code, optimizing algorithmic performance, conducting thorough debugging, and collaborating in Git-based agile environments.",
    skills: [
      { category: "Languages", items: "Python, JavaScript, C, C++, SQL" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS, Operating Systems" },
      { category: "Software Engineering", items: "REST API Architecture, MVC Design, CRUD Operations, Error Handling, Clean Architecture" },
      { category: "Backend & Frameworks", items: "FastAPI, Node.js, SQLAlchemy 2.0, Pydantic v2, APScheduler, Uvicorn" },
      { category: "Database Systems", items: "PostgreSQL, SQL Query Optimization, Indexing, Relational Data Modeling, PGCRYPTO" },
      { category: "Quality & Testing", items: "API Testing (Postman), Production Debugging, Exception Handling, Code Reviews" },
      { category: "DevOps & Version Control", items: "Git, GitHub, Docker, Linux, CI/CD Workflows, Cloudflare Pages" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Architect and maintain production-grade REST APIs and backend microservices adhering to clean architecture, SOLID principles, and OOP design patterns.",
        "Design normalized PostgreSQL schemas with foreign key integrity, query indexing, and PGCRYPTO AES encryption for sensitive healthcare data.",
        "Resolve distributed scheduling challenges: engineered Asia/Kolkata timezone-synchronized APScheduler jobs with idempotent dosage check execution.",
        "Build comprehensive authentication and authorization infrastructure utilizing Google OAuth2, JWT with bcrypt hashing, and strict RBAC enforcement.",
        "Establish automated notification dispatch pipelines with Expo Push Notification API and SendGrid SMTP integration for transactional alerts.",
        "Drive code quality through peer reviews, structured documentation, unit testing, Postman API validation, and Git-based collaborative workflows.",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Architected backend microservices using Python, FastAPI, SQLAlchemy ORM, and PostgreSQL.",
          "Designed normalized relational database schemas with foreign key integrity and indexes for sub-10ms queries.",
          "Implemented robust authentication, role-based access control (RBAC), and transactional CRUD workflows.",
          "Engineered business logic for order processing, vendor catalog management, and notification dispatchers.",
          "Enforced strict request validation with Pydantic schemas, comprehensive error handling, and Git version control.",
        ],
      },
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Developed modular EEG signal analysis application adhering to clean object-oriented architecture in Python.",
          "Engineered algorithmic feature extraction pipeline computing Alpha, Beta, Theta, and Gamma frequency bandpowers.",
          "Implemented and benchmarked Random Forest, SVM, and CNN classification models with structured visualization outputs.",
          "Integrated RESTful endpoints for model predictions with data validation and performance profiling.",
        ],
      },
    ],
  },
};
