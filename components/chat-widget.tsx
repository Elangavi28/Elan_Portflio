"use client";

import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { Sparkles, MessageSquare, X, Send, Bot, User, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RobotMascot } from "@/components/mascot/robot-mascot";
import { SpeechBubble } from "@/components/mascot/speech-bubble";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I am Elangavi's Portfolio AI Assistant. Ask me about his multi-agent systems, local RAG pipelines, FastAPI backends, or availability for AI roles.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-chat-widget", handleOpenEvent);
    return () => window.removeEventListener("open-chat-widget", handleOpenEvent);
  }, []);

  React.useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMessage: Message = { role: "user", content: query };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-4),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to connect to AI server");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullContent += chunk;

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: fullContent,
          };
          return updated;
        });
      }
    } catch (err: any) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry, I had trouble reaching the AI server. Please try again or reach out directly at imelangavi28@gmail.com.",
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Mascot Trigger Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="flex flex-col items-end sm:flex-row sm:items-start gap-2 sm:gap-2.5 pointer-events-auto"
            >
              {/* Popup on Left Side near Head */}
              <SpeechBubble
                onOpenChat={() => setIsOpen(true)}
                position="left"
                message="Hey! I'm here. Let's chat!"
                className="mt-1 sm:mt-1.5"
              />

              {/* Mascot on Right */}
              <RobotMascot
                onClick={() => setIsOpen(true)}
                className="w-20 h-22 sm:w-24 sm:h-26 cursor-pointer shrink-0"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] rounded-2xl border border-surface-border bg-background/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          {/* Modal Header */}
          <div className="px-4 py-3.5 border-b border-surface-border bg-surface-card flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-100 border border-surface-border flex items-center justify-center text-accent-violet">
                <Bot className="w-4 h-4 text-accent-cyan" />
              </div>
              <div>
                <div className="text-xs font-bold font-mono text-foreground flex items-center gap-1.5">
                  Elangavi&apos;s Portfolio AI
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono text-surface-300">
                  Grounded · Groq & FastAPI
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() =>
                  setMessages([
                    {
                      role: "assistant",
                      content:
                        "Hello! I am Elangavi's Portfolio AI Assistant. Ask me about his multi-agent systems, local RAG pipelines, FastAPI backends, or availability for AI roles.",
                    },
                  ])
                }
                className="p-1.5 rounded-lg text-surface-300 hover:text-foreground hover:bg-surface-100 transition-colors"
                title="Clear chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-surface-300 hover:text-foreground hover:bg-surface-100 transition-colors"
                title="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                {m.role === "assistant" && (
                  <div className="w-6 h-6 rounded-md bg-surface-100 border border-surface-border flex items-center justify-center text-accent-cyan shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3 leading-relaxed whitespace-pre-wrap ${m.role === "user"
                    ? "bg-accent-violet text-white rounded-tr-none font-medium"
                    : "bg-surface-card border border-surface-border text-foreground rounded-tl-none"
                    }`}
                >
                  {m.content ? (
                    m.content
                  ) : (
                    <span className="inline-flex gap-1 items-center text-accent-cyan animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animation-delay-200" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animation-delay-400" />
                    </span>
                  )}
                </div>

                {m.role === "user" && (
                  <div className="w-6 h-6 rounded-md bg-accent-violet/20 border border-accent/20 flex items-center justify-center text-accent-violet shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className="px-3 py-2 border-t border-surface-border/60 bg-surface-50/50">
            <div className="text-[10px] font-mono text-surface-300 mb-1.5">
              Quick Questions:
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {siteConfig.suggestedQuestions.slice(0, 3).map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-surface-card hover:bg-surface-100 border border-surface-border text-surface-300 hover:text-foreground whitespace-nowrap transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-surface-border bg-surface-card flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Elangavi..."
              disabled={loading}
              className="flex-1 bg-surface-100 border border-surface-border rounded-xl px-3 py-2 text-xs text-foreground placeholder:text-surface-300 focus:outline-none focus:border-accent-violet/60 font-sans"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 rounded-xl bg-accent-violet text-white hover:bg-accent-hover disabled:opacity-50 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
