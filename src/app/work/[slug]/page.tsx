import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown, ArrowUpRight, CheckCircle2, Compass, Lightbulb, Wrench } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-paper" />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
        {/* Sticky 2-Column Sidebar (gavrilenko.fr) */}
        <aside className="lg:sticky lg:top-10 lg:col-span-4 lg:flex lg:h-[calc(100vh-5rem)] lg:flex-col lg:justify-between lg:border-r lg:border-ink/12 lg:pr-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition hover:border-acc-text hover:text-acc-text"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {PROFILE.brand}
            </Link>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9386]">
                  Projects
                </p>
                <ul className="mt-3 space-y-2">
                  {PROJECTS.map((item) => {
                    const current = item.slug === project.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/work/${item.slug}`}
                          className={`block text-xs transition ${
                            current
                              ? "font-bold text-acc-text"
                              : "text-[#524D45] hover:text-ink"
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-[10px] opacity-60">
                            {item.index}
                          </span>
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9386]">
                  Tech / Area
                </p>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-[#524D45]">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-ink/12 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
            <p className="font-semibold text-ink">{PROFILE.fullName}</p>
            <p className="mt-1">{PROFILE.location}</p>
          </div>
        </aside>

        {/* Right Case Study Stage */}
        <article className="space-y-12 lg:col-span-8">
          <header className="border-b border-ink/12 pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="rounded-full bg-acc px-3 py-1 text-[10px] font-semibold text-acc-fg">
                {project.status}
              </span>
              <span className="text-mute">
                Case {project.index} / 0{PROJECTS.length} · {project.year}
              </span>
            </div>

            <h1 className="mt-5 font-display text-5xl font-bold tracking-[-0.04em] sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-3 text-xl text-[#524D45]">{project.subtitle}</p>

            <div className="mt-7 flex flex-wrap gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-paper transition hover:bg-acc hover:text-acc-fg"
                >
                  Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-acc-text hover:text-acc-text"
                >
                  GitHub Repo ↗
                </a>
              )}
            </div>
          </header>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#E6E0D4]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[20px] border border-ink/10 bg-white p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acc-text">
                Problem
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#423E37]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-[20px] border border-ink/10 bg-white p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                What I Built
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#423E37]">
                {project.built}
              </p>
            </div>
          </div>

          {project.engineeringNotes && (
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-acc-text">
                  <Wrench className="h-3.5 w-3.5" /> Hardest Constraint
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#423E37]">
                  {project.engineeringNotes.constraint}
                </p>
              </div>
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                  <Compass className="h-3.5 w-3.5" /> Why This Stack
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#423E37]">
                  {project.engineeringNotes.whyThisStack}
                </p>
              </div>
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                  <Lightbulb className="h-3.5 w-3.5" /> Next Iteration (v2)
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#423E37]">
                  {project.engineeringNotes.nextIteration}
                </p>
              </div>
            </div>
          )}

          <div className="rounded-[22px] border border-ink/10 bg-white p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              Key Highlights · Role: {project.role}
            </p>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-sm text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-acc-text" />
                  {h}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-6 border-t border-ink/10 pt-4 font-mono text-[11px] text-mute">
                Note: {project.note}
              </p>
            )}
          </div>

          {/* Next Project Chaining */}
          <Link
            href={`/work/${nextProject.slug}`}
            className="group block rounded-[24px] bg-ink p-8 text-paper transition hover:bg-[#1C1A20] sm:p-10"
          >
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E978E]">
              Next project <ArrowDown className="h-3.5 w-3.5" />
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  {nextProject.title}
                </h2>
                <p className="mt-1 text-sm text-[#B5AEA4]">
                  {nextProject.subtitle}
                </p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-acc transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        </article>
      </div>
    </main>
  );
}
