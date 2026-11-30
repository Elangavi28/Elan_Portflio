"use client";

import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { HeroGraph } from "@/components/hero-graph";
import { ArrowDown, FileDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden border-b border-surface-border">
      {/* Dynamic Agent Graph Background */}
      <HeroGraph />

      {/* Subtle radial spotlight overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 space-y-6">
        {/* Profile Avatar */}
        <div className="flex justify-center pt-2">
          <div className="relative group">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-accent-violet via-purple-500 to-accent-cyan opacity-80 blur-md group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-surface-border shadow-2xl bg-surface-card">
              <Image
                src={siteConfig.profileImage || "/images/profile.jpg"}
                alt={siteConfig.name}
                width={144}
                height={144}
                priority
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground font-sans">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent-violet via-purple-400 to-accent-cyan bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-mono text-accent-cyan font-medium max-w-3xl mx-auto">
            {siteConfig.role}
          </p>
        </div>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-accent-violet text-white hover:bg-accent-hover shadow-lg shadow-accent-violet/25 transition-all duration-200 flex items-center gap-2 group font-mono"
          >
            View Projects
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-surface-card hover:bg-surface-100 text-foreground border border-surface-border hover:border-accent-cyan/50 transition-all duration-200 flex items-center gap-2 font-mono"
          >
            <FileDown className="w-4 h-4 text-accent-cyan" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
