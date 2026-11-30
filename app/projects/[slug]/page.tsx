import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx-components";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ArrowLeft, Github, ExternalLink, Calendar, Layers } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: {
    slug: string;
  };
}

const projectsDirectory = path.join(process.cwd(), "content", "projects");

export const dynamicParams = false;

export async function generateStaticParams() {
  if (!fs.existsSync(projectsDirectory)) return [];
  const files = fs.readdirSync(projectsDirectory);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(/\.mdx$/, ""),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const filePath = path.join(projectsDirectory, `${params.slug}.mdx`);
  if (!fs.existsSync(filePath)) return {};

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(fileContent);

  return {
    title: `${data.title} — Elangavi Sendurpandi`,
    description: data.subtitle || data.cardLine,
    openGraph: {
      title: `${data.title} — Case Study`,
      description: data.subtitle,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const filePath = path.join(projectsDirectory, `${params.slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-mono text-surface-300 hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Projects
            </Link>
          </div>

          {/* Case Study Header */}
          <header className="space-y-4 pb-8 border-b border-surface-border">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-accent-muted border border-accent/20 text-accent-violet">
              <Layers className="w-3.5 h-3.5 text-accent-cyan" />
              Deep-Dive Case Study
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-sans">
              {data.title}
            </h1>

            <p className="text-lg sm:text-xl text-surface-300 font-sans leading-relaxed">
              {data.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {data.stack?.map((tech: string) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-100 border border-surface-border text-surface-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-surface-border/60">
              {data.liveUrl && (
                <a
                  href={data.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-accent-violet text-white hover:bg-accent-hover transition-colors shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo Documentation
                </a>
              )}

              {data.repoUrl && (
                <a
                  href={data.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-surface-300 hover:text-foreground bg-surface-card hover:bg-surface-100 border border-surface-border transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub Repository
                </a>
              )}
            </div>
          </header>

          {/* Case Study MDX Content */}
          <div className="pt-8">
            <MDXRemote source={content} components={mdxComponents} />
          </div>

          {/* Bottom Back Button */}
          <div className="mt-16 pt-8 border-t border-surface-border flex justify-between items-center">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-surface-card hover:bg-surface-100 border border-surface-border text-surface-300 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Projects
            </Link>

            <a
              href="#top"
              className="text-xs font-mono text-accent-cyan hover:underline"
            >
              Back to Top ↑
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
