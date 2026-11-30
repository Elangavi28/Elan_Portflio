"use client";

import * as React from "react";
import mermaid from "mermaid";
import { useTheme } from "next-themes";

interface MermaidProps {
  chart: string;
  caption?: string;
}

export function Mermaid({ chart, caption }: MermaidProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);
  const { resolvedTheme } = useTheme();

  React.useEffect(() => {
    let isMounted = true;
    const isDark = resolvedTheme === "dark";

    try {
      mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? "dark" : "default",
        themeVariables: {
          darkMode: isDark,
          primaryColor: "#8b5cf6",
          primaryTextColor: "#ffffff",
          primaryBorderColor: "#7c3aed",
          lineColor: "#06b6d4",
          secondaryColor: "#0f172a",
          tertiaryColor: "#1e293b",
          fontFamily: "Inter, sans-serif",
        },
        securityLevel: "loose",
        flowchart: {
          htmlLabels: true,
          curve: "basis",
        },
      });

      const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;

      mermaid
        .render(uniqueId, chart)
        .then(({ svg }) => {
          if (isMounted) {
            setSvgContent(svg);
            setError(null);
          }
        })
        .catch((err) => {
          console.error("Mermaid render error:", err);
          if (isMounted) {
            setError("Could not render diagram.");
          }
        });
    } catch (err) {
      if (isMounted) setError("Mermaid initialization failed.");
    }

    return () => {
      isMounted = false;
    };
  }, [chart, resolvedTheme]);

  return (
    <div className="my-8 rounded-2xl border border-surface-border bg-surface-card p-4 sm:p-6 shadow-xl overflow-hidden">
      <div className="text-xs font-mono text-accent-cyan uppercase tracking-wider mb-3 flex items-center justify-between border-b border-surface-border pb-2">
        <span>Architecture Flowchart</span>
        <span className="text-[11px] text-surface-300">Mermaid.js</span>
      </div>

      {error ? (
        <div className="p-4 rounded-xl bg-red-950/30 border border-red-800/40 text-red-300 text-xs font-mono">
          {error}
        </div>
      ) : svgContent ? (
        <div
          ref={containerRef}
          className="flex justify-center items-center overflow-x-auto py-2 [&>svg]:max-w-full [&>svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : (
        <div className="h-48 flex items-center justify-center text-xs font-mono text-surface-300 animate-pulse">
          Rendering architecture diagram...
        </div>
      )}

      {caption && (
        <p className="mt-3 text-xs text-center font-mono text-surface-300">
          Fig: {caption}
        </p>
      )}
    </div>
  );
}
