export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  cardLine: string;
  featured: boolean;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  image: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  verifyUrl?: string;
}

export interface TechStackCategory {
  category: string;
  skills: string[];
}

export interface SiteConfig {
  name: string;
  title: string;
  role: string;
  profileImage?: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone?: string;
  socials: {
    github: string;
    linkedin: string;
  };
  navItems: { label: string; href: string }[];
  suggestedQuestions: string[];
  techStack: TechStackCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const siteConfig: SiteConfig = {
  name: "Elangavi Sendurpandi",
  title: "Elangavi Sendurpandi — AI Developer",
  role: "AI Developer — LLMs, RAG & Agents",
  profileImage: "/images/profile.jpg",
  tagline: "I build AI systems that are grounded, auditable and production-ready.",
  bio: "I'm an AI Developer who builds and ships LLM-powered applications, from RAG pipelines and multi-agent systems to production APIs. I care about AI you can trust: every answer cited, every action validated, every decision auditable. I recently completed a Python Developer internship at Annular Technologies, where I integrated LLMs into FastAPI and PostgreSQL services deployed on AWS. I'm based in Chennai and open to AI Developer and AI Engineer roles.",
  location: "Chennai, Tamil Nadu",
  email: "imelangavi28@gmail.com",
  phone: "+91 93444 68091",
  socials: {
    github: "https://github.com/Elangavi28",
    linkedin: "https://www.linkedin.com/in/elangavisendurpandi/",
  },
  navItems: [
    { label: "About", href: "#about" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  suggestedQuestions: [
    "What projects has he built?",
    "What's his experience with RAG?",
    "Is he open to work?",
    "Tell me about the MatchAgent AI pipeline.",
    "How does the AI Shopping Concierge prevent hallucination?",
  ],
  techStack: [
    {
      category: "Generative AI",
      skills: [
        "LangChain",
        "LangGraph",
        "CrewAI",
        "MCP",
        "RAG",
        "Multi-Agent Systems",
        "Groq",
        "Ollama",
      ],
    },
    {
      category: "Languages",
      skills: ["Python", "SQL"],
    },
    {
      category: "Backend",
      skills: ["FastAPI", "REST APIs", "Microservices", "Streamlit"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "ChromaDB"],
    },
    {
      category: "Cloud & Tools",
      skills: [
        "AWS EC2",
        "Docker",
        "Git",
        "GitHub",
        "Postman",
        "Swagger/OpenAPI",
      ],
    },
  ],
  projects: [
    {
      id: "ai-shopping-concierge",
      slug: "ai-shopping-concierge",
      title: "AI Shopping Concierge",
      subtitle: "Multi-Agent E-commerce Assistant",
      cardLine:
        "A hierarchical CrewAI crew where a manager agent routes to 5 specialists through 17 validated MCP tools.",
      featured: true,
      stack: [
        "Python",
        "CrewAI",
        "FastAPI",
        "MCP",
        "PostgreSQL",
        "Groq",
        "Streamlit",
      ],
      repoUrl: "https://github.com/Elangavi28/Ecommerce_AI_Agent",
      liveUrl: "https://elangavi28.github.io/Ecommerce_AI_Agent/",
      image: "/images/projects/ai-shopping-concierge.png",
      highlights: [
        "Hierarchical multi-agent crew with routing manager and 5 specialist subagents",
        "Strict 17 FastMCP tools preventing LLM price hallucination and cart state corruption",
        "ACID-compliant transactional checkouts on PostgreSQL to prevent overselling",
        "Dual-model routing strategy leveraging Groq high-speed tool inference",
      ],
    },
    {
      id: "matchagent-ai",
      slug: "matchagent-ai",
      title: "MatchAgent AI",
      subtitle: "Explainable Resume Screening Platform",
      cardLine:
        "A 12-node LangGraph RAG pipeline that scores candidates with exact CV citations, running 100% locally.",
      featured: true,
      stack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "LangChain",
        "ChromaDB",
        "Ollama",
        "Qwen2.5-7B",
        "React",
      ],
      repoUrl: "https://github.com/Elangavi28/AI_Resume_screening",
      liveUrl: "https://elangavi28.github.io/AI_Resume_screening/",
      image: "/images/projects/matchagent-ai.png",
      highlights: [
        "12-node LangGraph orchestration pipeline with cycle checks and human-in-the-loop audit logs",
        "Mandatory-skill penalty gating preventing hallucinated qualification inflations",
        "Zero API costs & 100% data privacy with local Ollama Qwen2.5 models",
        "Exact citation extraction linking every requirement back to candidate CV source lines",
      ],
    },
  ],
  experience: [
    {
      role: "Python Developer Intern",
      company: "Annular Technologies",
      location: "Chennai",
      period: "Jun 2026 – Sep 2026",
      points: [
        "Built RESTful FastAPI endpoints connecting backend services to web apps",
        "Integrated LLMs into backend services to power AI-driven workflows",
        "Managed PostgreSQL databases and wrote SQL for data integration",
        "Deployed backend applications to AWS EC2",
        "Validated and documented APIs with Postman and Swagger/OpenAPI",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech, Information Technology",
      institution: "K S Rangasamy College of Technology",
      period: "2020 – 2024",
      cgpa: "8.25",
    },
  ],
  certifications: [
    {
      name: "Agentic AI Certified Foundations Associate",
      issuer: "Oracle",
      verifyUrl:
        "https://catalog-education.oracle.com/ords/certview/sharebadge?id=0F4FBB0E2124AFFDFB146A14A2849D8A9E0EF3287C80C489C2B551D24343B5EB",
    },
    {
      name: "Python Full Stack Development",
      issuer: "Q Spiders, Chennai",
    },
  ],
};
