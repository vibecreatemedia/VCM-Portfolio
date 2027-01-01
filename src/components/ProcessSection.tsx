"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { FadeIn, SectionHeader } from "./Reveal";

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative border-t border-[rgba(198,163,106,0.20)] bg-obsidian py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <SectionHeader
          id="process-heading"
          eyebrow="Our Process"
          title={
            <>
              From Clarity <span className="text-gold">to Scale.</span>
            </>
          }
          description="A transparent, collaborative framework engineered to take ambitious ideas from discovery through launch and long-term momentum."
          align="center"
        />

        {/* Desktop Horizontal Timeline */}
        <div className="relative mt-20 hidden lg:block">
          {/* Base hairline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[24px] h-[1px] bg-white/[0.12]"
          />
          {/* Animated champagne gold rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScaleX, transformOrigin: "left" }}
            className="absolute left-[10%] right-[10%] top-[24px] h-[1px] bg-gradient-to-r from-gold/60 via-gold to-gold-light"
          />

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <FadeIn key={step.number} delay={idx * 0.09} className="group text-center">
                <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(198,163,106,0.45)] bg-obsidian text-[12px] font-medium tracking-[0.14em] text-gold transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-void group-hover:shadow-[0_0_24px_rgba(198,163,106,0.28)]">
                  {step.number}
                </div>

                <h3 className="mt-8 text-[20px] font-medium tracking-[-0.015em] text-ivory transition-colors group-hover:text-gold-light">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] font-medium text-gold/85">
                  {step.summary}
                </p>
                <p className="mx-auto mt-3 max-w-[220px] text-[13px] leading-[1.68] text-silver">
                  {step.detail}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Timeline */}
        <div className="relative mt-14 pl-14 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[19px] top-6 w-[1px] bg-white/[0.12]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-6 left-[19px] top-6 w-[1px] bg-gradient-to-b from-gold via-gold to-gold-light"
          />

          <div className="space-y-10">
            {PROCESS_STEPS.map((step, idx) => (
              <FadeIn key={step.number} delay={idx * 0.06} className="relative">
                <div className="absolute -left-14 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(198,163,106,0.45)] bg-obsidian text-[11px] font-medium tracking-[0.12em] text-gold">
                  {step.number}
                </div>

                <h3 className="text-[20px] font-medium tracking-[-0.015em] text-ivory">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] font-medium text-gold/90">
                  {step.summary}
                </p>
                <p className="mt-2 max-w-lg text-[14px] leading-[1.7] text-silver">
                  {step.detail}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
