import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export default function WorkArchivePage() {
  return (
    <main className="draft-rails min-h-screen bg-[#F4F1EB] py-12 text-[#111013] sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-[#111013]/12 pb-6 font-mono text-[11px] uppercase tracking-[0.16em]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#111013] transition hover:text-[#FF4D1F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {PROFILE.brand}
          </Link>
          <span className="text-[#666057]">{PROJECTS.length} Projects</span>
        </div>

        <h1 className="mt-12 font-display text-5xl font-bold tracking-[-0.04em] sm:text-7xl">
          Project{" "}
          <span className="font-serif italic font-light text-[#FF4D1F]">
            Archive.
          </span>
        </h1>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-cursor="view-case"
              className="group block rounded-[22px] border border-[#111013]/10 bg-white p-4 transition hover:-translate-y-1 hover:border-[#FF4D1F]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#E6E0D4]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF4D1F]">
                  {project.status}
                </span>
                <span className="font-mono text-[10px] text-[#666057]">
                  {project.year}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111013] group-hover:text-[#FF4D1F]">
                  {project.title}
                </h2>
                <ArrowUpRight className="h-4 w-4 text-[#FF4D1F]" />
              </div>
              <p className="mt-1 text-xs text-[#666057]">{project.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
