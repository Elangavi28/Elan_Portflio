"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 flex flex-row-reverse md:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-14">
        {/* Left Side on Desktop / Right Side in DOM: Headline & Actions */}
        <div className="text-left space-y-4 sm:space-y-6 flex-1 min-w-0">
          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground font-sans">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-accent-violet via-purple-400 to-accent-cyan bg-clip-text text-transparent">
                {siteConfig.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-mono text-accent-cyan font-medium max-w-2xl">
              {siteConfig.role}
            </p>
          </div>

          {/* Primary Call to Action Buttons */}
          <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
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

        {/* Raw Animated Profile Image (Right Side) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="shrink-0"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={siteConfig.profileImage || "/images/profile.png"}
              alt={siteConfig.name}
              width={360}
              height={420}
              priority
              className="w-32 sm:w-48 md:w-80 lg:w-96 h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
