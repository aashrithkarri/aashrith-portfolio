export interface Skill {
  name: string;
  category: 'AI & GenAI' | 'LLM Platforms & APIs' | 'Vector DBs & Cloud' | 'Full Stack & Languages' | 'Automation & Tools';
  level: number; // 0 to 100
  iconName?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  skills: string[];
  current?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  demoUrl?: string;
  codeUrl?: string;
  featured: boolean;
  award?: string;
  gradient: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  description: string;
  icon: string;
  highlight?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badge: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    role: string;
    tagline: string;
    summary: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    location: string;
    availableForWork: boolean;
    orbitDomains: string[];
    stats: { label: string; value: string }[];
  };
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  certifications: Certification[];
  education: {
    institution: string;
    degree: string;
    cgpa: string;
    period: string;
    highlights: string[];
  };
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "Aashrith Karri",
    role: "AI Developer",
    tagline: "Architecting End-to-End GenAI Systems, LLM Agents & Scalable Full-Stack Solutions",
    summary: "AI-focused software developer experienced in building generative AI applications end-to-end (LLM-powered agents, RAG pipelines, automation workflows), full-stack development (React, Java, Spring Boot), and training 600+ learners in cutting-edge AI technologies.",
    phone: "+91 81211 39958",
    email: "aashrithkarri77@gmail.com",
    linkedin: "https://linkedin.com/in/aashrith-karri-33043724b",
    github: "https://github.com/aashrithkarri",
    location: "India",
    availableForWork: true,
    orbitDomains: ["GenAI", "LLM Agents", "RAG Pipelines", "Full Stack"],
    stats: [
      { label: "Learners Trained", value: "600+" },
      { label: "Hackathon Awards", value: "Winner" },
      { label: "AI Models Deployed", value: "15+" },
      { label: "Academic CGPA", value: "8.05" }
    ]
  },

  skills: [
    // AI & GenAI
    { name: "LLMs & Agentic AI", category: "AI & GenAI", level: 95, featured: true },
    { name: "RAG Pipelines", category: "AI & GenAI", level: 92, featured: true },
    { name: "CrewAI & AutoGen", category: "AI & GenAI", level: 90, featured: true },
    { name: "Prompt Engineering", category: "AI & GenAI", level: 95, featured: true },
    { name: "Loop / Agentic Design", category: "AI & GenAI", level: 88, featured: true },
    { name: "Model Fine-Tuning (Gemma)", category: "AI & GenAI", level: 85, featured: false },
    { name: "LangChain Orchestration", category: "AI & GenAI", level: 92, featured: true },
    { name: "NLP & Semantic Search", category: "AI & GenAI", level: 88, featured: false },

    // LLM Platforms & APIs
    { name: "Google Gemini API", category: "LLM Platforms & APIs", level: 95, featured: true },
    { name: "Anthropic Claude", category: "LLM Platforms & APIs", level: 90, featured: true },
    { name: "OpenAI GPT Models", category: "LLM Platforms & APIs", level: 92, featured: true },
    { name: "Ollama (Local LLMs)", category: "LLM Platforms & APIs", level: 88, featured: false },
    { name: "AWS Bedrock", category: "LLM Platforms & APIs", level: 85, featured: true },
    { name: "Copilot Studio", category: "LLM Platforms & APIs", level: 82, featured: false },

    // Vector Databases & Cloud
    { name: "Pinecone Vector DB", category: "Vector DBs & Cloud", level: 90, featured: true },
    { name: "ChromaDB", category: "Vector DBs & Cloud", level: 88, featured: false },
    { name: "PgVector", category: "Vector DBs & Cloud", level: 85, featured: false },
    { name: "AWS (EC2, S3, RDS, Bedrock)", category: "Vector DBs & Cloud", level: 85, featured: true },

    // Full Stack & Languages
    { name: "Python", category: "Full Stack & Languages", level: 95, featured: true },
    { name: "Java & Spring Boot", category: "Full Stack & Languages", level: 90, featured: true },
    { name: "JavaScript & TypeScript", category: "Full Stack & Languages", level: 92, featured: true },
    { name: "React & MERN Stack", category: "Full Stack & Languages", level: 92, featured: true },
    { name: "SQL (MySQL, PostgreSQL)", category: "Full Stack & Languages", level: 88, featured: false },
    { name: "Supabase & Node.js", category: "Full Stack & Languages", level: 85, featured: false },

    // Automation & Tools
    { name: "n8n Workflow Automation", category: "Automation & Tools", level: 92, featured: true },
    { name: "Git & GitHub", category: "Automation & Tools", level: 90, featured: false },
    { name: "Postman & REST API Design", category: "Automation & Tools", level: 92, featured: false }
  ],

  experience: [
    {
      id: "amazon",
      role: "ML Data Associate",
      company: "Amazon",
      period: "May 2026 – Present",
      location: "Hybrid",
      description: "Working with complex multimodal inputs (text, image, structured data) within production Machine Learning pipelines.",
      highlights: [
        "Process, curate, and review multimodal datasets (text, visual, structured data) to boost ML training model accuracy.",
        "Implement stringent data annotation and quality control guidelines across large-scale training pipelines.",
        "Conduct continuous audit cycles and pipeline validation to ensure ground-truth data integrity."
      ],
      skills: ["Multimodal ML", "Data Annotation", "Quality Review", "Data Auditing", "ML Pipelines"],
      current: true
    },
    {
      id: "metasynk",
      role: "Full Stack AI Developer",
      company: "MetaSynk Pvt Ltd",
      period: "Jan 2025 – Jun 2025",
      location: "On-site / Hybrid",
      description: "Led end-to-end GenAI application development, agentic workflow automation, and cross-stack UI/backend integrations.",
      highlights: [
        "Architected and deployed full-stack GenAI web applications with real-time responsive React interfaces and Spring Boot / Python services.",
        "Engineered agentic automation workflows utilizing multi-agent loops and customized tool execution.",
        "Integrated vector database indices and LLM APIs to power real-time context retrieval systems."
      ],
      skills: ["GenAI", "Agentic Workflows", "React", "Python", "REST APIs", "Vector DBs"]
    },
    {
      id: "trainingwala",
      role: "Generative AI Trainer",
      company: "Training Wala",
      period: "Oct 2025 – Mar 2026",
      location: "Remote",
      description: "Trained 600+ learners and industry professionals in LLMs, prompt engineering, and production agent deployment. Honored with Best Performer Award.",
      highlights: [
        "Delivered hands-on training for 600+ students and professionals on LLMs, Prompt Engineering, LangChain, and Agentic AI.",
        "Designed comprehensive project-based curricula covering RAG architectures, local Ollama models, and CrewAI frameworks.",
        "Received the Best Performer Award for outstanding instruction feedback and student career placement success."
      ],
      skills: ["LLM Training", "Prompt Engineering", "CrewAI", "RAG", "Public Speaking", "Mentorship"]
    },
    {
      id: "codegnan",
      role: "Trainee – Java Full Stack",
      company: "Codegnan IT Solutions",
      period: "Jul 2025 – Jan 2026",
      location: "On-site",
      description: "Intensive specialization in Java 17+, Spring Boot microservice architecture, React UI, and MySQL database management.",
      highlights: [
        "Engineered modular REST API backends using Java Spring Boot, Spring Security, and Hibernate JPA.",
        "Built interactive front-end web client applications using React, custom hooks, and dynamic data binding.",
        "Designed optimized relational database schemas and SQL queries in MySQL for high data integrity."
      ],
      skills: ["Java", "Spring Boot", "React", "MySQL", "Hibernate", "REST APIs"]
    }
  ],

  projects: [
    {
      id: "hospital-rag-agent",
      title: "RAG-Based Hospital Chat Agent",
      category: "GenAI & Healthcare",
      description: "Context-grounded clinical AI assistant powered by Google Gemini, RAG retrieval pipelines, and Vector DB indexing.",
      longDescription: "An end-to-end intelligent conversational agent tailored for healthcare environments. By leveraging Google Gemini with a customized retrieval-augmented generation (RAG) pipeline over indexed medical documents and hospital knowledge bases, the agent provides instant, accurate, and context-grounded responses to patient and clinical staff queries while strictly minimizing hallucinations.",
      highlights: [
        "Grounded context retrieval using Pinecone / Vector DB to guarantee query accuracy.",
        "Strict anti-hallucination guardrails and prompt safety boundaries.",
        "Instant query answering for hospital departments, doctor schedules, and medical FAQs."
      ],
      tags: ["Gemini API", "RAG", "Vector DB", "LangChain", "Python", "React"],
      demoUrl: "https://github.com/aashrithkarri",
      codeUrl: "https://github.com/aashrithkarri",
      featured: true,
      gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20"
    },
    {
      id: "email-lead-gen",
      title: "Email-to-Excel Automated Lead Gen App",
      category: "Automation & AI Workflows",
      description: "Autonomous workflow system converting raw email lead inquiries into structured, validated Excel databases.",
      longDescription: "An automated lead generation pipeline built with n8n and AI keyword extraction. The system listens for incoming lead emails, uses NLP and LLM keyword parsing to extract essential contact and project requirements, validates the schema, and automatically appends structured data into Excel/Google Sheets in real-time.",
      highlights: [
        "Eliminated 90%+ of manual data entry for incoming business inquiries.",
        "Automated event listeners and AI extraction workflows using n8n.",
        "Instant validation and formatting into Excel spreadsheets."
      ],
      tags: ["n8n", "AI Keyword Extraction", "Python", "Automation", "REST APIs"],
      demoUrl: "https://github.com/aashrithkarri",
      codeUrl: "https://github.com/aashrithkarri",
      featured: true,
      gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20"
    },
    {
      id: "beach-cleaning-robot",
      title: "AI-Powered Beach Cleaning Robot",
      category: "AI Robotics & Computer Vision",
      description: "HackAP Hackathon Winner combining computer vision AI for waste detection with autonomous IoT robot navigation.",
      longDescription: "An innovative, award-winning environmental robotics solution built for coastal cleanup. The robot uses custom computer vision models to identify and classify marine trash (plastics, metals, organic waste) in real time while controlling autonomous IoT hardware wheels to navigate beach terrain and scoop debris safely.",
      highlights: [
        "Winner of HackAP Hackathon for environmental AI innovation.",
        "Real-time object detection and trash classification with CV models.",
        "Autonomous path planning and obstacle navigation on sandy terrain."
      ],
      tags: ["Computer Vision", "AI Robotics", "Python", "IoT Navigation", "Embedded Hardware"],
      demoUrl: "https://github.com/aashrithkarri",
      codeUrl: "https://github.com/aashrithkarri",
      featured: true,
      award: "HackAP Winner 🏆",
      gradient: "from-amber-500/20 via-orange-500/10 to-rose-500/20"
    },
    {
      id: "ecommerce-platform",
      title: "Full-Stack Enterprise E-Commerce App",
      category: "Full Stack Development",
      description: "High-throughput e-commerce platform built with React, Java Spring Boot microservices, and MySQL.",
      longDescription: "A modern, full-stack e-commerce web application featuring a layered REST architecture. Developed with a high-performance React frontend, Java Spring Boot microservice backend, Spring Security authentication, dynamic cart management, and optimized MySQL database schemas.",
      highlights: [
        "Layered REST API design with robust error handling and authentication.",
        "Dynamic cart state management, checkout flows, and product catalog filters.",
        "Relational database schema optimization for high concurrent queries."
      ],
      tags: ["React", "Java", "Spring Boot", "MySQL", "REST APIs", "Tailwind CSS"],
      demoUrl: "https://github.com/aashrithkarri",
      codeUrl: "https://github.com/aashrithkarri",
      featured: true,
      gradient: "from-purple-500/20 via-indigo-500/10 to-blue-500/20"
    }
  ],

  achievements: [
    {
      id: "hackap",
      title: "Winner – HackAP Hackathon",
      organization: "HackAP State Level Hackathon",
      description: "Secured First Place for engineering the AI-Powered Autonomous Beach Cleaning Robot with computer vision integration.",
      icon: "Trophy",
      highlight: "1st Place Champion"
    },
    {
      id: "sih",
      title: "2nd Prize – Smart India Hackathon (SIH)",
      organization: "Ministry of Education, Govt of India",
      description: "Awarded 2nd Prize nationwide at Smart India Hackathon for solving complex real-world software & AI challenges.",
      icon: "Award",
      highlight: "National Level Winner"
    },
    {
      id: "best-performer",
      title: "Best Performer Award",
      organization: "Training Wala",
      description: "Recognized for exceptional teaching excellence, mentoring 600+ learners with top-rated satisfaction ratings.",
      icon: "Star",
      highlight: "Top Mentor"
    },
    {
      id: "quantum",
      title: "Top 3000 / 65,000 Candidates",
      organization: "Wiser Learners Quantum Fundamental Program",
      description: "Ranked among top tier participants out of 65,000 nationwide applicants in advanced Quantum Computing fundamentals.",
      icon: "Zap",
      highlight: "Top 4.5% Selection"
    }
  ],

  certifications: [
    {
      id: "aws-cloud",
      title: "AWS Cloud Architecting",
      issuer: "AWS Academy",
      badge: "AWS Cloud"
    },
    {
      id: "python-hmi",
      title: "Python Programming & Applications",
      issuer: "HMI",
      badge: "Python Certified"
    },
    {
      id: "java-codegnan",
      title: "Java Full Stack Development",
      issuer: "Codegnan IT Solutions",
      badge: "Full Stack Expert"
    },
    {
      id: "cloud-ict",
      title: "Cloud Computing Grade A",
      issuer: "ICT Academy",
      badge: "Grade A Certified"
    }
  ],

  education: {
    institution: "NSRIT (Nadimpalli Satyanarayana Raju Institute of Technology)",
    degree: "B.Tech in Electronics & Communication Engineering (ECE)",
    cgpa: "8.05 / 10",
    period: "Graduated with Distinction",
    highlights: [
      "Specialized in Artificial Intelligence, Signal Processing, Embedded Systems, and Software Engineering.",
      "Consistently achieved high academic standing with 8.05 CGPA.",
      "Led technical workshops and state-level hackathon teams."
    ]
  }
};
