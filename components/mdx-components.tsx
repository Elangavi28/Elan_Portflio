import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mermaid } from "@/components/mermaid";
import { AlertCircle, CheckCircle, Info, ExternalLink, Play, Image as ImageIcon } from "lucide-react";

interface DemoMediaProps {
  type?: "gif" | "screenshot" | "video";
  src?: string;
  alt: string;
  caption?: string;
}

export function DemoMedia({ type = "screenshot", src, alt, caption }: DemoMediaProps) {
  const isVideo =
    type === "video" ||
    (src && (src.endsWith(".mp4") || src.endsWith(".webm") || src.includes("youtube.com") || src.includes("loom.com")));

  return (
    <div className="my-8 rounded-2xl border border-surface-border bg-surface-card overflow-hidden shadow-lg group">
      <div className="px-4 py-2.5 border-b border-surface-border flex items-center justify-between text-xs font-mono text-surface-300 bg-surface-100/50">
        <div className="flex items-center gap-2">
          {isVideo ? (
            <span className="flex items-center gap-1 text-accent-cyan font-semibold">
              <Play className="w-3.5 h-3.5 fill-current" /> Interactive Demo Video
            </span>
          ) : type === "gif" ? (
            <span className="flex items-center gap-1 text-accent-cyan font-semibold">
              <Play className="w-3.5 h-3.5 fill-current" /> Interactive Demo GIF
            </span>
          ) : (
            <span className="flex items-center gap-1 text-accent-violet font-semibold">
              <ImageIcon className="w-3.5 h-3.5" /> Dashboard Screenshot
            </span>
          )}
        </div>
        <span className="text-[11px] uppercase tracking-wider">{isVideo ? "video" : type}</span>
      </div>

      <div className="relative aspect-[1024/470] w-full bg-[#0a0f1d] overflow-hidden flex items-center justify-center">
        {src ? (
          isVideo ? (
            src.includes("youtube.com") || src.includes("loom.com") ? (
              <iframe
                src={src}
                title={alt}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={src}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain object-center"
              />
            )
          ) : (
            <Image
              src={src}
              alt={alt}
              fill
              className="object-contain object-center"
              sizes="(max-width: 1024px) 100vw, 850px"
              unoptimized={src.endsWith(".gif")}
            />
          )
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-surface-200 border border-surface-border flex items-center justify-center text-accent-cyan">
              {type === "video" || type === "gif" ? <Play className="w-6 h-6" /> : <ImageIcon className="w-6 h-6" />}
            </div>
            <p className="text-sm font-mono text-foreground font-semibold">{alt}</p>
            <p className="text-xs font-mono text-surface-300 max-w-md">
              [Place your .mp4, .webm, or .gif in <code>public/videos/</code> or <code>public/images/projects/</code> and set <code>src=&quot;...&quot;</code> in the MDX file]
            </p>
          </div>
        )}
      </div>

      {caption && (
        <div className="px-4 py-2.5 bg-surface-card border-t border-surface-border text-xs font-mono text-surface-300">
          {caption}
        </div>
      )}
    </div>
  );
}

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "success" | "warning";
  title?: string;
  children: React.ReactNode;
}) {
  const getStyle = () => {
    switch (type) {
      case "warning":
        return {
          border: "border-amber-500/30",
          bg: "bg-amber-950/20",
          text: "text-amber-200",
          icon: <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />,
        };
      case "success":
        return {
          border: "border-emerald-500/30",
          bg: "bg-emerald-950/20",
          text: "text-emerald-200",
          icon: <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />,
        };
      default:
        return {
          border: "border-accent-violet/30",
          bg: "bg-accent-violet/10",
          text: "text-violet-200",
          icon: <Info className="w-4 h-4 text-accent-cyan mt-0.5 shrink-0" />,
        };
    }
  };

  const style = getStyle();

  return (
    <div className={`my-6 p-4 rounded-xl border ${style.border} ${style.bg} flex items-start gap-3`}>
      {style.icon}
      <div className="text-sm font-sans space-y-1">
        {title && <div className="font-semibold font-mono text-foreground">{title}</div>}
        <div className={`${style.text} leading-relaxed [&>p]:m-0`}>{children}</div>
      </div>
    </div>
  );
}

export function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="p-4 rounded-xl border border-surface-border bg-surface-card font-mono space-y-1">
      <div className="text-xs text-surface-300">{label}</div>
      <div className="text-2xl font-bold text-foreground font-sans">{value}</div>
      <div className="text-[11px] text-accent-cyan">{sub}</div>
    </div>
  );
}

export const mdxComponents = {
  Mermaid,
  DemoMedia,
  Callout,
  StatCard,
  h1: (props: any) => (
    <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mt-10 mb-6 font-sans" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mt-10 mb-4 border-b border-surface-border pb-2 font-sans" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="text-xl font-bold text-foreground mt-8 mb-3 font-sans" {...props} />
  ),
  p: (props: any) => (
    <p className="text-base sm:text-lg text-surface-300 leading-relaxed my-4 font-sans" {...props} />
  ),
  ul: (props: any) => (
    <ul className="space-y-2 my-4 list-disc list-inside text-surface-300 text-base" {...props} />
  ),
  ol: (props: any) => (
    <ol className="space-y-2 my-4 list-decimal list-inside text-surface-300 text-base" {...props} />
  ),
  li: (props: any) => <li className="leading-relaxed" {...props} />,
  code: (props: any) => (
    <code className="px-1.5 py-0.5 rounded bg-surface-100 font-mono text-xs text-accent-cyan" {...props} />
  ),
  pre: (props: any) => (
    <pre className="p-4 rounded-xl bg-surface-100 border border-surface-border font-mono text-xs overflow-x-auto my-6 text-foreground" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-accent-violet pl-4 italic text-surface-300 my-4" {...props} />
  ),
  a: ({ href, children, ...props }: any) => {
    const isInternal = href?.startsWith("/");
    if (isInternal) {
      return (
        <Link href={href} className="text-accent-violet hover:text-accent-hover underline underline-offset-4" {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-accent-cyan hover:underline underline-offset-4"
        {...props}
      >
        {children}
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    );
  },
};
