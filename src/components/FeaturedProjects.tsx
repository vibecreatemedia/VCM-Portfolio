"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS, PROJECT_CATEGORIES } from "@/data/site";
import { FadeIn, SectionHeader } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

export function FeaturedProjects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 2) {
      setProgress(100);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / max) * 100));
    setProgress(pct);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.max(360, el.clientWidth * 0.58);
    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-[rgba(198,163,106,0.20)] bg-void py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            id="work-heading"
            eyebrow="Selected Work"
            title={
              <>
                Creative Work.{" "}
                <span className="text-gold">Real Business Impact.</span>
              </>
            }
            description="Explore the digital experiences, brands and platforms we've brought to life."
          />

          <FadeIn delay={0.2} className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              disabled={!canPrev}
              aria-label="Scroll to previous projects"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(198,163,106,0.28)] bg-obsidian text-ivory transition-all duration-300 hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              disabled={!canNext}
              aria-label="Scroll to next projects"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(198,163,106,0.28)] bg-obsidian text-ivory transition-all duration-300 hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </FadeIn>
        </div>
      </div>

      {/* Horizontal Showcase Track — Featured Real Client Projects */}
      <div className="mt-14 md:mt-16">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:gap-7 md:px-10 lg:px-[max(3rem,calc((100vw-1380px)/2+3rem))]"
        >
          {FEATURED_PROJECTS.map((project, index) => (
            <FadeIn
              key={project.slug}
              delay={Math.min(index * 0.08, 0.32)}
              className="w-[86vw] max-w-[500px] shrink-0 snap-start sm:w-[70vw] md:w-[54vw] lg:w-[460px] xl:w-[510px]"
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[rgba(198,163,106,0.20)] bg-obsidian transition-colors duration-500 hover:border-gold/60">
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="VIEW"
                  className="block flex-1"
                >
                  {/* Real Website Screenshot Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-void">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 54vw, 510px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      priority={index < 2}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-void/30 opacity-85 transition-opacity duration-500 group-hover:opacity-75"
                    />

                    {/* Category & Index Row */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[rgba(198,163,106,0.3)] bg-void/72 px-3 py-1 text-[9.5px] font-medium tracking-[0.18em] text-ivory uppercase backdrop-blur-md">
                        {project.industry}
                      </span>
                      <span className="rounded-full bg-void/65 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-gold backdrop-blur-md">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Champagne top glow bar on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[1.5px] scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </div>

                  {/* Details Panel */}
                  <div className="p-6 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 md:p-7">
                    <p className="text-[10.5px] font-medium tracking-[0.2em] text-gold/90 uppercase">
                      {project.serviceType}
                    </p>

                    <h3 className="mt-2.5 text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-ivory transition-colors duration-300 group-hover:text-gold-light md:text-[23px]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-[1.68] text-silver">
                      {project.summary}
                    </p>
                  </div>
                </Link>

                {/* Bottom Action Row */}
                <div className="mt-auto flex items-center justify-between border-t border-[rgba(198,163,106,0.14)] px-6 py-4 md:px-7">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors duration-300 hover:text-gold"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live website for ${project.title} (opens in a new tab)`}
                    className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.18em] text-silver uppercase transition-colors duration-300 hover:text-gold"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Bottom bar: progress + CTA */}
      <div className="mx-auto mt-10 max-w-[1380px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex w-full items-center gap-4 sm:w-auto">
            <div className="relative h-[1px] w-full max-w-[220px] bg-white/12 sm:w-[220px]">
              <div
                className="h-full bg-gold transition-all duration-300"
                style={{ width: `${Math.max(18, progress)}%` }}
              />
            </div>
            <span className="shrink-0 text-[10px] tracking-[0.2em] text-silver uppercase">
              {PROJECTS.length} Live Projects · {PROJECT_CATEGORIES.length}{" "}
              Categories
            </span>
          </div>

          <MagneticButton strength={0.16}>
            <Link
              href="/projects"
              className="group inline-flex h-[48px] items-center gap-3 rounded-full border border-[rgba(198,163,106,0.45)] bg-void/40 px-7 text-[10.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-void"
            >
              <span>View All {PROJECTS.length} Projects</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
