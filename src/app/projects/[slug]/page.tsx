import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { FinalCtaSection } from "@/components/FinalCtaSection";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <article className="relative bg-void px-6 pb-24 pt-36 md:px-10 md:pt-44 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-[440px] w-[860px] -translate-x-1/2 rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(ellipse, rgba(37,9,9,0.72) 0%, rgba(5,5,5,0) 72%)",
          }}
        />

        <div className="relative mx-auto max-w-[1220px]">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-silver uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[10.5px] font-medium tracking-[0.22em] uppercase">
            <span className="text-gold">{project.industry}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="text-silver">{project.serviceType}</span>
            {project.isFeatured && (
              <>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="rounded-full border border-[rgba(198,163,106,0.4)] px-3 py-0.5 text-[9.5px] text-gold">
                  Featured Project
                </span>
              </>
            )}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="text-[clamp(2.35rem,5.2vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.036em] text-ivory">
                {project.title}
              </h1>
              <p className="mt-6 text-[16px] leading-[1.82] text-silver md:text-[17.5px]">
                {project.overview}
              </p>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[50px] shrink-0 items-center gap-2.5 rounded-full bg-gold px-7 text-[10.5px] font-semibold tracking-[0.2em] text-void uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_28px_rgba(198,163,106,0.28)]"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Browser-Framed Real Screenshot */}
          <div className="mt-12 overflow-hidden rounded-[22px] border border-[rgba(198,163,106,0.22)] bg-obsidian">
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-charcoal/80 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold/45" />
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate max-w-[70%] text-[11px] text-silver transition-colors hover:text-gold"
              >
                {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="relative aspect-[16/10] w-full bg-void">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 1220px) 94vw, 1220px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Key Features & Tech Stack */}
          <div className="mt-16 grid grid-cols-1 gap-12 border-y border-[rgba(198,163,106,0.20)] py-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-[10.5px] font-medium tracking-[0.26em] text-gold uppercase">
                Key Features &amp; Highlights
              </h2>
              <ul className="mt-6 space-y-4">
                {project.features.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-[1.68] text-ivory/92"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="text-[10.5px] font-medium tracking-[0.26em] text-gold uppercase">
                  Category
                </h2>
                <p className="mt-3 text-base text-ivory">{project.industry}</p>
              </div>

              <div>
                <h2 className="text-[10.5px] font-medium tracking-[0.26em] text-gold uppercase">
                  Technologies Built With
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[rgba(198,163,106,0.25)] bg-obsidian px-4 py-1.5 text-[11px] tracking-[0.08em] text-ivory/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-[10.5px] font-medium tracking-[0.26em] text-gold uppercase">
                  Live Link
                </h2>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 break-all text-sm text-silver transition-colors hover:text-gold"
                >
                  <span>{project.liveUrl}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gold" />
                </a>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[rgba(198,163,106,0.20)] bg-obsidian p-8 sm:flex-row sm:items-center md:p-10">
            <div>
              <p className="text-[10px] font-medium tracking-[0.26em] text-ash uppercase">
                Next Project · {nextProject.industry}
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-ivory md:text-3xl">
                {nextProject.title}
              </h3>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex h-[46px] items-center gap-3 rounded-full border border-[rgba(198,163,106,0.45)] px-6 text-[10.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-void"
            >
              <span>View Next</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
