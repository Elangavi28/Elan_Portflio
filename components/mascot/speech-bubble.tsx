"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Sparkles } from "lucide-react";

interface SpeechBubbleProps {
  onOpenChat: () => void;
  message?: string;
  position?: "right" | "left";
  className?: string;
}

export function SpeechBubble({
  onOpenChat,
  message = "Hey! I'm here. Let's chat!",
  position = "right",
  className = "",
}: SpeechBubbleProps) {
  const [isVisible, setIsVisible] = React.useState(true);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    // Clear any legacy dismissed flag so text always appears on page visits
    try {
      sessionStorage.removeItem("portfolio_mascot_bubble_dismissed");
    } catch {
      // Ignore
    }
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.82, x: position === "right" ? -10 : 10, y: 0 }
          }
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.82, x: position === "right" ? -10 : 10 }
          }
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 24,
            delay: 0.1,
          }}
          className={`relative z-20 select-none ${className}`}
        >
          {/* Main Bubble Card */}
          <div
            onClick={onOpenChat}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenChat();
              }
            }}
            aria-label={`Ask my AI: ${message}`}
            className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-surface-card/95 backdrop-blur-md border border-accent-cyan/40 shadow-[0_8px_24px_rgba(6,182,212,0.2)] hover:border-accent-cyan/80 hover:shadow-[0_10px_30px_rgba(139,92,246,0.3)] transition-all duration-200 cursor-pointer text-left"
          >
            {/* Subtle Gradient Glow Ring */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent-cyan/20 via-accent-violet/20 to-accent-cyan/20 opacity-0 group-hover:opacity-100 blur-[2px] transition-opacity duration-300 pointer-events-none" />

            {/* Pulsing Active Cyan Dot */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
            </span>

            {/* Speech Content */}
            <div className="pr-1 text-xs font-mono font-semibold text-foreground group-hover:text-accent-cyan transition-colors tracking-tight whitespace-nowrap">
              <span>{message}</span>
            </div>

            {/* Dismiss 'x' button */}
            <button
              onClick={handleDismiss}
              type="button"
              className="p-1 -mr-1 rounded-full text-surface-300 hover:text-foreground hover:bg-surface-100/80 transition-colors shrink-0 focus:outline-none focus:ring-1 focus:ring-accent-cyan"
              aria-label="Dismiss greeting"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Pointer / Tail Arrow pointing LEFT towards Robot when position="right" */}
            {position === "right" && (
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rotate-45 bg-surface-card border-l border-b border-accent-cyan/40 pointer-events-none" />
            )}

            {/* Pointer / Tail Arrow pointing RIGHT towards Robot when position="left" */}
            {position === "left" && (
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rotate-45 bg-surface-card border-r border-t border-accent-cyan/40 pointer-events-none" />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
