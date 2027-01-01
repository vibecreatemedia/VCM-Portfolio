"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INSIGHTS } from "@/data/site";
import { FadeIn, SectionHeader } from "./Reveal";

export function InsightsSection() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative border-t border-[rgba(198,163,106,0.20)] bg-void py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="insights-heading"
            eyebrow="Insights"
            title={
              <>
                Thoughts That{" "}
                <span className="text-gold">Drive Growth.</span>
              </>
            }
            description="Perspectives on digital marketing, website craft, and sustainable brand building."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 lg:mt-16">
          {INSIGHTS.map((article, idx) => (
            <FadeIn key={article.slug} delay={idx * 0.08}>
              <Link
                href={`/insights/${article.slug}`}
                data-cursor="READ"
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[rgba(198,163,106,0.20)] bg-obsidian transition-colors duration-400 hover:border-gold/55"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[10.5px] font-medium tracking-[0.2em] uppercase">
                      <span className="text-gold">{article.category}</span>
                      <span className="text-ash">{article.readTime}</span>
                    </div>

                    <h3 className="mt-4 text-[19px] font-medium leading-[1.32] tracking-[-0.015em] text-ivory transition-colors duration-300 group-hover:text-gold-light md:text-[20px]">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-[13.5px] leading-[1.7] text-silver">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[10.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors duration-300 group-hover:border-gold/25 group-hover:text-gold">
                    <span>Read Insight</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
