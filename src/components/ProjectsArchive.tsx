"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from "@/data/site";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = ["All", ...PROJECT_CATEGORIES];

export function ProjectsArchive() {
  const [active, setActive] = useState<FilterValue>("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.industry === active);

  const countFor = (cat: FilterValue) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.industry === cat).length;

  return (
    <div>
      {/* Filter Pills with Exact Category Counts */}
      <div className="flex flex-wrap items-center gap-2.5 border-b border-[rgba(198,163,106,0.20)] pb-8">
        {FILTERS.map((category) => {
          const isSelected = active === category;
          const count = countFor(category);
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10.5px] font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
                isSelected
                  ? "border-gold bg-gold text-void"
                  : "border-[rgba(198,163,106,0.22)] bg-obsidian/70 text-silver hover:border-gold/60 hover:text-ivory"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[9.5px] ${
                  isSelected ? "text-void/75" : "text-gold/80"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results meta */}
      <div className="mt-7 flex items-center justify-between text-[11px] tracking-[0.18em] text-ash uppercase">
        <span>
          Showing {filtered.length}{" "}
          {filtered.length === 1 ? "Project" : "Projects"}
          {active !== "All" ? ` in ${active}` : ""}
        </span>
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <div className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[rgba(198,163,106,0.20)] bg-obsidian transition-colors duration-400 hover:border-gold/60">
              <Link
                href={`/projects/${project.slug}`}
                data-cursor="VIEW"
                className="block flex-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-void">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-void/30"
                  />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[rgba(198,163,106,0.3)] bg-void/72 px-3 py-1 text-[9px] font-medium tracking-[0.16em] text-ivory uppercase backdrop-blur-md">
                      {project.industry}
                    </span>
                    {project.isFeatured && (
                      <span className="rounded-full border border-gold/45 bg-gold/15 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.18em] text-gold-light uppercase backdrop-blur-md">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-gold uppercase">
                    {project.serviceType}
                  </p>
                  <h2 className="mt-2 text-[20px] font-medium leading-[1.28] tracking-[-0.02em] text-ivory transition-colors group-hover:text-gold-light">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-[1.66] text-silver">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-void/50 px-2.5 py-0.5 text-[10px] text-silver"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>

              <div className="mt-auto flex items-center justify-between border-t border-[rgba(198,163,106,0.14)] px-6 py-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:text-gold"
                >
                  <span>Case Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live website for ${project.title} (opens in a new tab)`}
                  className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.18em] text-silver uppercase transition-colors hover:text-gold"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
