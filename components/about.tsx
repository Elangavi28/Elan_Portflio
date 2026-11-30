import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn, SlideInLeft } from "@/components/motion";
import { CheckCircle2, ShieldAlert, Cpu, MapPin, Briefcase } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 border-b border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
              About Me
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Building AI systems you can actually trust in production.
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-surface-300 leading-relaxed font-sans">
            <FadeIn delay={0.1}>
              <p className="text-foreground font-medium">
                {siteConfig.bio}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 rounded-xl border border-surface-border bg-surface-card space-y-1.5">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <MapPin className="w-4 h-4 text-accent-cyan" />
                    Location
                  </div>
                  <div className="text-surface-300">{siteConfig.location}</div>
                  <div className="text-[11px] text-accent-violet">Open to Relocation & Remote</div>
                </div>

                <div className="p-4 rounded-xl border border-surface-border bg-surface-card space-y-1.5">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <Briefcase className="w-4 h-4 text-accent-violet" />
                    Recent Experience
                  </div>
                  <div className="text-surface-300">Python Developer Intern</div>
                  <div className="text-[11px] text-accent-cyan">Annular Technologies · AWS & FastAPI</div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Core Architectural Tenets Card */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.25}>
              <div className="p-6 rounded-2xl border border-surface-border bg-surface-card space-y-5">
                <div className="text-xs font-mono uppercase tracking-wider text-accent-cyan font-semibold flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Engineering Principles
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-violet shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Zero-Uncited Claims</h4>
                      <p className="text-xs text-surface-300 mt-0.5">
                        Every RAG output must link back to verifiable source documents with line-level CV citations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Validated Agent Action Gates</h4>
                      <p className="text-xs text-surface-300 mt-0.5">
                        Agents cannot hallucinate database states; all mutations execute through strictly validated FastMCP tools.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Auditable & Explainable</h4>
                      <p className="text-xs text-surface-300 mt-0.5">
                        Human-in-the-loop review dashboards with override logs for high-stakes screening and transactions.
                      </p>
                    </div>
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
