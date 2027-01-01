import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore VibeCreate Media's live client websites across business, e-commerce, educational, service, real estate, travel, and custom web applications.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative bg-void px-6 pb-20 pt-36 md:px-10 md:pt-44 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(ellipse, rgba(37,9,9,0.7) 0%, rgba(5,5,5,0) 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1380px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-silver uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back Home</span>
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-gold/70" />
              <span className="text-[10.5px] font-medium tracking-[0.28em] text-gold uppercase">
                Selected Work
              </span>
            </div>
            <h1 className="mt-5 text-[clamp(2.45rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.038em] text-ivory">
              {PROJECTS.length} Live Websites.{" "}
              <span className="font-serif text-[1.06em] font-normal italic text-gold">
                {PROJECT_CATEGORIES.length} Categories
              </span>
              <span className="text-gold">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.78] text-silver">
              Browse every live website and custom web application delivered by
              VibeCreate Media — filter by category to explore our work across
              industries.
            </p>
          </div>

          <div className="mt-14">
            <ProjectsArchive />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
