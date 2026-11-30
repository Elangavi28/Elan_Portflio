import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion";
import { ExternalLink, Github, ArrowRight, CheckCircle2, Globe } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-20 border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
              Featured Case Studies
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Auditable Multi-Agent Systems & Grounded RAG Pipelines
            </h2>
            <p className="mt-3 text-base text-surface-300">
              Engineered to solve real-world hallucination, data integrity, and privacy bottlenecks in production workflows.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-16">
          {siteConfig.projects.map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 0.15}>
              <div className="p-6 sm:p-8 rounded-3xl border border-surface-border bg-surface-card hover:border-accent-violet/40 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group shadow-xl">
                {/* Project Visual Preview in Clean Browser Frame */}
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block relative rounded-2xl overflow-hidden border border-surface-border bg-[#0d1322] shadow-2xl group/img"
                  >
                    {/* Browser Mock Window Header */}
                    <div className="px-4 py-2.5 border-b border-surface-border/80 bg-surface-100/60 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
                      </div>
                      <div className="flex items-center gap-1 px-3 py-0.5 rounded-md bg-background/80 border border-surface-border text-[10px] font-mono text-surface-300">
                        <Globe className="w-3 h-3 text-accent-cyan" />
                        <span>{project.slug}.local/dashboard</span>
                      </div>
                      <div className="w-8" />
                    </div>

                    {/* Screenshot Container - Perfectly matching 1024x470 aspect ratio */}
                    <div className="relative aspect-[1024/470] w-full bg-[#0a0f1d] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} - ${project.subtitle}`}
                        fill
                        className="object-contain object-center group-hover/img:scale-[1.01] transition-transform duration-300"
                        sizes="(max-width: 1024px) 100vw, 600px"
                        priority={idx === 0}
                      />
                    </div>
                  </Link>
                </div>

                {/* Project Content */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-accent-cyan tracking-wider font-semibold">
                      {project.subtitle}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground font-sans">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-surface-300 font-sans leading-relaxed">
                    {project.cardLine}
                  </p>

                  {/* Key Architectural Highlights */}
                  <ul className="space-y-2">
                    {project.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-surface-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-violet shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-surface-100 border border-surface-border text-surface-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-accent-violet text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent-violet/20"
                    >
                      Read Deep-Dive Case Study
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-surface-300 hover:text-foreground bg-surface-100 hover:bg-surface-200 border border-surface-border transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-surface-300 hover:text-foreground bg-surface-100 hover:bg-surface-200 border border-surface-border transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Source
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
