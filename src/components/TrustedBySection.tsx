"use client";

import Image from "next/image";
import { CLIENT_LOGO_SLOTS } from "@/data/site";
import { FadeIn } from "./Reveal";

export function TrustedBySection() {
  return (
    <section
      id="testimonials"
      aria-label="Trusted by ambitious businesses"
      className="relative border-t border-[rgba(198,163,106,0.20)] bg-void py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <FadeIn y={12} className="text-center">
          <p className="text-[10.5px] font-medium tracking-[0.3em] text-ash uppercase">
            Trusted By Ambitious Businesses
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENT_LOGO_SLOTS.map((slot, idx) => (
            <FadeIn key={slot.id} delay={idx * 0.05} y={14}>
              <div className="group flex h-20 items-center justify-center rounded-xl border border-dashed border-[rgba(198,163,106,0.22)] bg-obsidian/70 px-4 transition-all duration-300 hover:border-gold/55 hover:bg-obsidian">
                {slot.logoSrc ? (
                  <div className="relative h-8 w-full max-w-[130px] opacity-60 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0">
                    <Image
                      src={slot.logoSrc}
                      alt={slot.alt || slot.label}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <span className="text-center text-[9.5px] font-medium tracking-[0.22em] text-ash/80 uppercase transition-colors duration-300 group-hover:text-silver">
                    {slot.label}
                  </span>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} y={10} className="mt-6 text-center">
          <p className="text-[11px] text-ash/80">
            Reserved for your supplied monochrome client logos — add logo files in{" "}
            <code className="rounded bg-white/[0.04] px-1.5 py-0.5 text-[10.5px] text-gold/80">
              src/data/site.ts
            </code>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
