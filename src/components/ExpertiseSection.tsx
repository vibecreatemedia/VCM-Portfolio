"use client";

import { Compass, Cpu, Palette, TrendingUp } from "lucide-react";
import { EXPERTISE_ITEMS, type ExpertiseItem } from "@/data/site";
import { FadeIn, SectionHeader } from "./Reveal";

function ExpertiseIcon({ icon }: { icon: ExpertiseItem["icon"] }) {
  const cls = "h-5 w-5 text-gold stroke-[1.5]";
  switch (icon) {
    case "compass":
      return <Compass className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "trending":
      return <TrendingUp className={cls} />;
  }
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative overflow-hidden border-t border-[rgba(198,163,106,0.20)] bg-obsidian py-24 md:py-32"
    >
      {/* Faint burgundy ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[440px] w-[640px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(ellipse, rgba(37,9,9,0.75) 0%, rgba(16,16,16,0) 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <SectionHeader
          id="expertise-heading"
          eyebrow="Our Expertise"
          title="Why Ambitious Brands Choose VibeCreate."
          description="Four disciplined pillars that guide every brand system, digital platform, and growth initiative we build."
        />

        <div className="mt-16 grid grid-cols-1 border-y border-[rgba(198,163,106,0.20)] md:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <FadeIn
              key={item.number}
              delay={idx * 0.08}
              className={`group relative py-10 transition-colors duration-500 hover:bg-white/[0.015] md:px-8 md:py-12 ${
                idx !== 0
                  ? "border-t border-[rgba(198,163,106,0.20)] lg:border-t-0 lg:border-l"
                  : "lg:pl-0"
              } ${
                idx === 1 ? "md:border-t-0 md:border-l" : ""
              } ${
                idx === 2 ? "md:pl-0 lg:pl-8" : ""
              } ${
                idx === 3 ? "md:border-l lg:pr-0" : ""
              }`}
            >
              {/* Subtle gold top reveal line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1px] scale-x-0 bg-gold/60 transition-transform duration-500 group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.04] transition-all duration-300 group-hover:border-gold/70 group-hover:bg-gold/[0.1]">
                  <ExpertiseIcon icon={item.icon} />
                </div>
                <span className="text-[11px] font-medium tracking-[0.26em] text-ash transition-colors group-hover:text-gold">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-9 text-[15px] font-semibold tracking-[0.14em] text-ivory uppercase md:text-[15.5px]">
                {item.title}
              </h3>

              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-silver">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
