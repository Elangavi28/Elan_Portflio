"use client";

import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion";
import { Mail, Phone, Github, Linkedin, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Let&apos;s build grounded, production-grade AI together.
            </h2>
            <p className="mt-3 text-base text-surface-300">
              I am actively interviewing for AI Developer and AI Engineer roles. Reach out directly for project discussions, full-time opportunities, or architectural deep-dives.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Email Card */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.1}>
              <div className="p-8 rounded-2xl border border-surface-border bg-surface-card flex flex-col justify-between space-y-6 h-full">
                <div className="space-y-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-accent-cyan font-semibold">
                    Direct Communication
                  </div>
                  <h3 className="text-2xl font-bold text-foreground font-sans">
                    Have an AI Developer opening or an ambitious LLM project?
                  </h3>
                  <p className="text-sm text-surface-300 font-sans leading-relaxed">
                    Whether you need a high-precision RAG pipeline with line-level source citations or a multi-agent system guarded by FastMCP tools, I am ready to ship.
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="px-5 py-3 rounded-xl text-sm font-semibold font-mono bg-accent-violet text-white hover:bg-accent-hover transition-colors shadow-lg shadow-accent-violet/20 flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {siteConfig.email}
                  </a>

                  <button
                    onClick={copyEmail}
                    className="px-4 py-3 rounded-xl text-sm font-mono bg-surface-100 hover:bg-surface-200 text-foreground border border-surface-border transition-colors flex items-center gap-2"
                    title="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-surface-300" />
                        <span className="text-xs text-surface-300">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Social Profiles & Location */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <FadeIn delay={0.15}>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl border border-surface-border bg-surface-card hover:border-accent-cyan/40 transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface-100 text-[#0077b5]">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-surface-300">Connect on</div>
                    <div className="text-sm font-bold text-foreground font-sans">
                      LinkedIn
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-surface-300 group-hover:text-accent-cyan transition-colors" />
              </a>
            </FadeIn>

            <FadeIn delay={0.2}>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl border border-surface-border bg-surface-card hover:border-accent-violet/40 transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface-100 text-foreground">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-surface-300">Explore Repos</div>
                    <div className="text-sm font-bold text-foreground font-sans">
                      GitHub
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-surface-300 group-hover:text-accent-violet transition-colors" />
              </a>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div className="p-5 rounded-2xl border border-surface-border bg-surface-card flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-surface-100 text-accent-cyan">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-surface-300">Based in</div>
                  <div className="text-sm font-bold text-foreground font-sans">
                    {siteConfig.location}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
