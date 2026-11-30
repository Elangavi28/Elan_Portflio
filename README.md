# Elangavi Sendurpandi — Personal Portfolio & AI Agent

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Groq](https://img.shields.io/badge/Groq-LPU%20Inference-f55036?style=flat)](https://groq.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

> **"I build AI systems that are grounded, auditable, and production-ready."**

Personal portfolio website and grounded conversational AI representative for **Elangavi Sendurpandi**, an AI Developer specializing in LLMs, RAG, and Multi-Agent Systems based in Chennai, India. Designed for instant recruiter clarity (10-second value comprehension), ultra-fast load times (Lighthouse 90+), full keyboard accessibility, and zero-hallucination conversational querying.

---

## ⚡ Tech Stack Architecture

### Frontend (Next.js App Router)
- **Framework**: Next.js 14 (App Router) + TypeScript + React 18
- **Styling**: Tailwind CSS + Custom Electric Violet (`#8b5cf6`) & Cyan (`#06b6d4`) technical palette
- **Typography**: Inter (body copy) and JetBrains Mono (accents, code, labels)
- **Animations**: Framer Motion (respects `prefers-reduced-motion`) + Custom HTML5 Canvas Agent Pipeline Graph
- **Case Studies**: Dynamic MDX (`next-mdx-remote`) with client-side Mermaid.js architecture diagrams
- **Theming**: Dark mode by default with light mode toggle via `next-themes`

### Backend ("Ask My AI" Chatbot)
- **Framework**: Python 3.12 + FastAPI + Uvicorn
- **LLM Engine**: Groq Cloud SDK (`llama-3.3-70b-versatile` / `llama-3.1-8b-instant`)
- **Knowledge Grounding**: Strictly bounded by [`backend/knowledge/profile.md`](backend/knowledge/profile.md)
- **Guardrails**: Prompt-injection defense, out-of-scope inquiry refusal, sliding-window rate limiting (10 req/min/IP), and domain-restricted CORS
- **Streaming**: Server-Sent Events (SSE) and chunked token streaming

---

## 📁 Repository Structure

```text
├── app/
│   ├── api/chat/route.ts      # Transparent streaming proxy & local fallback
│   ├── projects/[slug]/page.tsx # Dynamic SSG case study route
│   ├── globals.css            # Dark/light theme tokens & custom scrollbars
│   ├── layout.tsx             # Root layout, fonts, SEO, and floating widget
│   └── page.tsx               # Homepage assembling all modular sections
├── backend/
│   ├── knowledge/
│   │   └── profile.md         # Single source of truth for AI grounding
│   ├── main.py                # FastAPI app with POST /chat and rate limiting
│   ├── requirements.txt       # Python dependencies (fastapi, groq, uvicorn)
│   └── .env.example           # Backend environment variables
├── components/
│   ├── about.tsx              # Engineering principles & internship narrative
│   ├── ask-ai-section.tsx     # Homepage interactive query console
│   ├── chat-widget.tsx        # Floating conversational AI representative
│   ├── contact.tsx            # Contact details, email copy, and social links
│   ├── experience.tsx         # Annular Technologies timeline & Oracle certification
│   ├── hero.tsx               # 10-second recruiter pitch & CTAs
│   ├── hero-graph.tsx         # Canvas agent pipeline node graph
│   ├── mdx-components.tsx     # Custom callouts, stats, and media slots
│   ├── mermaid.tsx            # Interactive dark-theme Mermaid diagram renderer
│   ├── motion.tsx             # Framer motion viewport triggers
│   ├── navbar.tsx             # Sticky blur navbar with mobile drawer
│   ├── projects.tsx           # Featured project cards
│   ├── tech-stack.tsx         # Grouped skill badges
│   └── theme-toggle.tsx       # Electric dark / light mode toggle
├── content/
│   └── projects/
│       ├── matchagent-ai.mdx  # MatchAgent AI deep-dive case study
│       └── ai-shopping-concierge.mdx # Shopping Concierge case study
├── lib/
│   ├── site-config.ts         # Central configuration for all personal data
│   └── utils.ts               # Tailwind class merger
└── public/
    ├── images/projects/       # Project UI screenshots
    ├── images/og-image.png    # Open Graph social preview card
    ├── resume.pdf             # Downloadable resume
    ├── robots.txt             # Search crawler directives
    └── sitemap.xml            # Search engine sitemap
```

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js 18+ (tested on v22.15)
- Python 3.10+ (tested on v3.12)
- Groq API Key (free tier from [console.groq.com](https://console.groq.com))

### 1. Run the Frontend (Next.js)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To build and run the optimized production bundle:
```bash
npm run build
npm run start
```

### 2. Run the Backend (FastAPI + Groq)

In a separate terminal:

```bash
cd backend

# Create and activate virtual environment (optional)
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and paste your GROQ_API_KEY

# Start FastAPI server
uvicorn main:app --reload --port 8000
```

The backend will start at [http://127.0.0.1:8000](http://127.0.0.1:8000). You can inspect the auto-generated Swagger documentation at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

> **Note**: If `GROQ_API_KEY` is not provided, the backend automatically runs in deterministic grounded mode using [`backend/knowledge/profile.md`](backend/knowledge/profile.md) with realistic token streaming.

---

## ✏️ How to Edit Content

### Personal Details, Bio & Tech Stack
All personal information, social links, internship history, and tech stack categories are centralized in a single file:
👉 **[`lib/site-config.ts`](lib/site-config.ts)**

Nothing is hardcoded in React components. Modifying this file immediately updates:
- Homepage hero, bio, and experience timeline
- Navigation links and footer
- Tech stack grouped cards
- Suggested recruiter queries

### AI Knowledge Base Grounding
When your experience or credentials change, update:
👉 **[`backend/knowledge/profile.md`](backend/knowledge/profile.md)**

The system prompt strictly consumes this markdown file to answer recruiter questions.

---

## 📝 How to Add a New Project Case Study

1. **Create an MDX file** in `content/projects/<slug>.mdx`:
   ```mdx
   ---
   title: "Your Project Title"
   subtitle: "One-line technical summary"
   slug: "your-project-slug"
   date: "2026-12-01"
   stack: ["Python", "LangGraph", "FastAPI"]
   repoUrl: "https://github.com/..."
   liveUrl: "https://..."
   image: "/images/projects/your-project.png"
   ---

   ## The Problem
   ...

   ## Architecture
   <Mermaid
     caption="Pipeline Architecture"
     chart={\`flowchart TD
       A["Input"] --> B["Processing"]
       B --> C["Output"]\`}
   />

   ## Key Features
   ...
   ```

2. **Register the project in [`lib/site-config.ts`](lib/site-config.ts)** under `projects`:
   ```typescript
   {
     id: "your-project-slug",
     slug: "your-project-slug",
     title: "Your Project Title",
     subtitle: "Technical Subtitle",
     cardLine: "One sentence summary for the homepage card.",
     featured: true,
     stack: ["Python", "FastAPI", "LangGraph"],
     repoUrl: "https://github.com/...",
     liveUrl: "https://...",
     image: "/images/projects/your-project.png",
     highlights: [
       "Key accomplishment 1",
       "Key accomplishment 2"
     ]
   }
   ```

3. **Rebuild**: Next.js will automatically detect the new file, generate a static route at `/projects/<slug>`, and include it in `sitemap.xml`.

---

## 🌐 Deployment Guide

### A. Deploy Frontend to Vercel (Recommended)
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your repository.
4. Set Environment Variables:
   - `FASTAPI_BACKEND_URL`: URL of your deployed backend (e.g. `https://elangavi-backend.onrender.com`).
5. Click **Deploy**. Vercel will build all static pages and edge routes automatically.

### B. Deploy Backend to Render (Free Tier)
1. Create an account on [Render](https://render.com/).
2. Create a **New Web Service** and connect your GitHub repository.
3. Configure settings:
   - **Root Directory**: `backend`
   - **Environment**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. In **Environment Variables**, add:
   - `GROQ_API_KEY`: Your Groq API key
   - `ALLOWED_ORIGINS`: `https://your-vercel-domain.vercel.app`
5. Click **Create Web Service**.

### C. Deploy Backend to AWS EC2 (Alternative)
1. Launch an Ubuntu EC2 instance (`t3.micro` or `t3.small`).
2. SSH into your instance and clone the repository:
   ```bash
   sudo apt update && sudo apt install -y python3-pip python3-venv nginx
   git clone https://github.com/Elangavi28/portfolio.git
   cd portfolio/backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
3. Create a systemd service (`/etc/systemd/system/fastapi.service`):
   ```ini
   [Unit]
   Description=FastAPI Groq Portfolio Backend
   After=network.target

   [Service]
   User=ubuntu
   WorkingDirectory=/home/ubuntu/portfolio/backend
   ExecStart=/home/ubuntu/portfolio/backend/venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000
   Restart=always
   EnvironmentFile=/home/ubuntu/portfolio/backend/.env

   [Install]
   WantedBy=multi-user.target
   ```
4. Start the service:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable fastapi
   sudo systemctl start fastapi
   ```
5. Configure Nginx as reverse proxy with SSL via Let's Encrypt (`certbot`).

---

## 🔒 Security & Privacy Features

- **No Public Phone Number**: Excluded across the entire platform.
- **Prompt Injection Defense**: Sanitized inputs and locked system prompt rejecting jailbreaks and instructions overrides.
- **Sliding-Window Rate Limiting**: 10 requests per minute per client IP.
- **PII Privacy**: Local inference architecture (MatchAgent AI) demonstrated to keep CV data off public APIs.
- **Environment Isolation**: API keys and secrets loaded strictly from `.env`, excluded from git history.

---

## 📬 Contact & Opportunities

- **Email**: [imelangavi28@gmail.com](mailto:imelangavi28@gmail.com)
- **LinkedIn**: [linkedin.com/in/elangavi](https://linkedin.com/in/elangavi)
- **GitHub**: [github.com/Elangavi28](https://github.com/Elangavi28)
- **Location**: Chennai, Tamil Nadu, India (Open to local, relocation, and remote roles)
