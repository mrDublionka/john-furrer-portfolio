import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import LazyImage from "@/components/LazyImage";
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
  imageType?: "mobile" | "web";
  year: string;
}

let cachedProjects: Project[] | null = null;

function getProjects(): Project[] {
  if (cachedProjects) return cachedProjects;
  const filePath = join(process.cwd(), "public", "data", "portfolio.json");
  cachedProjects = JSON.parse(readFileSync(filePath, "utf-8")).projects;
  return cachedProjects!;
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

  const blurSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#e5e5e5"/></svg>`;
  const blurDataURL = `data:image/svg+xml;base64,${Buffer.from(blurSvg).toString("base64")}`;

  const shapeColors = ["bg-accent", "bg-accent-blue", "bg-accent-yellow"];
  const color = shapeColors[idx % 3];

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-surface/80 backdrop-blur-md z-50">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-[8px] py-3 sm:px-[20px] lg:px-[34px] sm:py-[21px]">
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
        <section className={`relative px-[8px] sm:px-[20px] lg:px-[89px] pt-[34px] sm:pt-[89px] lg:pt-[110px] pb-[34px] sm:pb-[55px] lg:pb-[89px] overflow-hidden flex ${project.imageType === "mobile" ? "lg:min-h-screen items-start" : "min-h-[50vh] items-end"} grid-golden`}>
          {/* Background image — faded, atmospheric */}
          {hasImage && project.imageType === "mobile" && (
            <div className="absolute inset-0 pointer-events-none hidden lg:block">
              <div className="max-w-[1200px] mx-auto relative h-full">

                {/* ═══ SOLID LINES FROM PHONE LEFT ═══ */}
                <div className="absolute top-[18%] right-[25%] w-[12%] h-[2px] bg-accent-blue/30" />
                <div className="absolute top-[42%] right-[25%] w-[15%] h-[2px] bg-accent-blue/15" />
                <div className="absolute top-[68%] right-[25%] w-[10%] h-[2px] bg-accent-blue/12" />

                {/* ═══ DASHED LINES FROM PHONE LEFT ═══ */}
                <div className="absolute top-[25%] right-[25%] w-[18%] border-t-2 border-dashed border-accent-blue/20" />
                <div className="absolute top-[55%] right-[25%] w-[12%] border-t-2 border-dashed border-accent-blue/15" />
                <div className="absolute top-[80%] right-[25%] w-[8%] border-t-2 border-dashed border-accent-blue/10" />

                {/* ═══ SOLID LINES FROM PHONE RIGHT ═══ */}
                <div className="absolute top-[22%] right-0 w-[8%] h-[2px] bg-accent-blue/30" />
                <div className="absolute top-[52%] right-0 w-[7%] h-[2px] bg-accent-blue/20" />

                {/* ═══ DASHED LINES FROM PHONE RIGHT ═══ */}
                <div className="absolute top-[35%] right-0 w-[6%] border-t-2 border-dashed border-accent-blue/20" />
                <div className="absolute top-[65%] right-0 w-[5%] border-t-2 border-dashed border-accent-blue/12" />
                <div className="absolute top-[78%] right-0 w-[6%] border-t-2 border-dashed border-accent-blue/10" />

                {/* ═══ VERTICAL SOLID ═══ */}
                <div className="absolute top-0 right-[12%] w-[2px] h-[13%] bg-accent-blue/25" />
                <div className="absolute top-0 right-[22%] w-[2px] h-[10%] bg-accent-blue/15" />
                <div className="absolute bottom-0 right-[13%] w-[2px] h-[16%] bg-accent-blue/20" />

                {/* ═══ VERTICAL DASHED ═══ */}
                <div className="absolute top-[2%] right-[17%] h-[8%] border-l-2 border-dashed border-accent-blue/18" />
                <div className="absolute bottom-[2%] right-[19%] h-[10%] border-l-2 border-dashed border-accent-blue/12" />
                <div className="absolute bottom-[2%] right-[24%] h-[6%] border-l-2 border-dashed border-accent-blue/10" />

                {/* ═══ CORNER BRACKETS ═══ */}
                <div className="absolute top-[10%] right-[24%] w-[55px] h-[3px] bg-accent-blue/50" />
                <div className="absolute top-[10%] right-[24%] w-[3px] h-[55px] bg-accent-blue/50" />
                <div className="absolute top-[10%] right-[7%] w-[55px] h-[3px] bg-accent-blue/40" />
                <div className="absolute top-[10%] right-[7%] w-[3px] h-[55px] bg-accent-blue/40" />
                <div className="absolute bottom-[16%] right-[24%] w-[55px] h-[3px] bg-accent-blue/35" />
                <div className="absolute bottom-[calc(16%+55px)] right-[24%] w-[3px] h-[55px] bg-accent-blue/35" />
                <div className="absolute bottom-[16%] right-[7%] w-[55px] h-[3px] bg-accent-blue/30" />
                <div className="absolute bottom-[calc(16%+55px)] right-[7%] w-[3px] h-[55px] bg-accent-blue/30" />

                {/* ═══ DASHED OUTER BRACKETS ═══ */}
                <div className="absolute top-[6%] right-[28%] w-[34px] border-t-2 border-dashed border-accent-blue/25" />
                <div className="absolute top-[6%] right-[28%] h-[34px] border-l-2 border-dashed border-accent-blue/25" />
                <div className="absolute top-[6%] right-[3%] w-[34px] border-t-2 border-dashed border-accent-blue/20" />
                <div className="absolute top-[6%] right-[3%] h-[34px] border-l-2 border-dashed border-accent-blue/20" />
                <div className="absolute bottom-[12%] right-[28%] w-[34px] border-t-2 border-dashed border-accent-blue/18" />
                <div className="absolute bottom-[calc(12%+34px)] right-[28%] h-[34px] border-l-2 border-dashed border-accent-blue/18" />
                <div className="absolute bottom-[12%] right-[3%] w-[34px] border-t-2 border-dashed border-accent-blue/15" />
                <div className="absolute bottom-[calc(12%+34px)] right-[3%] h-[34px] border-l-2 border-dashed border-accent-blue/15" />

                {/* ═══ CROSSHAIR ═══ */}
                <div className="absolute top-[50%] right-[10%] w-[110px] h-[2px] bg-accent-blue/20 -translate-y-1/2" />
                <div className="absolute top-[42%] right-[16%] w-[2px] h-[110px] bg-accent-blue/20" />
                <div className="absolute top-[50%] right-[16%] w-[18px] h-[18px] shape-circle border-2 border-accent-blue/30 -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute top-[50%] right-[16%] w-[34px] h-[34px] shape-circle border-2 border-dashed border-accent-blue/15 -translate-x-1/2 -translate-y-1/2" />

                {/* ═══ DIMENSION LABELS ═══ */}
                <div className="absolute top-[12%] right-[28%] h-[60%] border-l-2 border-dashed border-accent-blue/12" />
                <div className="absolute top-[12%] right-[27%] w-[13px] h-[2px] bg-accent-blue/30" />
                <div className="absolute top-[72%] right-[27%] w-[13px] h-[2px] bg-accent-blue/30" />
                <div className="absolute top-[40%] right-[30%] text-[9px] font-mono text-accent-blue/30 -rotate-90 origin-right">1100px</div>

                <div className="absolute top-[6%] right-[8%] w-[15%] border-t-2 border-dashed border-accent-blue/12" />
                <div className="absolute top-[5%] right-[8%] w-[2px] h-[13px] bg-accent-blue/30" />
                <div className="absolute top-[5%] right-[23%] w-[2px] h-[13px] bg-accent-blue/30" />
                <div className="absolute top-[3.5%] right-[13%] text-[9px] font-mono text-accent-blue/30">538px</div>

                {/* ═══ GOLDEN RATIO DASHED ═══ */}
                <div className="absolute top-[38.2%] right-[7%] w-[18%] border-t-2 border-dashed border-accent-blue/18" />
                <div className="absolute top-[61.8%] right-[7%] w-[18%] border-t-2 border-dashed border-accent-blue/15" />
                <div className="absolute top-[38.2%] right-[1%] text-[9px] font-mono text-accent-blue/30">φ</div>
                <div className="absolute top-[61.8%] right-[1%] text-[9px] font-mono text-accent-blue/30">φ</div>

                {/* ═══ DASHED DIAGONALS ═══ */}
                <div className="absolute top-[10%] right-[24%] w-[18%] border-t border-dashed border-accent-blue/10 origin-top-right rotate-[25deg]" />
                <div className="absolute bottom-[16%] right-[7%] w-[15%] border-t border-dashed border-accent-blue/8 origin-bottom-right -rotate-[20deg]" />

                {/* ═══ SHAPES ═══ */}
                <div className="absolute top-[18%] right-[37%] w-[13px] h-[13px] shape-circle bg-accent-blue/30" />
                <div className="absolute top-[25%] right-[43%] w-[8px] h-[8px] shape-circle border-2 border-accent-blue/25" />
                <div className="absolute top-[42%] right-[40%] w-[10px] h-[10px] shape-triangle bg-accent/25" />
                <div className="absolute top-[55%] right-[37%] w-[8px] h-[8px] shape-circle border-2 border-accent-blue/20" />
                <div className="absolute top-[68%] right-[35%] w-[10px] h-[10px] shape-triangle bg-accent-blue/20" />
                <div className="absolute top-[80%] right-[33%] w-[8px] h-[8px] shape-circle bg-accent/15" />
                <div className="absolute top-[22%] right-[2%] w-[10px] h-[10px] shape-circle bg-accent-blue/30" />
                <div className="absolute top-[35%] right-[1%] w-[8px] h-[8px] shape-circle border-2 border-accent-blue/20" />
                <div className="absolute top-[52%] right-[1%] w-[10px] h-[10px] bg-accent-blue/25" />
                <div className="absolute top-[65%] right-[2%] w-[8px] h-[8px] shape-circle border-2 border-accent-blue/15" />
                <div className="absolute top-[78%] right-[3%] w-[10px] h-[10px] shape-triangle bg-accent-blue/20" />

                {/* ═══ OUTER FRAMES ═══ */}
                <div className="absolute top-[8%] right-[4%] w-[24%] h-[76%] border-2 border-accent-blue/[0.07]" />
                <div className="absolute top-[5%] right-[1%] w-[30%] h-[84%] border-2 border-dashed border-accent-blue/[0.12]" />

                {/* ═══ ACCENT POPS ═══ */}
                <div className="absolute top-[10%] right-[24%] w-[8px] h-[8px] shape-circle bg-accent/50" />
                <div className="absolute bottom-[16%] right-[7%] w-[8px] h-[8px] bg-accent/40" />
                <div className="absolute top-[38.2%] right-[25%] w-[5px] h-[21px] bg-accent/30" />
                <div className="absolute top-[61.8%] right-[25%] w-[21px] h-[5px] bg-accent/25" />
                <div className="absolute top-[10%] right-[7%] w-[5px] h-[13px] bg-accent/35" />
                <div className="absolute bottom-[16%] right-[24%] w-[13px] h-[5px] bg-accent/30" />

                {/* Phone mockup */}
                <div className="absolute right-[8%] top-[55px] h-[75%] aspect-[538/1100] z-10">
                  <div className="absolute inset-0 border-[6px] border-primary/90 rounded-[34px] overflow-hidden bg-primary/5">
                    <div className="absolute inset-[3px] rounded-[28px] overflow-hidden">
                      <LazyImage
                        src={project.image!}
                        alt=""
                        width={538}
                        height={1100}
                        className="w-full h-full object-cover object-top"
                        priority
                        placeholder="blur"
                        blurDataURL={blurDataURL}
                              />
                    </div>
                  </div>
                </div>

              </div>
              {/* Bottom fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-20" />
            </div>
          )}
          {hasImage && project.imageType !== "mobile" && (
            <div className="absolute inset-0">
              <LazyImage
                src={project.image!}
                alt=""
                width={914}
                height={729}
                className="object-contain object-top m-auto w-full max-w-[914px]"
                priority
                placeholder="blur"
                blurDataURL={blurDataURL}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/90 to-surface/30" />
            </div>
          )}

          {/* Sparse decorative shapes */}
          <div className={`absolute top-[55px] right-[10%] w-[89px] h-[89px] shape-circle ${color}/[0.06]`} />
          <div className={`absolute bottom-[34px] right-[25%] w-[34px] h-[34px] ${color}/10`} />

          <div className="max-w-[1200px] mx-auto relative z-10 w-full ">
            {project.imageType !== "mobile" && <div className="sm:h-[30vw] h-[20vw] max-h-[250px]" />}
            {project.imageType === "mobile" && <div className="h-[21px] lg:h-[144px]" />}
            {/* Eyebrow */}
            <div className="flex items-center gap-[13px] mb-[21px]">
              <span className={`w-[8px] h-[8px] ${idx % 3 === 0 ? "shape-circle" : idx % 3 === 2 ? "shape-triangle" : ""} ${color}`} />
              <span className="text-[11px] font-medium text-muted uppercase tracking-[0.2em]">
                {project.year}
              </span>
              <span className="w-[34px] h-px bg-primary/20" />
            </div>

            <h1 className="type-h1 font-bold text-primary max-w-[800px]">
              {project.title}
            </h1>

            <p className="mt-[21px] text-base sm:text-lg text-muted max-w-[550px] leading-relaxed">
              {project.description}
            </p>

            {/* Mobile app screenshot — small screens only */}
            {project.imageType === "mobile" && hasImage && (
              <div className="lg:hidden mt-[34px] flex justify-center">
                <div className="relative p-[55px]">
                  {/* Corner brackets — top-left */}
                  <div className="absolute top-[21px] left-[21px] w-[34px] h-[3px] bg-accent-blue/40" />
                  <div className="absolute top-[21px] left-[21px] w-[3px] h-[34px] bg-accent-blue/40" />
                  {/* Corner brackets — top-right */}
                  <div className="absolute top-[21px] right-[21px] w-[34px] h-[3px] bg-accent-blue/35" />
                  <div className="absolute top-[21px] right-[21px] w-[3px] h-[34px] bg-accent-blue/35" />
                  {/* Corner brackets — bottom-left */}
                  <div className="absolute bottom-[21px] left-[21px] w-[34px] h-[3px] bg-accent-blue/30" />
                  <div className="absolute bottom-[calc(21px+34px)] left-[21px] w-[3px] h-[34px] bg-accent-blue/30" />
                  {/* Corner brackets — bottom-right */}
                  <div className="absolute bottom-[21px] right-[21px] w-[34px] h-[3px] bg-accent-blue/25" />
                  <div className="absolute bottom-[calc(21px+34px)] right-[21px] w-[3px] h-[34px] bg-accent-blue/25" />

                  {/* Dashed outer brackets */}
                  <div className="absolute top-[8px] left-[8px] w-[21px] border-t-2 border-dashed border-accent-blue/20" />
                  <div className="absolute top-[8px] left-[8px] h-[21px] border-l-2 border-dashed border-accent-blue/20" />
                  <div className="absolute top-[8px] right-[8px] w-[21px] border-t-2 border-dashed border-accent-blue/15" />
                  <div className="absolute top-[8px] right-[8px] h-[21px] border-l-2 border-dashed border-accent-blue/15" />
                  <div className="absolute bottom-[8px] left-[8px] w-[21px] border-t-2 border-dashed border-accent-blue/15" />
                  <div className="absolute bottom-[calc(8px+21px)] left-[8px] h-[21px] border-l-2 border-dashed border-accent-blue/15" />
                  <div className="absolute bottom-[8px] right-[8px] w-[21px] border-t-2 border-dashed border-accent-blue/12" />
                  <div className="absolute bottom-[calc(8px+21px)] right-[8px] h-[21px] border-l-2 border-dashed border-accent-blue/12" />

                  {/* Horizontal lines */}
                  <div className="absolute top-[38.2%] left-0 w-[34px] h-[2px] bg-accent-blue/25" />
                  <div className="absolute top-[38.2%] right-0 w-[34px] border-t-2 border-dashed border-accent-blue/20" />
                  <div className="absolute top-[61.8%] left-0 w-[21px] border-t-2 border-dashed border-accent-blue/15" />
                  <div className="absolute top-[61.8%] right-0 w-[21px] h-[2px] bg-accent-blue/15" />

                  {/* Vertical lines */}
                  <div className="absolute top-0 left-[38.2%] w-[2px] h-[34px] bg-accent-blue/20" />
                  <div className="absolute bottom-0 right-[38.2%] h-[21px] border-l-2 border-dashed border-accent-blue/15" />

                  {/* Shapes */}
                  <div className="absolute top-[21px] left-[21px] w-[6px] h-[6px] shape-circle bg-accent/40" />
                  <div className="absolute bottom-[21px] right-[21px] w-[6px] h-[6px] bg-accent/30" />
                  <div className="absolute top-[38.2%] left-0 w-[6px] h-[6px] -translate-y-1/2 shape-circle bg-accent-blue/30" />
                  <div className="absolute top-[61.8%] right-0 w-[6px] h-[6px] -translate-y-1/2 shape-triangle bg-accent-blue/25" />

                  {/* Crosshair */}
                  <div className="absolute top-[50%] left-[50%] w-[55px] h-[2px] bg-accent-blue/10 -translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute top-[50%] left-[50%] w-[2px] h-[55px] bg-accent-blue/10 -translate-x-1/2 -translate-y-1/2" />

                  {/* Phone frame */}
                  <div className="relative w-[200px] sm:w-[240px] border-[5px] border-primary/90 rounded-[28px] overflow-hidden z-10">
                    <LazyImage
                      src={project.image!}
                      alt=""
                      width={538}
                      height={1100}
                      className="w-full h-auto"
                      priority
                      placeholder="blur"
                      blurDataURL={blurDataURL}
                          />
                  </div>
                </div>
              </div>
            )}

            {/* Tech tags */}
            <div className={`mt-[34px] flex flex-wrap gap-[8px] ${project.imageType === "mobile" ? "lg:max-w-[55%]" : ""}`}>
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
        <div className="max-w-[1200px] mx-auto px-[8px] sm:px-[20px] lg:px-[89px]">
          <div className="flex items-center gap-[5px]">
            <div className={`w-[89px] h-[3px] ${color}`} />
            <div className="w-[55px] h-[3px] bg-primary/10" />
            <div className="w-[34px] h-[3px] bg-primary/[0.05]" />
          </div>
        </div>

        {/* ── Case Study ── */}
        <section className="px-[8px] sm:px-[20px] lg:px-[89px] py-[55px] sm:py-[89px]">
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
            {project.url && project.url !== "#" && (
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
        <section className="border-t border-primary/10 px-[8px] sm:px-[20px] lg:px-[89px]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 divide-x divide-primary/10">
            {prev ? (
              <Link

                href={`/portfolio/${prev.slug}`}
                className="group py-[34px] sm:py-[55px] pr-[21px] sm:pr-[34px]"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  &larr; Previous
                </span>

                <p className="mt-[8px] text-sm sm:type-h3 font-semibold group-hover:text-accent transition-colors">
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
                <p className="mt-[8px] text-sm sm:type-h3 font-semibold group-hover:text-accent transition-colors">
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
      <footer className="py-[34px] px-[8px] sm:px-[20px] lg:px-[55px] border-t border-primary/10">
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
