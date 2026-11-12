/**
 * Dolagobinda Mahala - Centralized Portfolio Configuration
 * 
 * Edit any information here (links, personal details, project descriptions,
 * GitHub URLs, live demo URLs, skills) to automatically update the entire portfolio.
 */

export const profile = {
  name: "Dolagobinda Mahala",
  shortName: "Dolagobinda",
  initials: "DM",
  titles: [
    "Aspiring Software Developer",
    "Python Developer",
    "AI/ML Enthusiast",
    "Full-Stack Developer",
    "Problem Solver"
  ],
  tagline: "Turning Ideas Into Intelligent Digital Experiences.",
  bio: "I build practical software solutions using Python, modern web technologies, and Artificial Intelligence. Passionate about learning, experimenting, and creating technology that makes a difference.",
  location: "Odisha, India",
  fullLocation: "Gopinathpur, Jajpur, Odisha, India",
  email: "dmahala2005@gmail.com",
  phone: "+91 7606059233",
  linkedin: "https://linkedin.com/in/dolagobindamahala2005",
  github: "https://github.com/Lipun2005",
  resumePath: "/resume.pdf",
  profilePhoto: "/profile-3d.png",
  availabilityStatus: "Open to Software Developer & AI/ML Opportunities",
  stats: [
    { label: "Verified Projects", value: "6+", detail: "AI, Vision & Full-Stack" },
    { label: "Tech Stack", value: "15+", detail: "Languages & Frameworks" },
    { label: "MCA Candidate", value: "2027", detail: "USBM Bhubaneswar" },
    { label: "BCA CGPA", value: "8.4", detail: "Graduated with Distinction" }
  ]
};

export const educationList = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "United School of Business Management (USBM)",
    location: "Bhubaneswar, Odisha",
    period: "2025 — 2027 (Expected)",
    score: "CGPA: 8.2 / 10",
    status: "Currently Pursuing",
    description: "Deepening expertise in advanced software architecture, AI/ML integrations, distributed backends, and full-stack system design."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "United School of Business Management (USBM)",
    location: "Bhubaneswar, Odisha",
    period: "2022 — 2025",
    score: "CGPA: 8.4 / 10",
    status: "Graduated with Distinction",
    description: "Rigorous curriculum focused on Data Structures & Algorithms, Object-Oriented Programming (Java, C++), Database Management Systems (SQL), and Modern Web Development."
  },
  {
    degree: "Higher Secondary (Science)",
    institution: "Tetrahedron Higher Secondary School",
    location: "Odisha, India",
    period: "2020 — 2022",
    score: "Percentage: 82.3%",
    status: "Completed",
    description: "Core science coursework with an emphasis on Mathematics, Physics, and foundational computational logic."
  }
];

export const certifications = [
  {
    title: "Full-Stack Web Development",
    issuer: "Tetratrion Technologies",
    year: "Verified Certification",
    type: "Professional Certification"
  },
  {
    title: "Python Bootcamp",
    issuer: "Udemy",
    year: "Verified Completion",
    type: "Programming Mastery"
  },
  {
    title: "Gen-AI Workshop by IBM",
    issuer: "United School of Business Management",
    year: "Executive Workshop",
    type: "Generative AI & LLMs"
  }
];

