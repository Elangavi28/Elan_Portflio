import Link from "next/link";
import { ArrowLeft, Bot } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-surface-100 border border-surface-border flex items-center justify-center text-accent-violet">
        <Bot className="w-8 h-8 text-accent-cyan" />
      </div>

      <div className="space-y-2">
        <div className="text-xs font-mono text-accent-violet tracking-wider uppercase font-semibold">
          404 // Page Not Found
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-sans">
          Route Not Located
        </h1>
        <p className="text-sm text-surface-300 font-sans max-w-md">
          The requested path does not exist in Elangavi&apos;s portfolio. Return to the homepage to explore projects, tech stack, and background.
        </p>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-accent-violet text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent-violet/20"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Homepage
      </Link>
    </div>
  );
}
