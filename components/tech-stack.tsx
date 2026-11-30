import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn, StaggerItem } from "@/components/motion";
import { Bot, Code2, Server, Database, Cloud } from "lucide-react";

export function TechStack() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Generative AI":
        return <Bot className="w-4 h-4 text-accent-violet" />;
      case "Languages":
        return <Code2 className="w-4 h-4 text-accent-cyan" />;
      case "Backend":
        return <Server className="w-4 h-4 text-emerald-400" />;
      case "Databases":
        return <Database className="w-4 h-4 text-purple-400" />;
      case "Cloud & Tools":
        return <Cloud className="w-4 h-4 text-sky-400" />;
      default:
        return <Code2 className="w-4 h-4 text-accent-violet" />;
    }
  };

  return (
    <section id="tech-stack" className="py-20 border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet mb-4">
              Technical Skills
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Engineered with modern AI frameworks and production backends.
            </h2>
            <p className="mt-3 text-base text-surface-300">
              A battle-tested stack spanning multi-agent orchestration, local & cloud inference, relational & vector data stores, and containerized deployment.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.techStack.map((group, idx) => (
            <StaggerItem key={group.category} index={idx}>
              <div className="p-6 rounded-2xl border border-surface-border bg-surface-card hover:border-accent-violet/30 transition-all duration-200 flex flex-col justify-between h-full group">
                <div>
                  <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-surface-border">
                    <div className="p-2 rounded-lg bg-surface-100 border border-surface-border group-hover:border-accent-violet/40 transition-colors">
                      {getCategoryIcon(group.category)}
                    </div>
                    <h3 className="font-mono text-sm font-bold text-foreground">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-100/70 border border-surface-border text-surface-300 hover:text-foreground hover:border-accent-violet/40 hover:bg-surface-100 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}