export const skillCategories = [
  {
    id: "programming",
    name: "Programming Languages",
    icon: "code",
    skills: [
      { name: "Python", level: "Core Stack", context: "Primary language for AI, FastAPI backends, and scripting" },
      { name: "JavaScript", level: "Core Stack", context: "Modern ES6+, React ecosystem, asynchronous APIs" },
      { name: "Java", level: "Academic & Project", context: "Object-oriented programming, core system foundations" },
      { name: "C++", level: "Foundational", context: "Algorithms, memory management, competitive logic" },
      { name: "C", level: "Foundational", context: "Pointers, data structures, low-level architecture" }
    ]
  },
  {
    id: "frontend",
    name: "Frontend Development",
    icon: "layout",
    skills: [
      { name: "React.js", level: "Core Stack", context: "Interactive component architecture, state management, hooks" },
      { name: "Tailwind CSS", level: "Core Stack", context: "Responsive design, modern aesthetics, design systems" },
      { name: "HTML5 & CSS3", level: "Core Stack", context: "Semantic layout, CSS animations, flexbox & grid" },
      { name: "3D Canvas / WebGL", level: "Exploring & Applied", context: "Interactive 3D particle systems, math & tilt transforms" },
      { name: "Responsive UI/UX", level: "Core Stack", context: "Mobile-first layouts, cross-browser compatibility" }
    ]
  },
  {
    id: "backend",
    name: "Backend & APIs",
    icon: "server",
    skills: [
      { name: "FastAPI", level: "Core Stack", context: "High-performance Python async REST APIs, auto OpenAPI documentation" },
      { name: "Node.js", level: "Core Stack", context: "Event-driven runtime for scalable microservices" },
      { name: "Express.js", level: "Core Stack", context: "Middleware architecture, REST endpoint controllers" },
      { name: "RESTful API Design", level: "Core Stack", context: "Clean contracts, status codes, JSON validation" }
    ]
  },
  {
    id: "database",
    name: "Databases & Vector Stores",
    icon: "database",
    skills: [
      { name: "SQL & MySQL", level: "Core Stack", context: "Relational schema design, normalization, complex joins" },
      { name: "MongoDB", level: "Core Stack", context: "NoSQL document storage, aggregation pipelines with Mongoose" },
      { name: "ChromaDB", level: "Project-Tested", context: "Vector embeddings, nearest-neighbor semantic search for RAG" }
    ]
  },
  {
    id: "ai_ml",
    name: "AI, LLMs & Computer Vision",
    icon: "sparkles",
    skills: [
      { name: "Generative AI & LLMs", level: "Core Focus", context: "Prompt engineering, token streaming, context windows" },
      { name: "Gemini API", level: "Core Focus", context: "Multi-modal model prompting, structured outputs, AI chatbots" },
      { name: "RAG Architecture", level: "Project-Tested", context: "Document chunking, vector retrieval, grounded generation" },
      { name: "YOLO (YOLO11)", level: "Project-Tested", context: "Real-time object detection, crowd density counting, RTSP video" },
      { name: "Embeddings & Vectors", level: "Project-Tested", context: "Semantic search, similarity scoring, knowledge retrieval" }
    ]
  },
  {
    id: "tools",
    name: "Developer Tools",
    icon: "tool",
    skills: [
      { name: "Git & GitHub", level: "Daily Driver", context: "Version control, branching, PR workflows, collaborative code" },
      { name: "VS Code", level: "Daily Driver", context: "Optimized extensions, debugging, terminal workflows" },
      { name: "Postman", level: "Daily Driver", context: "API endpoint testing, request payloads, automation" },
      { name: "Vite", level: "Core Stack", context: "Lightning-fast frontend bundling and HMR development" }
    ]
  }
];

