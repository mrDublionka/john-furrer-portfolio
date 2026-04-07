import { readFileSync } from "fs";
import { join } from "path";
import Link from "next/link";
import ParallaxShape from "@/components/ParallaxShape";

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
  year: string;
}

interface MindsetItem {
  title: string;
  text: string;
}

interface StackCategory {
  name: string;
  items: string[];
}

function readJson<T>(filename: string): T {
  const filePath = join(process.cwd(), "public", "data", filename);
  return JSON.parse(readFileSync(filePath, "utf-8"));
}

export default function Home() {
  const { projects } = readJson<{ projects: Project[] }>("portfolio.json");
  const { mindset, categories } = readJson<{ mindset: MindsetItem[]; categories: StackCategory[] }>(
    "stack.json"
  );

  return (
    <>
      {/* ── Navigation ── */}
      <nav className="fixed top-0 w-full bg-surface/80 backdrop-blur-md z-50">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-[8px] py-3 sm:px-[20px] lg:px-[34px] sm:py-[21px]">
          <a
            href="#top"
            className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-primary"
          >
            IC
            <span className="hidden sm:inline"> — Ion Cojocari</span>
          </a>
          <div className="flex gap-4 sm:gap-[34px] items-center text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] text-muted">
            <a href="#portfolio" className="accent-link hover:text-primary transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 shape-circle bg-accent sm:hidden" />
              <span>Portfolio</span>
            </a>
            <a href="#stack" className="accent-link hover:text-primary transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 bg-accent-blue sm:hidden" />
              <span>Stack</span>
            </a>
            <a
              href="#contact"
              className="bg-accent text-surface px-[13px] py-[5px] sm:px-[21px] sm:py-[8px] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] hover:bg-accent/85 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="h-px bg-primary/10" />
      </nav>

      {/* ── Hero ── */}
      <section
        id="top"
        className="relative min-h-[70vh] sm:min-h-screen flex items-center sm:items-end overflow-hidden grid-golden"
      >
        {/* Fibonacci-sized filled shapes — large ones hidden on mobile */}
        <ParallaxShape speed={-0.015} className="hidden sm:block absolute top-[89px] right-[8%] w-[233px] h-[233px] shape-circle bg-accent/[0.08]" />
        <ParallaxShape speed={0.01} className="hidden sm:block absolute top-[34%] right-[5%] w-[144px] h-[144px] bg-accent-blue/[0.06] rotate-12" />
        <ParallaxShape speed={-0.03} className="hidden sm:block absolute bottom-[21%] right-[15%] w-[89px] h-[89px] shape-circle bg-accent-yellow/[0.12]" />
        <ParallaxShape speed={0.02} className="hidden sm:block absolute top-[55%] right-[28%] w-[55px] h-[55px] shape-triangle bg-accent/[0.10]" />
        <ParallaxShape speed={-0.02} className="absolute top-[40%] right-[22%] w-[55px] sm:w-[34px] h-[55px] sm:h-[34px] shape-circle bg-accent/30" />
        <ParallaxShape speed={0.03} className="absolute bottom-[34%] right-[38%] w-[34px] sm:w-[21px] h-[34px] sm:h-[21px] shape-triangle bg-accent-yellow/20" />
        <ParallaxShape speed={-0.035} className="absolute top-[28%] right-[35%] w-[21px] sm:w-[13px] h-[21px] sm:h-[13px] bg-accent-blue/15" />
        <ParallaxShape speed={0.015} className="absolute top-[70%] right-[10%] w-[13px] sm:w-[8px] h-[13px] sm:h-[8px] shape-circle bg-primary/15" />
        <ParallaxShape speed={-0.01} className="absolute top-[25%] right-[18%] w-[13px] sm:w-[8px] h-[13px] sm:h-[8px] bg-accent-yellow/20" />

        {/* Left-side shapes for balance — hidden on small screens */}
        <ParallaxShape speed={0.015} className="hidden sm:block absolute top-[20%] left-[8%] w-[100px] h-[100px] shape-circle bg-accent-blue/[0.07]" />
        <ParallaxShape speed={-0.025} className="hidden sm:block absolute top-[45%] left-[3%] w-[40px] h-[40px] bg-accent-yellow/[0.12]" />

        {/* Thin vertical rule at golden position */}
        <div className="absolute left-[38.2%] top-[89px] bottom-[89px] w-px bg-primary/[0.06]" />

        <div className="relative z-10 px-[8px] sm:px-[20px] lg:px-[55px] pb-[34px] sm:pb-[89px] max-w-[1200px] mx-auto w-full">
          {/* Eyebrow */}
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-[21px] flex items-center gap-[13px]">
            <span className="w-[34px] h-[2px] bg-accent" />
            Web &amp; Flutter Developer
          </p>

          <h1 className="type-hero font-bold text-primary">
            Ion
            <br />
            <span className="inline-flex items-baseline gap-[13px]">
              Cojocari
              <span className="w-[13px] h-[13px] shape-circle bg-accent shrink-0 translate-y-[-0.15em]" />
            </span>
          </h1>

          <p className="mt-[34px] type-body text-muted max-w-[420px]">
            Building clean, functional digital products — from responsive web
            applications to cross-platform mobile experiences.
          </p>

          {/* Geometric divider — Fibonacci sizes */}
          <div className="mt-[55px] flex items-center gap-[8px]">
            <div className="w-[34px] h-[3px] bg-accent" />
            <div className="w-[21px] h-[3px] bg-accent-blue/40" />
            <div className="w-[13px] h-[3px] bg-accent-yellow/40" />
            <div className="w-[8px] h-[3px] bg-primary/20" />
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section id="portfolio" className="relative py-[34px] sm:py-[89px] lg:py-[144px] px-[8px] sm:px-[20px] lg:px-[55px] overflow-hidden">
        {/* Background shapes */}
        <ParallaxShape speed={-0.06} className="absolute top-[55px] right-[5%] w-[144px] h-[144px] shape-circle bg-accent/[0.04]" />
        <ParallaxShape speed={0.07} className="absolute bottom-[89px] left-[3%] w-[89px] h-[89px] bg-accent-blue/[0.05] -rotate-6" />
        <ParallaxShape speed={-0.15} className="absolute top-[50%] right-[2%] w-[34px] h-[34px] shape-triangle bg-accent-yellow/[0.08]" />

        <div className="max-w-[1200px] mx-auto relative z-10">
          {/* Section header */}
          <div className="flex items-center gap-[13px] mb-[55px] sm:mb-[89px]">
            <span className="w-[8px] h-[8px] shape-circle bg-accent" />
            <span className="text-[11px] font-medium text-muted uppercase tracking-[0.2em]">
              01
            </span>
            <span className="w-[34px] h-px bg-primary/20" />
            <h2 className="type-h1 font-bold">Portfolio</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[55px] gap-y-[55px]">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group card-lift block relative h-full"
              >
                {/* Fibonacci-sized accent shape per card */}
                <div className="absolute -top-[8px] -left-[8px]">
                  {i % 3 === 0 && (
                    <div className="w-[21px] h-[21px] shape-circle bg-accent/20" />
                  )}
                  {i % 3 === 1 && (
                    <div className="w-[21px] h-[21px] bg-accent-blue/20" />
                  )}
                  {i % 3 === 2 && (
                    <div className="w-[21px] h-[21px] shape-triangle bg-accent-yellow/25" />
                  )}
                </div>

                <div className="border border-primary/[0.08] bg-white p-[34px] sm:p-[42px] h-full flex flex-col">
                  <div className="flex items-start justify-between mb-[13px]">
                    <span className="text-[11px] font-mono text-muted/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-muted/40">{project.year}</span>
                  </div>
                  <h3 className="type-h3 font-semibold mb-[8px] group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-[21px]">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-[8px]">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium uppercase tracking-wider text-primary/40 border border-primary/[0.08] px-[8px] py-[3px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {/* Bottom accent bar — golden ratio proportioned */}
                  <div className="mt-[21px] flex items-center gap-[5px] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-[21px] h-[2px] bg-accent" />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-accent font-medium">
                      View project
                    </span>
                    <span className="text-accent text-xs">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section
        id="stack"
        className="relative py-[89px] sm:py-[144px] px-[8px] sm:px-[20px] lg:px-[55px] bg-surface overflow-hidden grid-golden border-t border-primary/10"
      >
        {/* Background shapes */}
        <ParallaxShape speed={0.05} className="absolute top-[55px] left-[8%] w-[89px] h-[89px] shape-circle bg-accent/[0.04]" />
        <ParallaxShape speed={-0.06} className="absolute bottom-[55px] right-[10%] w-[144px] h-[55px] bg-accent-blue/[0.04]" />
        <ParallaxShape speed={0.1} className="absolute top-[50%] right-[5%] w-[55px] h-[55px] shape-triangle bg-accent-yellow/[0.05]" />
        <ParallaxShape speed={-0.15} className="absolute top-[30%] left-[50%] w-[21px] h-[21px] shape-circle bg-accent/10" />
        <ParallaxShape speed={0.07} className="absolute bottom-[30%] left-[20%] w-[13px] h-[13px] bg-primary/[0.04]" />

        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="flex items-center gap-[13px] mb-[55px] sm:mb-[89px]">
            <span className="w-[8px] h-[8px] bg-accent" />
            <span className="text-[11px] font-medium text-muted uppercase tracking-[0.2em]">
              02
            </span>
            <span className="w-[34px] h-px bg-primary/20" />
            <h2 className="type-h1 font-bold">Stack & Mindset</h2>
          </div>

          {/* How I Think */}
          <div className="mb-[55px] sm:mb-[89px]">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted mb-[34px]">
              How I Think
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[21px]">
              {mindset.map((item, i) => {
                const accents = ["bg-accent", "bg-accent-blue", "bg-accent-yellow"];
                const shapes = [
                  "w-[34px] h-[34px] shape-circle",
                  "w-[28px] h-[28px]",
                  "w-[30px] h-[30px] shape-triangle",
                  "w-[24px] h-[24px] shape-circle",
                  "w-[26px] h-[26px]",
                  "w-[30px] h-[30px] shape-triangle",
                ];
                return (
                  <div
                    key={item.title}
                    className="group relative border border-primary/[0.08] bg-white p-[34px] sm:p-[42px] overflow-hidden hover:border-primary/15 transition-colors"
                  >
                    {/* Large faded index number */}
                    <span className="absolute top-[13px] right-[21px] text-[72px] sm:text-[89px] font-bold leading-none text-primary/[0.03] select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Decorative shape */}
                    <div className={`absolute bottom-[21px] right-[21px] ${shapes[i]} ${accents[i % 3]}/[0.08]`} />

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-[13px] mb-[21px]">
                        <div className={`w-[8px] h-[8px] ${i % 3 === 0 ? "shape-circle" : i % 3 === 2 ? "shape-triangle" : ""} ${accents[i % 3]}`} />
                        <span className="text-[10px] font-mono text-muted/40 tracking-wider">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="type-h3 font-semibold text-primary mb-[13px]">{item.title}</p>
                      <p className="text-sm text-muted leading-[1.8]">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-[5px] mb-[55px] sm:mb-[89px]">
            <div className="w-[55px] h-[2px] bg-accent/30" />
            <div className="w-[34px] h-[2px] bg-primary/10" />
            <div className="w-[21px] h-[2px] bg-primary/[0.05]" />
          </div>

          {/* What I Use */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted mb-[34px]">
              What I Use
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[34px]">
              {categories.map((category, i) => {
                const accents = ["bg-accent", "bg-accent-blue", "bg-accent-yellow", "bg-accent", "bg-accent-blue", "bg-accent-yellow"];
                const shapes = ["shape-circle", "", "shape-triangle", "shape-circle", "", "shape-triangle"];
                return (
                  <div key={category.name} className="relative">
                    <div className="flex items-center gap-[13px] mb-[21px]">
                      <div className={`w-[10px] h-[10px] ${shapes[i]} ${accents[i]}`} />
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                        {category.name}
                      </h4>
                    </div>
                    <div className={`w-full h-[2px] ${accents[i]}/10 mb-[21px]`} />
                    <div className="flex flex-wrap gap-[8px]">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="text-[12px] font-medium text-primary/60 border border-primary/[0.08] bg-white px-[13px] py-[5px]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="relative py-[89px] sm:py-[144px] px-[8px] sm:px-[20px] lg:px-[55px] border-t border-primary/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center gap-[13px] mb-[34px] sm:mb-[55px]">
            <span className="w-[8px] h-[8px] shape-triangle bg-accent-yellow" />
            <span className="text-[11px] font-medium text-muted uppercase tracking-[0.2em]">
              03
            </span>
            <span className="w-[34px] h-px bg-primary/20" />
            <h2 className="type-h1 font-bold">Get in touch</h2>
          </div>

          <p className="type-body text-muted max-w-[420px] mb-[34px]">
            Open for opportunities. Drop me a message.
          </p>

          <div className="flex flex-col sm:flex-row gap-[21px] sm:gap-[34px]">
            <a
              href="mailto:ion.cojocari.97@mail.com"
              className="inline-flex items-center gap-[8px] text-sm font-medium text-accent hover:text-accent/70 transition-colors"
            >
              <span className="w-[21px] h-[2px] bg-accent" />
              ion.cojocari.97@mail.com
            </a>
            <a
              href="https://www.linkedin.com/in/ion-cojocari-93617a1b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] text-sm font-medium text-accent-blue hover:text-accent-blue/70 transition-colors"
            >
              <span className="w-[21px] h-[2px] bg-accent-blue" />
              LinkedIn
            </a>
            <a
              href="https://github.com/wippoioncojocari"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] text-sm font-medium text-primary/60 hover:text-primary transition-colors"
            >
              <span className="w-[21px] h-[2px] bg-primary/40" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-[21px] px-[8px] sm:px-[20px] lg:px-[55px] border-t border-primary/10">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <p className="text-[10px] text-muted/50 uppercase tracking-[0.15em]">
            &copy; 2026 Ion Cojocari
          </p>
          <div className="flex items-center gap-[8px]">
            <div className="w-[5px] h-[5px] shape-circle bg-accent/30" />
            <div className="w-[5px] h-[5px] bg-accent-blue/20" />
            <div className="w-[5px] h-[5px] shape-triangle bg-accent-yellow/30" />
          </div>
        </div>
      </footer>
    </>
  );
}
