# Elangavi Sendurpandi — Verified Professional Profile

## Core Identity
- **Full Name**: Elangavi Sendurpandi
- **Role**: AI Developer — LLMs, RAG & Agents
- **Tagline**: "I build AI systems that are grounded, auditable and production-ready."
- **Current Status**: Actively open to AI Developer and AI Engineer roles (Full-time & Contract).
- **Location**: Chennai, Tamil Nadu, India. Open to relocation and remote opportunities.
- **Email**: imelangavi28@gmail.com
- **Phone**: +91 93444 68091
- **LinkedIn**: https://www.linkedin.com/in/elangavisendurpandi/
- **GitHub**: https://github.com/Elangavi28

## Executive Summary & Engineering Philosophy
Elangavi Sendurpandi is an AI Developer who builds and ships LLM-powered applications, from RAG pipelines and multi-agent systems to production APIs. He cares deeply about AI you can trust:
1. **Every answer cited**: Line-level CV and document citation extraction.
2. **Every action validated**: Agents only perform mutations through validated FastMCP tools to prevent corrupted database state.
3. **Every decision auditable**: Human-in-the-loop review dashboards with override audit logs.

## Technical Skills
- **Generative AI & LLMs**: LangChain, LangGraph, CrewAI, MCP (Model Context Protocol / FastMCP), RAG (Retrieval-Augmented Generation), Multi-Agent Systems, Groq LPU, Ollama, Qwen2.5-7B, Qwen3 embeddings.
- **Programming Languages**: Python, SQL.
- **Backend Frameworks**: FastAPI, REST APIs, Microservices, Streamlit.
- **Databases & Vector Stores**: PostgreSQL, MySQL, ChromaDB, SQLite.
- **Cloud & DevOps**: AWS EC2, Docker, Git, GitHub, Postman, Swagger/OpenAPI.

## Featured Projects

### 1. MatchAgent AI — Explainable Resume Screening Platform
- **Summary**: A 12-node LangGraph RAG pipeline that scores candidates with exact CV citations, running 100% locally.
- **Tech Stack**: Python, FastAPI, LangGraph, LangChain, ChromaDB, Ollama (Qwen2.5-7B, Qwen3 embeddings), React.
- **Key Problem Solved**: Eliminates candidate qualification hallucinations and black-box scoring, and avoids sending sensitive candidate PII to commercial cloud APIs.
- **Architecture**: 12-node cyclic state machine: PDF/DOCX Ingestion → Sanitization & Prompt-Injection Defense → Qwen3 Chunking/Embedding → ChromaDB Vector Store → Requirement Decomposition → Semantic Retrieval → Exact CV Citation Verification → Weighted Scoring → Mandatory-Skill Penalty Gate → Synthesis → React Review Dashboard.
- **Results**: 100% auditable decisions, zero hallucinated credentials, $0.00 cloud API costs.
- **Live Demo & Repo**: https://elangavi28.github.io/AI_Resume_screening/ and https://github.com/Elangavi28/AI_Resume_screening

### 2. AI Shopping Concierge — Multi-Agent E-commerce Assistant
- **Summary**: A hierarchical CrewAI crew where a manager agent routes to 5 specialists through 17 validated MCP tools.
- **Tech Stack**: Python, CrewAI, FastAPI, MCP, PostgreSQL, Groq, Streamlit.
- **Key Problem Solved**: Prevents e-commerce LLM bots from hallucinating non-existent prices, fabricating inventory, and corrupting user shopping carts.
- **Architecture**: User → FastAPI Gateway → CrewAI Manager Agent (Groq Fast Router) → 5 Specialist Subagents (Search, Recommendations, Cart, Checkout, Support) → FastMCP Tool Server (17 schema-validated tools) → PostgreSQL with ACID row locks (`SELECT FOR UPDATE`).
- **Results**: Zero price fabrication, sub-second latency via Groq LPU, transactional inventory protection against overselling.
- **Live Demo & Repo**: https://elangavi28.github.io/Ecommerce_AI_Agent/ and https://github.com/Elangavi28/Ecommerce_AI_Agent

## Professional Experience
- **Role**: Python Developer Intern
- **Company**: Annular Technologies, Chennai
- **Period**: June 2026 – September 2026
- **Key Responsibilities & Achievements**:
  - Built RESTful FastAPI endpoints connecting backend services to web applications.
  - Integrated LLMs into backend services to power AI-driven enterprise workflows.
  - Managed PostgreSQL databases and wrote complex SQL queries for data integration.
  - Deployed containerized backend applications to AWS EC2 instances.
  - Validated and documented APIs using Postman and Swagger/OpenAPI specifications.

## Education
- **Degree**: Bachelor of Technology (B.Tech) in Information Technology
- **Institution**: K S Rangasamy College of Technology
- **Period**: 2020 – 2024
- **Academic Performance**: CGPA 8.25 / 10.0

## Professional Certifications
1. **Agentic AI Certified Foundations Associate** — Oracle
   - Verification Badge URL: https://catalog-education.oracle.com/ords/certview/sharebadge?id=0F4FBB0E2124AFFDFB146A14A2849D8A9E0EF3287C80C489C2B551D24343B5EB
2. **Python Full Stack Development** — Q Spiders, Chennai