export const projects = [
  {
    id: "document-assistant",
    number: "01",
    title: "AI Document Assistant",
    category: "AI/ML",
    badge: "RAG & Vector Search",
    shortDesc: "Enterprise-grade PDF intelligence platform that extracts text, builds vector embeddings, and answers queries with strict source grounding.",
    fullDesc: "An AI-powered document intelligence assistant that allows users to upload PDF documents and ask questions about their contents. Built with a Retrieval-Augmented Generation (RAG) pipeline to eliminate hallucinations and deliver verified citations.",
    features: [
      "PDF upload & robust text extraction using PyMuPDF",
      "Document chunking and indexing in ChromaDB vector store",
      "Retrieval-Augmented Generation (RAG) semantic search pipeline",
      "Context-aware question answering powered by Gemini API",
      "FastAPI backend with asynchronous request streaming",
      "Interactive modern client interface with real-time feedback"
    ],
    architecture: "Client Upload → FastAPI Service → PyMuPDF Chunking → Vector Embeddings → ChromaDB Storage → Query Similarity Match → Context Injection → Gemini API Response",
    stack: ["Python", "FastAPI", "LangChain", "Gemini API", "ChromaDB", "PyMuPDF"],
    githubUrl: "https://github.com/Lipun2005/AI-Document-Assistant-Project",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "RAG"
  },
  {
    id: "crowd-management",
    number: "02",
    title: "AI Crowd Management System",
    category: "AI/ML",
    badge: "Computer Vision & YOLO11",
    shortDesc: "Real-time automated crowd monitoring and risk classification platform designed for large-scale public events like Puri Ratha Yatra.",
    fullDesc: "An AI-powered crowd monitoring and risk management platform designed to analyze crowd density, classify safety risk levels in real-time, and trigger proactive alerts. Engineered specifically with high-density scenarios like the world-famous Puri Ratha Yatra in mind.",
    features: [
      "Real-time video and CCTV stream ingestion",
      "YOLO11-based high-accuracy person detection",
      "Automated crowd density estimation and zone risk calculation",
      "Live operational monitoring dashboard with instant alerts",
      "Zone-based risk categorization (Safe, Moderate, Critical)",
      "Incident detection, timestamped logging, and safety analytics"
    ],
    architecture: "Video Ingestion → YOLO11 Deep Learning Inference → Spatial Density Calculation → FastAPI Telemetry Engine → React Live Dashboard & Alert Dispatcher",
    stack: ["Python", "YOLO11", "FastAPI", "React.js", "Tailwind CSS", "CSV"],
    githubUrl: "https://github.com/Lipun2005/AI-Crowd-Management-System",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "CROWD"
  },
  {
    id: "bharatai-assistant",
    number: "03",
    title: "BharatAI Multilingual AI Assistant",
    category: "AI/ML",
    badge: "Voice & Multilingual LLM",
    shortDesc: "Interactive voice and text conversational AI designed for regional Indian languages, bridging the digital language divide.",
    fullDesc: "A multilingual AI assistant designed to communicate naturally with users through speech and text. Developed with native support for major Indian languages, making intelligent digital assistance accessible to non-English speakers.",
    features: [
      "Multi-modal conversational AI powered by Gemini API",
      "Real-time voice input transcription and speech synthesis",
      "Fluid bilingual and multilingual conversation flow",
      "Native support for Odia, Hindi, Bengali, Telugu, Tamil, Marathi, Gujarati, Kannada, Malayalam, Punjabi, and English",
      "Intelligent contextual answers tailored to user intent"
    ],
    architecture: "Audio Input Stream → Speech-to-Text Processing → Language Identification → Gemini LLM Reasoning Engine → Text-to-Speech Synthesis → Audio Playback",
    stack: ["Python", "Gemini API", "Speech Recognition", "gTTS", "Audio Processing"],
    githubUrl: "https://github.com/Lipun2005/BharatAI-Multilingual-Assistant",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "BHARAT"
  },
  {
    id: "prescripto-medical",
    number: "04",
    title: "Prescripto – Doctor Appointment System",
    category: "Full Stack",
    badge: "MERN Stack Application",
    shortDesc: "End-to-end medical scheduling web platform with dual portals for patient bookings and physician schedule management.",
    fullDesc: "A full-featured doctor appointment booking and healthcare scheduling application. Connects patients with certified physicians across specialties, providing appointment scheduling, status tracking, and automated reminder functionality.",
    features: [
      "Physician profile catalog filtered by specialty and availability",
      "Interactive appointment booking calendar with slot reservation",
      "Dual authenticated portals for patients and doctor administration",
      "Automated appointment reminders and status update alerts",
      "Responsive, clean healthcare UI built with modern React components",
      "RESTful API backend backed by MongoDB persistent storage"
    ],
    architecture: "React Client → RESTful Express API Controllers → JWT Authentication Middleware → MongoDB Mongoose ODM Database Layer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Lipun2005/Prescripto-Doctor-Appointment-System",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "RX"
  },
  {
    id: "securescan-ai",
    number: "05",
    title: "SecureScan AI – Security Flaw Checker",
    category: "AI/ML",
    badge: "AI Security & Static Analysis",
    shortDesc: "Developer-first code vulnerability inspection engine combining rule-based static analysis with AI-guided remediation advice.",
    fullDesc: "An AI-assisted project security analysis platform that helps developers inspect their software repositories and source files for potential security vulnerabilities, configuration oversights, and common attack vectors.",
    features: [
      "Project code upload and automated file tree parsing",
      "Static code inspection for common security anti-patterns",
      "Automated risk severity classification (Low, Medium, High, Critical)",
      "Actionable AI-generated code patches and remediation suggestions",
      "Downloadable security compliance audit reports",
      "Developer-friendly analytics dashboard"
    ],
    architecture: "Code Ingestion → AST Parsing & Static Pattern Scanner → Gemini Security Reasoner → Severity Scoring Matrix → Fix Generator & Report Dashboard",
    stack: ["Python", "FastAPI", "React.js", "Gemini API", "Static AST Analysis"],
    githubUrl: "https://github.com/Lipun2005/SecureScan-AI",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "SCAN"
  },
  {
    id: "local-business-platform",
    number: "06",
    title: "Local Business Web Platform",
    category: "Web Development",
    badge: "Full-Stack Web App",
    shortDesc: "Collaborative web solution empowering local businesses with an engaging digital catalog, customer inquiries, and online presence.",
    fullDesc: "A responsive web application developed collaboratively to equip neighborhood businesses with a professional digital identity, product showcase, and direct customer contact channel.",
    features: [
      "Business-focused product catalog and showcase interface",
      "Mobile-optimized responsive design for all screen sizes",
      "Interactive customer inquiry and service request workflows",
      "Fast load performance with clean component architecture",
      "Configurable theme settings and business branding options"
    ],
    architecture: "Responsive React Frontend → Component-driven Design System → Backend Inquiry Handler → Cloud Storage",
    stack: ["React.js", "Node.js", "Express.js", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/Lipun2005/local-business-web-app",
    liveUrl: "", // Displays "Coming Soon"
    status: "Completed",
    symbol: "BIZ"
  }
];

export const projectCategories = [
  "All Projects",
  "AI/ML",
  "Python",
  "Web Development",
  "Full Stack"
];

export const smartSearchQueries = [
  { label: "AI & LLM Projects", query: "AI" },
  { label: "Computer Vision / YOLO", query: "YOLO" },
  { label: "Python & FastAPI", query: "FastAPI" },
  { label: "Full-Stack / MERN", query: "React" }
];
