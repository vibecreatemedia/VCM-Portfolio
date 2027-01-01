"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { ServiceTagline } from "./ServiceTagline";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-void px-6 pb-20 pt-28 md:px-10"
    >
      {/* Layered deep burgundy atmospheric base lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 42%, rgba(37,9,9,0.92) 0%, rgba(20,5,5,0.48) 44%, rgba(5,5,5,0) 78%)",
        }}
      />

      {/* Secondary warm champagne ambient corona behind eclipse */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute left-1/2 top-[48%] h-[620px] w-[620px] rounded-full sm:h-[780px] sm:w-[780px]"
        style={{
          background:
            "radial-gradient(circle, rgba(198,163,106,0.14) 0%, rgba(198,163,106,0.045) 36%, rgba(37,9,9,0.08) 56%, rgba(5,5,5,0) 74%)",
        }}
      />

      {/* Subtle architectural illuminated circular structure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative h-[320px] w-[320px] sm:h-[470px] sm:w-[470px] lg:h-[600px] lg:w-[600px]">
          {/* Outer hairline ring */}
          <div className="absolute -inset-12 rounded-full border border-[rgba(198,163,106,0.10)] sm:-inset-16 lg:-inset-20" />

          {/* Main eclipse structure */}
          <div
            className="absolute inset-0 rounded-full border border-[rgba(198,163,106,0.22)]"
            style={{
              background:
                "radial-gradient(circle at 50% 22%, rgba(198,163,106,0.09) 0%, rgba(37,9,9,0.28) 38%, rgba(8,6,6,0.88) 72%, rgba(5,5,5,0.96) 100%)",
              boxShadow:
                "inset 0 1px 44px rgba(198,163,106,0.12), 0 0 120px rgba(37,9,9,0.55)",
            }}
          />

          {/* Top & bottom delicate crescent rim highlights */}
          <div
            className="absolute inset-[1px] rounded-full"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 50%, rgba(198,163,106,0) 0deg, rgba(224,195,146,0.38) 50deg, rgba(198,163,106,0) 110deg, rgba(198,163,106,0) 250deg, rgba(198,163,106,0.22) 310deg, rgba(198,163,106,0) 360deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 1.25px), #000 calc(100% - 0.75px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 1.25px), #000 calc(100% - 0.75px))",
            }}
          />
        </div>
      </div>

      {/* Horizontal flowing orbital lines extending smoothly across canvas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 520"
        fill="none"
        preserveAspectRatio="none"
        className="animate-wave-a pointer-events-none absolute left-1/2 top-[48%] h-[420px] w-[112vw] max-w-[1920px] -translate-x-1/2 -translate-y-1/2 opacity-80"
      >
        <defs>
          <linearGradient id="orbitalHoriz" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
            <stop offset="22%" stopColor="#C6A36A" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#E0C392" stopOpacity="0.06" />
            <stop offset="78%" stopColor="#C6A36A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 262 C 320 198, 560 326, 800 260 C 1040 194, 1280 322, 1640 258"
          stroke="url(#orbitalHoriz)"
          strokeWidth="0.9"
        />
        <path
          d="M-40 210 C 360 156, 560 286, 800 236 C 1040 186, 1240 318, 1640 220"
          stroke="url(#orbitalHoriz)"
          strokeWidth="0.65"
          strokeOpacity="0.7"
        />
        <path
          d="M-40 318 C 340 356, 560 242, 800 284 C 1040 326, 1260 210, 1640 304"
          stroke="url(#orbitalHoriz)"
          strokeWidth="0.65"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Secondary fine orbital ellipse */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 400"
        fill="none"
        preserveAspectRatio="none"
        className="animate-wave-b pointer-events-none absolute left-1/2 top-[48%] h-[320px] w-[108vw] max-w-[1800px] -translate-x-1/2 -translate-y-1/2 opacity-55"
      >
        <defs>
          <linearGradient id="orbitalArc" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
            <stop offset="30%" stopColor="#C6A36A" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#C6A36A" stopOpacity="0.04" />
            <stop offset="70%" stopColor="#C6A36A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse
          cx="800"
          cy="200"
          rx="760"
          ry="118"
          transform="rotate(-3.5 800 200)"
          stroke="url(#orbitalArc)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Smooth vertical vignette into void below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void via-void/70 to-transparent"
      />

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
