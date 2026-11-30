import * as React from "react";
import { siteConfig } from "@/lib/site-config";
import { Terminal, ArrowUp, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background">
      {/* Closing Quote Above Footer */}
      <div className="py-8 border-b border-surface-border/60 bg-gradient-to-b from-transparent to-surface-card/20 text-center px-4">
        <p className="font-mono text-xs sm:text-sm text-surface-300 italic tracking-wider">
          &ldquo;AI is just a tool; we decide how to use it.&rdquo;
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-surface-100 border border-surface-border flex items-center justify-center text-accent-violet">
              <Terminal className="w-4 h-4 text-accent-cyan" />
            </div>
            <span className="font-mono text-xs text-surface-300">
              {siteConfig.name} · {siteConfig.role}
            </span>
          </div>

          {siteConfig.phone && (
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-card hover:bg-surface-100 border border-surface-border text-xs font-mono text-surface-300 hover:text-accent-cyan transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-accent-cyan" />
              <span>{siteConfig.phone}</span>
            </a>
          )}

          <a
            href="#"
            className="p-2 rounded-lg bg-surface-card border border-surface-border hover:bg-surface-100 text-surface-300 hover:text-foreground transition-colors"
            title="Scroll to top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
