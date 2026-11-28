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
      "Backend-focused software developer with 1+ year of professional experience contributing to production web and mobile applications. Hands-on experience developing REST APIs and backend services using Python, FastAPI and PostgreSQL, integrating authentication, notifications and application workflows. Familiar with SQL, database design, API integration, debugging, Git-based collaboration and deployment workflows. Also experienced in supporting React and React Native applications through reliable backend integrations.",
    skills: [
      { category: "Programming", items: "Python, JavaScript, C, C++" },
      { category: "Backend Development", items: "FastAPI, Node.js, REST API Development" },
      { category: "Backend Concepts", items: "API Integration, Authentication, Database Design, CRUD Operations" },
      { category: "Database", items: "PostgreSQL, SQL, Firebase" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), DBMS, Data Structures & Algorithms" },
      { category: "Frontend Collaboration", items: "React.js, React Native, HTML, CSS" },
      { category: "Tools & Deployment", items: "Git, GitHub, Docker, GitHub Actions" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Develop and maintain backend services and REST APIs using Python and FastAPI for production web and mobile applications.",
        "Build API integrations supporting authentication, healthcare workflows, notifications and application data exchange.",
        "Work with PostgreSQL data models and SQL queries to support application features and data management.",
        "Integrate backend APIs with React.js and React Native applications and troubleshoot API, database and integration issues.",
        "Contribute to deployment, production debugging and ongoing application maintenance.",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Architect and develop backend services using Python, FastAPI, SQLAlchemy and PostgreSQL.",
          "Design RESTful APIs and relational database schemas for customer, vendor, admin and delivery operations.",
          "Implement authentication, role-based access control, CRUD operations and secure API workflows.",
          "Develop business logic for order management, vendor operations, address management and notification services.",
          "Integrate APIs with frontend applications, implement Pydantic validation, and manage debugging, version control and deployment.",
        ],
      },
      {
        name: "Mental Health Detection — AI/ML-Based EEG System",
        bullets: [
          "Developed an AI/ML-based EEG analysis application using Python and FastAPI.",
          "Processed EEG signals and extracted Alpha, Beta, Theta and Gamma frequency-band features.",
          "Implemented Random Forest, SVM and CNN classification models and built analytical visualizations.",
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
      { category: "Programming", items: "Python, JavaScript (ES6+), JSX, SQL, C, C++" },
      { category: "Frontend Engineering", items: "React 18, Material UI (MUI v5), Vite Monorepo, React Native (Expo), HTML5, CSS3" },
      { category: "Backend Frameworks", items: "FastAPI, Pydantic v2, SQLAlchemy 2.0, REST APIs, Node.js" },
      { category: "Database & Security", items: "PostgreSQL (PGCRYPTO), asyncpg, SQL, OAuth2, JWT, Role-Based Access Control" },
      { category: "System Architecture", items: "Asynchronous Scheduling (APScheduler), Push Notifications, WebSockets, CRUD Workflows" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS" },
      { category: "DevOps & Tools", items: "Git, GitHub Actions, Docker, Linux, Cloudflare Pages, Postman" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Architect and maintain end-to-end full-stack features connecting React 18 web portals with FastAPI microservices.",
        "Implement secure single sign-on (Google OAuth2 & JWT) with automated email verification and profile synchronization.",
        "Build dynamic clinical scorecards, diagnostic trackers (PHQ-9, GAD-7), and interactive consultation dashboards in Material UI.",
        "Engineer time-sensitive background schedulers (APScheduler) dispatching high-priority push notifications and transactional emails.",
        "Collaborate in a multi-portal Vite monorepo and React Native mobile app, ensuring seamless API contracts and code reusability.",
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
      { category: "Web Core & Styling", items: "JavaScript (ES6+), JSX, HTML5, CSS3, Material UI (MUI v5), Emotion, Responsive CSS" },
      { category: "Architecture & Routing", items: "Component Design, React Router DOM v6, Custom Hooks, Form Validation" },
      { category: "State & API Integration", items: "Axios Interceptors, REST API Consumption, Token Refreshing, Error Boundaries" },
      { category: "Computer Science Fundamentals", items: "Object-Oriented Programming (OOP), Data Structures & Algorithms, UI Optimization" },
      { category: "Backend Collaboration", items: "Python, FastAPI, PostgreSQL Schema Understanding, JSON Contracts, Postman" },
      { category: "Tools & Build Systems", items: "Git, GitHub, Webpack 5, Babel, npm Workspaces, Cloudflare Pages" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Developed responsive web portals (user-web, doctor-web, admin-web) in a Vite monorepo using React 18 and Material UI.",
        "Built Mili AI interactive chat interface featuring delayed multi-bubble delivery, typing indicators, and session persistence.",
        "Implemented 20+ clinical screening scorecards and diagnostic calculators (PHQ-9, GAD-7, ECOG) with real-time score computation.",
        "Integrated robust Axios interceptor architecture handling automated JWT authentication token refresh and global error toasts.",
        "Ensured rigorous cross-browser and mobile-first responsive fidelity across smartphones, tablets, and wide-screen monitors.",
      ],
    },
    projects: [
      {
        name: "Mealno — Food Delivery Platform",
        bullets: [
          "Developed rich, multi-role web interfaces for customers, vendor restaurant managers, and administrative control panels.",
          "Implemented reactive shopping cart state, dynamic menu filters, live address pickers, and checkout workflows.",
          "Connected frontend client interfaces with FastAPI REST endpoints with form validation and feedback notifications.",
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
      { category: "AI & Machine Learning", items: "Signal Processing, CNN, Random Forest, Support Vector Machines (SVM), Classification" },
      { category: "Data Science Libraries", items: "Python (3.11+), NumPy, SciPy, MNE-Python, Scikit-learn, Matplotlib, Pandas" },
      { category: "Conversational AI & FSM", items: "Graph-based Finite State Machines, Session State Persistence, Dynamic Triage Routing" },
      { category: "Backend & Model Serving", items: "FastAPI, Uvicorn, REST API Endpoints, Pydantic v2 Schemas, Asynchronous Pipelines" },
      { category: "Database & Storage", items: "PostgreSQL, asyncpg, SQL, PGCRYPTO (Encrypted Clinical Health Records)" },
      { category: "Computer Science Fundamentals", items: "Data Structures & Algorithms, OOP, Linear Algebra, Statistical Feature Extraction" },
      { category: "Tools & Environments", items: "Git, GitHub, Docker, Linux, Jupyter Notebook, Postman" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Architected and deployed the Mili AI conversational triage engine using a deterministic Graph-based Finite State Machine.",
        "Programmed dynamic state transitions and session context persistence in PostgreSQL for role-based patient routing.",
        "Built automated clinical escalation workflows capturing patient symptoms and generating structured support tickets.",
        "Integrated AI/ML backend services with FastAPI and asyncpg connection pooling for sub-millisecond session state updates.",
        "Contributed to the AIMD (AI in Medical Diagnostics) roadmap exploring LLM augmentation and automated SOAP documentation.",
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
      { category: "Software Engineering", items: "REST API Architecture, MVC Design, CRUD Operations, Error Handling, Clean Code" },
      { category: "Backend & Frameworks", items: "FastAPI, Node.js, SQLAlchemy 2.0, Pydantic v2, APScheduler" },
      { category: "Database Systems", items: "PostgreSQL, SQL Query Optimization, Indexing, Relational Data Modeling" },
      { category: "Quality & Testing", items: "API Testing (Postman), Production Debugging, Exception Handling, Code Reviews" },
      { category: "DevOps & Version Control", items: "Git, GitHub, Docker, Linux, CI/CD Workflows, Cloudflare Pages" },
    ],
    experience: {
      company: "Curealyf Healthtech Private Limited",
      period: "Kolkata, India | Aug 2025– Present",
      title: "AI Product Research & Development Specialist",
      bullets: [
        "Engineered robust backend microservices and RESTful API endpoints in Python and FastAPI for production platforms.",
        "Implemented time-sensitive background scheduling jobs using APScheduler with normalized Asia/Kolkata interval sync.",
        "Designed normalized PostgreSQL schemas with PGCRYPTO encryption, connection pooling, and optimized query execution.",
        "Debugged production edge cases, resolved API bottlenecks, and ensured high reliability across concurrent patient workflows.",
        "Collaborated using Git branching models, code reviews, and structured documentation across cross-functional teams.",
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
        ],
      },
    ],
  },
};
