"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { SocialLinks } from "./SocialLinks";

export function FinalCtaSection() {
  return (
    <section
      id="contact"
      aria-label="Start your project"
      className="relative overflow-hidden border-t border-[rgba(198,163,106,0.20)] bg-void py-28 md:py-36 lg:py-44"
    >
      {/* Deep burgundy cinematic base glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 50% 52%, rgba(37,9,9,0.88) 0%, rgba(16,4,4,0.4) 48%, rgba(5,5,5,0) 78%)",
        }}
      />

      {/* Restrained breathing champagne gold radial glow */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[780px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(198,163,106,0.16) 0%, rgba(198,163,106,0.04) 44%, rgba(5,5,5,0) 72%)",
        }}
      />

      {/* Subtle architectural concentric ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(198,163,106,0.16)] sm:h-[620px] sm:w-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.045] sm:h-[420px] sm:w-[420px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
        <FadeIn y={14}>
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-gold/70" />
            <span className="text-[10.5px] font-medium tracking-[0.28em] text-gold uppercase">
              Let&apos;s Collaborate
            </span>
            <span className="h-[1px] w-7 bg-gold/70" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={22}>
          <h2 className="mt-7 text-[clamp(2.45rem,5.8vw,5rem)] font-medium leading-[1.03] tracking-[-0.04em] text-ivory">
            Have a Vision?
            <span className="mt-1 block">
              Let&apos;s Build Something{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-gold">
                Extraordinary
              </span>
              <span className="text-gold">.</span>
            </span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={16}>
          <p className="mx-auto mt-6 max-w-xl text-[15.5px] font-light leading-[1.8] text-silver md:text-[17px]">
            Your next big digital transformation starts with a conversation.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} y={16} className="mt-11">
          <MagneticButton strength={0.22}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 rounded-full bg-gold px-9 py-4.5 text-[11px] font-semibold tracking-[0.22em] text-void uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_40px_rgba(198,163,106,0.38)]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
        </FadeIn>

        <FadeIn delay={0.38} y={12} className="mt-10 flex flex-col items-center gap-3">
          <span className="text-[9.5px] font-medium tracking-[0.26em] text-ash uppercase">
            Follow Us
          </span>
          <SocialLinks />
        </FadeIn>
      </div>
    </section>
  );
}
