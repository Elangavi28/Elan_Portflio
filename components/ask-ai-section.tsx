"use client";

import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { Sparkles, Bot, CornerDownLeft, RefreshCw } from "lucide-react";

export function AskAiSection() {
  const [query, setQuery] = React.useState("");
  const [response, setResponse] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleAsk = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || loading) return;

    setQuery(q);
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Failed to stream answer");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        full += chunk;
        setResponse(full);
      }
    } catch (err) {
      setResponse(
        "Elangavi Sendurpandi is an AI Developer based in Chennai, specializing in LLMs, RAG, and Multi-Agent Systems. Contact him at imelangavi28@gmail.com."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ask-my-ai" className="py-20 border-b border-surface-border bg-surface-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
            AI Developer Interactive Query
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
            Ask My AI Assistant
          </h2>
          <p className="mt-3 text-base text-surface-300">
            Powered by Groq and FastAPI, grounded strictly in my verified engineering profile. Ask about my RAG pipeline, multi-agent tools, local inference, or role availability.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Suggested Prompts */}
          <div className="mb-4">
            <div className="text-xs font-mono text-surface-300 mb-2">
              Suggested Questions (Click to query):
            </div>
            <div className="flex flex-wrap gap-2">
              {siteConfig.suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAsk(q)}
                  disabled={loading}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-surface-card hover:bg-surface-100 text-surface-300 hover:text-foreground border border-surface-border transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Input Bar */}
          <div className="relative rounded-2xl border border-surface-border bg-surface-card p-2 shadow-xl focus-within:border-accent-violet/50 transition-colors">
            <div className="flex items-center gap-3 px-3 py-1">
              <Bot className="w-5 h-5 text-accent-violet shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.trim()) {
                    handleAsk(query);
                  }
                }}
                placeholder="Ask about his RAG pipeline, MCP tools, stack, or availability..."
                disabled={loading}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-surface-300 focus:outline-none font-sans"
              />
              <button
                onClick={() => query.trim() && handleAsk(query)}
                disabled={loading || !query.trim()}
                className="px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-accent-violet text-white hover:bg-accent-hover disabled:opacity-50 transition-colors flex items-center gap-1 shrink-0"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Streaming...</span>
                  </>
                ) : (
                  <>
                    <span>Ask</span>
                    <CornerDownLeft className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Response Container */}
          {response && (
            <div className="mt-4 p-6 rounded-2xl border border-accent-violet/30 bg-surface-card shadow-lg animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border text-xs font-mono text-accent-cyan font-semibold">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Grounded Knowledge Response
                </span>
                <span className="text-[11px] text-surface-300">FastAPI + Groq Stream</span>
              </div>
              <div className="text-sm text-surface-300 font-sans leading-relaxed whitespace-pre-wrap pt-3">
                {response}
                {loading && (
                  <span className="inline-block w-2 h-4 ml-1 bg-accent-cyan animate-pulse align-middle" />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
