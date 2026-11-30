"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RobotMascotProps {
  onClick?: () => void;
  className?: string;
}

export function RobotMascot({ onClick, className = "" }: RobotMascotProps) {
  const shouldReduceMotion = useReducedMotion();

  // Floating animation variants
  const floatAnimation = shouldReduceMotion
    ? {}
    : {
        y: [0, -7, 0],
        transition: {
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  // Shadow pulse synchronized with floating
  const shadowAnimation = shouldReduceMotion
    ? {}
    : {
        scale: [1, 0.85, 1],
        opacity: [0.35, 0.2, 0.35],
        transition: {
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  // Arm waving animation
  const waveAnimation = shouldReduceMotion
    ? {}
    : {
        rotate: [0, 18, -6, 20, -4, 16, 0],
        transition: {
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 2.8,
          ease: "easeInOut",
        },
      };

  // Eye blinking animation
  const blinkAnimation = shouldReduceMotion
    ? {}
    : {
        scaleY: [1, 1, 0.1, 1, 1],
        transition: {
          duration: 3.6,
          repeat: Infinity,
          times: [0, 0.88, 0.92, 0.96, 1],
        },
      };

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label="Ask Elangavi's AI Assistant"
      className={`relative cursor-pointer select-none group flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-full ${className}`}
    >
      {/* Soft Ambient Glow on Hover */}
      <div className="absolute inset-0 -m-3 rounded-full bg-accent-cyan/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Main Floating Robot Body */}
      <motion.div
        animate={floatAnimation}
        whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="relative z-10 w-full h-full flex items-center justify-center filter drop-shadow-[0_8px_16px_rgba(6,182,212,0.25)] group-hover:drop-shadow-[0_12px_24px_rgba(139,92,246,0.4)] transition-all duration-300"
      >
        <svg
          viewBox="0 0 120 130"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* White 3D Ceramic Chassis Gradients */}
            <radialGradient id="headShading" cx="40%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f1f5f9" />
              <stop offset="85%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            <radialGradient id="bodyShading" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>

            <linearGradient id="purpleRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.7" />
            </linearGradient>

            {/* Dark Glossy Visor Gradient */}
            <linearGradient id="visorBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0a0f1d" />
              <stop offset="50%" stopColor="#111827" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            {/* Visor Specular Highlight */}
            <linearGradient id="visorGlass" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Glowing Cyan Eye Gradient */}
            <radialGradient id="cyanEyeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="60%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>

            {/* Chest Arc Reactor Gradient */}
            <radialGradient id="chestCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a5f3fc" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="90%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#4c1d95" />
            </radialGradient>

            {/* Cyan Glow Filter */}
            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Soft Shadow */}
            <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* === ROBOT BODY / TORSO === */}
          <g filter="url(#softShadow)">
            {/* Neck Joint */}
            <rect x="52" y="66" width="16" height="8" rx="3" fill="#475569" />
            <rect x="55" y="68" width="10" height="4" rx="2" fill="#06b6d4" opacity="0.8" />

            {/* Torso Capsule */}
            <path
              d="M40 73 C40 68, 80 68, 80 73 L84 98 C84 105, 36 105, 36 98 Z"
              fill="url(#bodyShading)"
              stroke="url(#purpleRim)"
              strokeWidth="1.5"
            />

            {/* Torso Specular Curved Highlight */}
            <path
              d="M45 74 C50 71, 70 71, 75 74 C73 84, 47 84, 45 74 Z"
              fill="#ffffff"
              opacity="0.6"
            />

            {/* Chest Arc Power Core */}
            <circle cx="60" cy="86" r="6" fill="url(#chestCore)" filter="url(#glowFilter)" />
            <circle cx="60" cy="86" r="3.2" fill="#e0f2fe" />
            <circle cx="60" cy="86" r="7.5" stroke="#06b6d4" strokeWidth="1" strokeDasharray="2 2" opacity="0.8" />

            {/* Belly Accent Seam */}
            <path d="M48 97 Q60 100 72 97" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* === LEFT ARM (Resting / Stable) === */}
          <g>
            {/* Shoulder */}
            <circle cx="34" cy="78" r="5" fill="#64748b" />
            {/* Upper & Lower Arm */}
            <path
              d="M34 78 Q28 88 32 98"
              stroke="url(#bodyShading)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Hand / Pod */}
            <circle cx="32" cy="99" r="4.5" fill="#e2e8f0" stroke="#06b6d4" strokeWidth="1" />
          </g>

          {/* === RIGHT ARM (Animated Waving Hand) === */}
          <motion.g
            style={{ originX: "86px", originY: "78px" }}
            animate={waveAnimation}
          >
            {/* Shoulder Joint */}
            <circle cx="86" cy="78" r="5" fill="#64748b" />

            {/* Arm Waved Upwards */}
            <path
              d="M86 78 Q96 72 99 60"
              stroke="url(#bodyShading)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Glowing Cyan Bracelet Ring */}
            <ellipse cx="97" cy="65" rx="3.5" ry="2" fill="#06b6d4" filter="url(#glowFilter)" />

            {/* Friendly Rounded Hand with wave fingers */}
            <circle cx="99" cy="58" r="5" fill="#f8fafc" stroke="#8b5cf6" strokeWidth="1.2" />
            {/* Finger Pods */}
            <circle cx="96" cy="53" r="2" fill="#e2e8f0" />
            <circle cx="100" cy="51" r="2" fill="#e2e8f0" />
            <circle cx="104" cy="53" r="2" fill="#e2e8f0" />
          </motion.g>

          {/* === ROBOT HEAD === */}
          <g filter="url(#softShadow)">
            {/* Side Antennae / Ear Pods */}
            {/* Left Ear */}
            <g>
              <rect x="22" y="38" width="6" height="18" rx="3" fill="#64748b" />
              <circle cx="24" cy="47" r="4" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" />
              <circle cx="24" cy="47" r="2" fill="#06b6d4" filter="url(#glowFilter)" />
            </g>
            {/* Right Ear */}
            <g>
              <rect x="92" y="38" width="6" height="18" rx="3" fill="#64748b" />
              <circle cx="96" cy="47" r="4" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" />
              <circle cx="96" cy="47" r="2" fill="#06b6d4" filter="url(#glowFilter)" />
            </g>

            {/* Top Antenna Beacon */}
            <rect x="58.5" y="10" width="3" height="10" rx="1.5" fill="#64748b" />
            <circle cx="60" cy="8" r="4" fill="#06b6d4" filter="url(#glowFilter)" />
            <circle cx="60" cy="8" r="2" fill="#e0f2fe" />

            {/* Head Main Chassis */}
            <rect
              x="26"
              y="18"
              width="68"
              height="50"
              rx="24"
              fill="url(#headShading)"
              stroke="url(#purpleRim)"
              strokeWidth="1.8"
            />

            {/* Head Glossy 3D Highlight Crown */}
            <path
              d="M36 21 C44 19, 76 19, 84 21 C76 26, 44 26, 36 21 Z"
              fill="#ffffff"
              opacity="0.8"
            />

            {/* Visor Surrounding Rim */}
            <rect
              x="32"
              y="26"
              width="56"
              height="34"
              rx="16"
              fill="#0b0f19"
              stroke="#334155"
              strokeWidth="1.5"
            />

            {/* Visor Glass Screen */}
            <rect
              x="34"
              y="28"
              width="52"
              height="30"
              rx="14"
              fill="url(#visorBg)"
            />

            {/* Visor Diagonal Glass Sheen */}
            <path
              d="M34 38 L54 28 L64 28 L38 48 Q35 44 34 38 Z"
              fill="url(#visorGlass)"
            />

            {/* Cute Glowing Cyan Pill Eyes with Animated Blink */}
            <motion.g
              style={{ originY: "43px" }}
              animate={blinkAnimation}
            >
              {/* Left Eye */}
              <g filter="url(#glowFilter)">
                <rect
                  x="43"
                  y="36"
                  width="10"
                  height="14"
                  rx="5"
                  fill="url(#cyanEyeGlow)"
                />
                <circle cx="46" cy="39" r="2" fill="#ffffff" />
              </g>

              {/* Right Eye */}
              <g filter="url(#glowFilter)">
                <rect
                  x="67"
                  y="36"
                  width="10"
                  height="14"
                  rx="5"
                  fill="url(#cyanEyeGlow)"
                />
                <circle cx="70" cy="39" r="2" fill="#ffffff" />
              </g>

              {/* Soft Friendly Cheeks Blush */}
              <ellipse cx="42" cy="51" rx="3.5" ry="1.8" fill="#c084fc" opacity="0.4" filter="url(#glowFilter)" />
              <ellipse cx="78" cy="51" rx="3.5" ry="1.8" fill="#c084fc" opacity="0.4" filter="url(#glowFilter)" />
            </motion.g>

            {/* Friendly Smile Indicator */}
            <path
              d="M56 50 Q60 53 64 50"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        </svg>
      </motion.div>

      {/* Synchronized Ground Hover Shadow */}
      <motion.div
        animate={shadowAnimation}
        className="w-12 h-2.5 rounded-full bg-cyan-950/40 blur-[3px] mt-0.5"
      />
    </div>
  );
}
