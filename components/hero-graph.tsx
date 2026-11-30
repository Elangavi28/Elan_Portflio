"use client";

import * as React from "react";

interface Node {
  id: number;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  type: "agent" | "tool" | "eval" | "data";
  pulse: number;
}

interface Packet {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
}

export function HeroGraph() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      ctx.scale(dpr, dpr);
    };

    setSize();
    window.addEventListener("resize", setSize);

    const labels = [
      { text: "LangGraph", type: "agent" },
      { text: "FastMCP", type: "tool" },
      { text: "ChromaDB", type: "data" },
      { text: "Qwen2.5", type: "agent" },
      { text: "RAG Router", type: "agent" },
      { text: "Citation Eval", type: "eval" },
      { text: "Audit Gate", type: "eval" },
      { text: "CrewAI Mgr", type: "agent" },
      { text: "PostgreSQL", type: "data" },
      { text: "Groq LLM", type: "agent" },
    ];

    const width = canvas.width;
    const height = canvas.height;

    const nodes: Node[] = labels.map((item, idx) => ({
      id: idx,
      label: item.text,
      x: Math.random() * (width - 160) + 80,
      y: Math.random() * (height - 140) + 70,
      vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.45,
      vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.45,
      radius: item.type === "agent" ? 6 : 4.5,
      type: item.type as Node["type"],
      pulse: Math.random() * Math.PI,
    }));

    // Packets moving along connections
    const packets: Packet[] = [];
    for (let i = 0; i < 6; i++) {
      packets.push({
        fromNode: Math.floor(Math.random() * nodes.length),
        toNode: Math.floor(Math.random() * nodes.length),
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.004,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update positions
      if (!prefersReducedMotion) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          n.pulse += 0.03;

          if (n.x < 50 || n.x > width - 50) n.vx *= -1;
          if (n.y < 50 || n.y > height - 50) n.vy *= -1;
        });
      }

      // Draw connections
      const maxDist = 200;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }

      // Draw packets on connections
      if (!prefersReducedMotion) {
        packets.forEach((p) => {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            p.fromNode = Math.floor(Math.random() * nodes.length);
            p.toNode = Math.floor(Math.random() * nodes.length);
          }

          const n1 = nodes[p.fromNode];
          const n2 = nodes[p.toNode];
          if (n1 && n2) {
            const px = n1.x + (n2.x - n1.x) * p.progress;
            const py = n1.y + (n2.y - n1.y) * p.progress;

            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#06b6d4";
            ctx.shadowColor = "#06b6d4";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        });
      }

      // Draw nodes
      nodes.forEach((n) => {
        const pulseEffect = prefersReducedMotion
          ? 0
          : Math.sin(n.pulse) * 2;

        // Outer glow circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 6 + pulseEffect, 0, Math.PI * 2);
        ctx.fillStyle =
          n.type === "agent"
            ? "rgba(139, 92, 246, 0.12)"
            : "rgba(6, 182, 212, 0.1)";
        ctx.fill();

        // Node center
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.type === "agent" ? "#8b5cf6" : "#06b6d4";
        ctx.fill();

        // Label
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = "rgba(148, 163, 184, 0.75)";
        ctx.fillText(n.label, n.x + 10, n.y + 3);
      });

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", setSize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-60 w-full h-full"
      aria-hidden="true"
    />
  );
}
