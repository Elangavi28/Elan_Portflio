import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { ChatWidget } from "@/components/chat-widget";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080c15" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://elangavi-portfolio.vercel.app"),
  title: "Elangavi Sendurpandi — AI Developer",
  description: "AI Developer specializing in LLMs, RAG & Agents. Building AI systems that are grounded, auditable, and production-ready with LangGraph, CrewAI, FastMCP, FastAPI, and PostgreSQL.",
  keywords: [
    "Elangavi Sendurpandi",
    "AI Developer",
    "AI Engineer",
    "LLM Developer",
    "RAG",
    "Multi-Agent Systems",
    "LangGraph",
    "CrewAI",
    "MCP",
    "FastMCP",
    "FastAPI",
    "Chennai",
    "Python Developer",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  authors: [{ name: siteConfig.name, url: siteConfig.socials.github }],
  creator: siteConfig.name,
  openGraph: {
    title: "Elangavi Sendurpandi — AI Developer",
    description: "I build AI systems that are grounded, auditable and production-ready.",
    url: "https://elangavi-portfolio.vercel.app",
    siteName: "Elangavi Sendurpandi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elangavi Sendurpandi — AI Developer",
    description: "I build AI systems that are grounded, auditable and production-ready.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen selection:bg-accent-violet/30 selection:text-white relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
