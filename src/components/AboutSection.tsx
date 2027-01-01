"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, SectionHeader } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

const PILLARS = [
  {
    label: "Creative Direction",
    detail: "Identity systems, digital craft, and visual storytelling built to stand apart.",
  },
  {
    label: "Modern Technology",
    detail: "Fast web platforms, custom applications, and intelligent workflow automation.",
  },
  {
    label: "Performance Growth",
    detail: "Targeted campaigns, conversion clarity, and visibility designed to compound.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[rgba(198,163,106,0.20)] bg-void py-24 md:py-32 lg:py-36"
    >
      {/* Subtle burgundy ambient light behind sculptural visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(37,9,9,0.78) 0%, rgba(5,5,5,0) 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sculptural Visual Composition */}
          <FadeIn className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] lg:mx-0">
              {/* Decorative hairline halo frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[30px] border border-[rgba(198,163,106,0.20)] sm:-inset-5"
              />

              <div className="relative aspect-square overflow-hidden rounded-[24px] border border-[rgba(198,163,106,0.20)] bg-obsidian">
                <Image
                  src="/images/about-visual.jpg"
                  alt="Abstract sculptural composition representing VibeCreate Media's blend of creativity, technology, and performance marketing"
                  fill
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-void/50 via-transparent to-gold/[0.05]"
                />
              </div>

              {/* Minimal floating discipline badge */}
              <div className="animate-slow-drift absolute -bottom-5 right-4 rounded-2xl border border-gold/30 bg-void/88 px-5 py-4 backdrop-blur-xl sm:right-6">
                <p className="text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">
                  Studio Philosophy
                </p>
                <p className="mt-1 text-sm font-medium text-ivory">
                  Craft × Code × Growth
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6">
            <SectionHeader
              id="about-heading"
              eyebrow="About VibeCreate"
              title={
                <>
                  More Than an Agency.{" "}
                  <span className="text-gold">Your Growth Partner.</span>
                </>
              }
            />

            <FadeIn delay={0.18}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.82] text-silver md:text-[16.5px]">
                At VibeCreate Media, we combine creativity, technology and
                performance marketing to help businesses build stronger digital
                identities and achieve sustainable growth.
              </p>
            </FadeIn>

            {/* Three capability pillars */}
            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PILLARS.map((pillar, idx) => (
                <FadeIn
                  key={pillar.label}
                  delay={0.22 + idx * 0.06}
                  y={14}
                  className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <div className="flex shrink-0 items-center gap-3 sm:w-[200px]">
                    <span className="text-[10.5px] font-medium tracking-[0.2em] text-gold">
                      0{idx + 1}
                    </span>
                    <h3 className="text-[13px] font-semibold tracking-[0.12em] text-ivory uppercase">
                      {pillar.label}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-silver">
                    {pillar.detail}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.38} className="mt-10">
              <MagneticButton strength={0.18}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full border border-gold/55 bg-void/40 px-7 py-3.5 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-all duration-300 hover:border-gold hover:bg-gold hover:text-void"
                >
                  <span>Discover VibeCreate</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
