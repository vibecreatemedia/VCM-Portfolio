"use client";

import { motion } from "framer-motion";

const SERVICES_LIST = [
  "Digital Marketing",
  "Branding",
  "Websites",
  "Automation",
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceTagline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.44, ease: EASE }}
      className="relative mt-7 flex w-full max-w-full justify-center px-1 sm:mt-8"
    >
      <div
        aria-label="Core services: Digital Marketing, Branding, Websites, Automation"
        className="relative inline-flex max-w-full items-center justify-center rounded-full p-[1px]"
        style={{
          boxShadow:
            "0 10px 34px rgba(0, 0, 0, 0.45), 0 0 24px rgba(198, 163, 106, 0.08)",
        }}
      >
        {/* Static thin warm-gold capsule border base */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[rgba(198,163,106,0.28)]"
        />

        {/* Glowing golden energy particle travelling smoothly along the capsule border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          style={{
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        >
          <span
            className="animate-capsule-spark absolute left-1/2 top-1/2 h-[760px] w-[760px]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 326deg, rgba(198,163,106,0.22) 340deg, rgba(224,195,146,0.92) 354deg, rgba(255,244,218,1) 358deg, transparent 360deg)",
            }}
          />
        </span>

        {/* Inner dark glass capsule */}
        <div className="relative flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 overflow-hidden rounded-full bg-[#0a0807]/68 px-5 py-2.5 backdrop-blur-xl sm:flex-nowrap sm:gap-x-3.5 sm:px-7 sm:py-2.5">
          {/* Subtle top glass specular rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(245,242,236,0.22)] to-transparent"
          />

          {/* Soft golden light-sweep passing across service names every ~4.8s */}
          <span
            aria-hidden="true"
            className="animate-tagline-sweep pointer-events-none absolute inset-y-0 left-0 w-28"
            style={{
              background:
                "linear-gradient(90deg, rgba(198,163,106,0) 0%, rgba(224,195,146,0.16) 50%, rgba(198,163,106,0) 100%)",
            }}
          />

          {SERVICES_LIST.map((service, idx) => (
            <span
              key={service}
              className="relative z-10 inline-flex items-center gap-x-2.5 sm:gap-x-3.5"
            >
              <span className="cursor-default whitespace-nowrap text-[9.5px] font-medium tracking-[0.23em] text-[#F5F2EC]/95 uppercase transition-all duration-300 ease-out hover:text-[#E0C392] hover:[text-shadow:0_0_16px_rgba(198,163,106,0.5)] sm:text-[10.5px] sm:tracking-[0.27em]">
                {service}
              </span>
              {idx < SERVICES_LIST.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-[11px] leading-none text-[#C6A36A]/75 select-none"
                >
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
