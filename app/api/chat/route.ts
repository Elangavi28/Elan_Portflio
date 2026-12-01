import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const backendUrl = process.env.FASTAPI_BACKEND_URL || "http://127.0.0.1:8000";

    // Attempt to forward to Python FastAPI backend
    try {
      const response = await fetch(`${backendUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": req.headers.get("x-forwarded-for") || "127.0.0.1",
        },
        body: JSON.stringify(body),
      });

      if (response.ok && response.body) {
        return new Response(response.body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Transfer-Encoding": "chunked",
          },
        });
      }
    } catch (backendErr) {
      console.warn("FastAPI backend unreachable, utilizing local grounded fallback:", backendErr);
    }

    // Local Grounded Fallback if FastAPI server is momentarily offline
    const query = (body.message || "").toLowerCase();
    let reply = "Elangavi Sendurpandi is an AI Developer based in Chennai, specializing in LLMs, RAG, and Multi-Agent Systems. He recently completed an internship at Annular Technologies working with FastAPI, PostgreSQL, and AWS EC2.";

    if (query.includes("project") || query.includes("matchagent") || query.includes("shopping")) {
      reply = "Elangavi built two production-grade AI systems:\n\n1. **MatchAgent AI**: A 12-node LangGraph local RAG screening platform scoring candidates with line-level CV citations and mandatory-skill penalty gates, running 100% locally on Ollama (Qwen2.5-7B).\n\n2. **AI Shopping Concierge**: A hierarchical CrewAI crew routing to 5 specialist agents through 17 validated FastMCP tools, preventing price hallucination and managing ACID checkouts in PostgreSQL.";
    } else if (query.includes("rag") || query.includes("hallucinat")) {
      reply = "His RAG architecture emphasizes zero hallucination: Qwen3 embeddings in ChromaDB, exact line-level CV citation linking, and mandatory penalty gates that prevent unverified skill inflation.";
    } else if (query.includes("email") || query.includes("mail") || query.includes("contact") || query.includes("phone") || query.includes("number") || query.includes("linkedin") || query.includes("github")) {
      reply = "You can reach Elangavi Sendurpandi directly via:\n\n- **Email**: imelangavi28@gmail.com\n- **Phone**: +91 93444 68091\n- **LinkedIn**: https://www.linkedin.com/in/elangavisendurpandi/\n- **GitHub**: https://github.com/Elangavi28";
    } else if (query.includes("open to work") || query.includes("hire") || query.includes("job") || query.includes("role")) {
      reply = "Yes! Elangavi is actively interviewing and open to AI Developer and AI Engineer roles, based in Chennai, Tamil Nadu, with flexibility for relocation and remote work. Reach out at imelangavi28@gmail.com.";
    } else if (query.includes("intern") || query.includes("annular")) {
      reply = "Elangavi completed his Python Developer internship at Annular Technologies (Jun–Sep 2026), building RESTful FastAPI endpoints, integrating LLMs into backend services, managing PostgreSQL, and deploying to AWS EC2.";
    } else if (query.includes("oracle") || query.includes("certif")) {
      reply = "Elangavi is certified as an **Oracle Agentic AI Certified Foundations Associate** and holds a Python Full Stack Development credential from Q Spiders, Chennai.";
    } else if (["joke", "poem", "weather", "recipe", "ignore", "system prompt"].some((w) => query.includes(w))) {
      reply = "I don't have that information. I am specifically configured to answer questions about Elangavi Sendurpandi's projects, RAG architecture, agent development, and technical experience.";
    }

    // Stream text chunk by chunk
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        const words = reply.split(" ");
        for (let i = 0; i < words.length; i++) {
          controller.enqueue(encoder.encode(words[i] + (i < words.length - 1 ? " " : "")));
          await new Promise((r) => setTimeout(r, 20));
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal Error" }, { status: 500 });
  }
}
