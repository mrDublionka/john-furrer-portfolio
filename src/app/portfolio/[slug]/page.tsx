import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

interface Project {
  slug: string;
  title: string;
  description: string;
  image?: string;
  challenge: string;
  approach: string;
  outcome: string;
  tech: string[];
  url: string;
  urlNote?: string;
  year: string;
}

function getProjects(): Project[] {
  const filePath = join(process.cwd(), "public", "data", "portfolio.json");
  return JSON.parse(readFileSync(filePath, "utf-8")).projects;
}

function imageExists(imagePath: string): boolean {
  return existsSync(join(process.cwd(), "public", imagePath));
}

/* SSG — generate all project pages at build time */
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

/* Dynamic metadata per project */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Ion Cojocari`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  const hasImage = project.image && imageExists(project.image);

  const shapeColors = ["bg-accent", "bg-accent-blue", "bg-accent-yellow"];
  const color = shapeColors[idx % 3];

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-surface/80 backdrop-blur-md z-50">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 py-3 sm:px-[34px] sm:py-[21px]">
          <Link
            href="/#portfolio"
            className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-primary flex items-center gap-[8px]"
          >
            <span className="text-muted">&larr;</span>
            <span className="hidden sm:inline">Ion Cojocari</span>
            <span className="sm:hidden">Back</span>
          </Link>
          <span className="text-[10px] sm:text-[11px] font-mono text-muted/50 uppercase tracking-wider">
            {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <div className="h-px bg-primary/10" />
      </nav>

      <main className="min-h-screen pt-[55px] sm:pt-[89px]">
        {/* ── Hero with background image ── */}
        <section className="relative px-5 sm:px-[89px] pt-[89px] pb-[55px] sm:pt-[110px] sm:pb-[89px] overflow-hidden min-h-[50vh] flex items-end">
          {/* Background image — faded, atmospheric */}
          {hasImage && (
            <div className="absolute inset-0">
              <Image
                src={project.image!}
                alt=""
                fill
                className="object-contain object-top"
                priority
              />
              {/* Gradient fade to surface at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/90 to-surface/30" />
            </div>
          )}

          {/* Sparse decorative shapes */}
          <div className={`absolute top-[55px] right-[10%] w-[89px] h-[89px] shape-circle ${color}/[0.06]`} />
          <div className={`absolute bottom-[34px] right-[25%] w-[34px] h-[34px] ${color}/10`} />

          <div className="max-w-[1200px] mx-auto relative z-10 w-full ">
            <div className="sm:h-[30vw] h-[20vw] max-h-[250px]" />
            {/* Eyebrow */}
            <div className="flex items-center gap-[13px] mb-[21px]">
              <span className={`w-[8px] h-[8px] ${idx % 3 === 0 ? "shape-circle" : idx % 3 === 2 ? "shape-triangle" : ""} ${color}`} />
              <span className="text-[11px] font-medium text-muted uppercase tracking-[0.2em]">
                {project.year}
              </span>
              <span className="w-[34px] h-px bg-primary/20" />
            </div>

            <h1 className="type-hero font-bold text-primary max-w-[800px]">
              {project.title}
            </h1>

            <p className="mt-[21px] text-base sm:text-lg text-muted max-w-[550px] leading-relaxed">
              {project.description}
            </p>

            {/* Tech tags */}
            <div className="mt-[34px] flex flex-wrap gap-[8px]">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-medium uppercase tracking-wider text-primary/50 border border-primary/10 px-[13px] py-[5px] bg-surface/60 backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-[89px]">
          <div className="flex items-center gap-[5px]">
            <div className={`w-[89px] h-[3px] ${color}`} />
            <div className="w-[55px] h-[3px] bg-primary/10" />
            <div className="w-[34px] h-[3px] bg-primary/[0.05]" />
          </div>
        </div>

        {/* ── Case Study ── */}
        <section className="px-5 sm:px-[89px] py-[55px] sm:py-[89px]">
          <div className="max-w-[1200px] mx-auto">
            {/* Case study sections in a golden-ratio single column */}
            <div className="max-w-[740px] space-y-[55px] sm:space-y-[89px]">

              {/* Challenge */}
              <div>
                <div className="flex items-center gap-[13px] mb-[21px]">
                  <span className="w-[8px] h-[8px] shape-circle bg-accent" />
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    The Challenge
                  </h2>
                </div>
                <p className="type-body text-primary/75 leading-[1.8]">
                  {project.challenge}
                </p>
              </div>

              {/* Approach */}
              <div>
                <div className="flex items-center gap-[13px] mb-[21px]">
                  <span className="w-[8px] h-[8px] bg-accent-blue" />
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    The Approach
                  </h2>
                </div>
                <p className="type-body text-primary/75 leading-[1.8]">
                  {project.approach}
                </p>
              </div>

              {/* Outcome */}
              <div>
                <div className="flex items-center gap-[13px] mb-[21px]">
                  <span className="w-[8px] h-[8px] shape-triangle bg-accent-yellow" />
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    The Outcome
                  </h2>
                </div>
                <p className="type-body text-primary/75 leading-[1.8]">
                  {project.outcome}
                </p>
              </div>

            </div>

            {/* Visit link */}
            {project.url !== "#" && (
              <div className="mt-[55px] max-w-[740px]">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[8px] text-sm font-medium text-accent hover:text-accent/70 transition-colors"
                >
                  <span className="w-[21px] h-[2px] bg-accent" />
                  Visit live project
                  <span>&rarr;</span>
                </a>
                {project.urlNote && (
                  <p className="mt-[8px] text-xs text-muted/60 italic">{project.urlNote}</p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ── Prev / Next ── */}
        <section className="border-t border-primary/10 px-5 sm:px-[89px]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 divide-x divide-primary/10">
            {prev ? (
              <Link
                href={`/portfolio/${prev.slug}`}
                className="group py-[34px] sm:py-[55px] pr-[21px] sm:pr-[34px]"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  &larr; Previous
                </span>
                <p className="mt-[8px] type-h3 font-semibold group-hover:text-accent transition-colors">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <div className="py-[55px]" />
            )}
            {next ? (
              <Link
                href={`/portfolio/${next.slug}`}
                className="group py-[34px] sm:py-[55px] pl-[21px] sm:pl-[34px] text-right"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Next &rarr;
                </span>
                <p className="mt-[8px] type-h3 font-semibold group-hover:text-accent transition-colors">
                  {next.title}
                </p>
              </Link>
            ) : (
              <div className="py-[55px]" />
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-[34px] px-5 sm:px-[55px] border-t border-primary/10">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-[13px]">
          <p className="text-xs text-muted uppercase tracking-[0.15em]">
            &copy; 2026 Ion Cojocari
          </p>
          <div className="flex items-center gap-[8px]">
            <div className="w-[8px] h-[8px] shape-circle bg-accent/40" />
            <div className="w-[8px] h-[8px] bg-accent-blue/30" />
            <div className="w-[8px] h-[8px] shape-triangle bg-accent-yellow/40" />
          </div>
        </div>
      </footer>
    </>
  );
}
