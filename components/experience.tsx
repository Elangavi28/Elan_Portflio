import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn, StaggerItem } from "@/components/motion";
import { Briefcase, GraduationCap, Award, ExternalLink, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
              Experience & Credentials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Professional Experience & Formal Certifications
            </h2>
            <p className="mt-3 text-base text-surface-300">
              Hands-on software development internship integrating LLMs into FastAPI backend architectures, supported by certified foundation in Agentic AI.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 pb-2 text-foreground font-mono text-sm font-semibold">
              <Briefcase className="w-4 h-4 text-accent-violet" />
              Work History
            </div>

            {siteConfig.experience.map((exp, idx) => (
              <FadeIn key={idx} delay={0.1}>
                <div className="relative pl-6 sm:pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-accent-violet before:to-transparent">
                  <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-accent-violet border-2 border-background ring-4 ring-accent-muted" />

                  <div className="p-6 rounded-2xl border border-surface-border bg-surface-card space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-foreground font-sans">
                          {exp.role}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-accent-cyan bg-surface-100 px-2.5 py-1 rounded-full">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-surface-300 font-mono">
                        <span className="text-foreground font-semibold">
                          {exp.company}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-surface-300" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {exp.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-surface-300 font-sans"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education */}
            <FadeIn delay={0.2}>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-foreground font-mono text-sm font-semibold">
                  <GraduationCap className="w-4 h-4 text-accent-cyan" />
                  Education
                </div>

                {siteConfig.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-surface-border bg-surface-card space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-sm text-foreground font-sans">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-accent-cyan">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-xs text-surface-300">{edu.institution}</div>
                    <div className="inline-block mt-1 px-2.5 py-0.5 rounded text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet">
                      CGPA: {edu.cgpa} / 10.0
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Certifications */}
            <FadeIn delay={0.3}>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-foreground font-mono text-sm font-semibold">
                  <Award className="w-4 h-4 text-purple-400" />
                  Verified Certifications
                </div>

                <div className="space-y-3">
                  {siteConfig.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl border border-surface-border bg-surface-card space-y-2 group hover:border-accent-violet/30 transition-all duration-200"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-foreground font-sans">
                          {cert.name}
                        </h4>
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-cyan hover:text-accent-violet p-1"
                            title="Verify badge on Oracle CertView"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <div className="text-xs text-surface-300 font-mono">
                        Issued by: {cert.issuer}
                      </div>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-accent-violet hover:underline pt-1"
                        >
                          Verify Credential Badge →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
