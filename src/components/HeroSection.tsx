"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { ServiceTagline } from "./ServiceTagline";
import { HeroOrbitalBackground } from "./HeroOrbitalBackground";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-void px-6 pb-20 pt-28 md:px-10"
    >
      <HeroOrbitalBackground />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center text-center">
        {/* Dominant Sculptural Headline */}
        <h1 className="text-[clamp(2.85rem,7.8vw,6.85rem)] font-medium leading-[1.0] tracking-[-0.044em] text-ivory">
          <span className="block overflow-hidden pb-1.5">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              className="block"
            >
              Building Brands.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2.5">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.34, ease: EASE }}
              className="block"
            >
              Creating Digital{" "}
              <span
                className="font-serif text-[1.1em] font-normal italic tracking-[-0.015em] text-gold"
                style={{ textShadow: "0 0 38px rgba(198,163,106,0.22)" }}
              >
                Impact
              </span>
              <span className="text-gold">.</span>
            </motion.span>
          </span>
        </h1>

        {/* Premium Animated Service Tagline Capsule */}
        <ServiceTagline />

        {/* Supporting description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.56, ease: EASE }}
          className="mt-7 max-w-[560px] text-[15px] font-light leading-[1.82] tracking-[-0.005em] text-silver sm:text-[16.5px] md:mt-8"
        >
          We help ambitious businesses grow through powerful digital experiences,
          strategic marketing and intelligent technology.
        </motion.p>

        {/* Dual CTA Buttons — consistent proportions & precision borders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.64, ease: EASE }}
          className="mt-11 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5 md:mt-12"
        >
          <MagneticButton strength={0.16}>
            <Link
              href="/#work"
              className="group inline-flex h-[52px] w-full min-w-[238px] items-center justify-center gap-3 rounded-full bg-gold px-7 text-[10.5px] font-semibold tracking-[0.22em] text-void uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_28px_rgba(198,163,106,0.26)] sm:w-auto"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticButton>

          <MagneticButton strength={0.14}>
            <Link
              href="/#services"
              className="inline-flex h-[52px] w-full min-w-[238px] items-center justify-center rounded-full border border-[rgba(198,163,106,0.28)] bg-void/35 px-7 text-[10.5px] font-medium tracking-[0.22em] text-ivory uppercase backdrop-blur-sm transition-all duration-300 hover:border-gold/75 hover:bg-gold/[0.06] hover:text-gold-light sm:w-auto"
            >
              Discover Our Services
            </Link>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#work"
        aria-label="Scroll to selected work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.0 }}
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 md:flex"
      >
        <span className="text-[8.5px] font-medium tracking-[0.34em] text-ash uppercase transition-colors group-hover:text-gold">
          Scroll
        </span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-white/[0.1]">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-gold/90 to-transparent"
          />
        </span>
      </motion.a>
    </section>
  );
}
