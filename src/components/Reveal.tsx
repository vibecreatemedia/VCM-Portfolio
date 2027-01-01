"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  y = 22,
  className = "",
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={`${
        centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      } ${className}`}
    >
      <FadeIn y={14}>
        <div
          className={`inline-flex items-center gap-3 ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-[1px] w-7 bg-gold/70" />
          <span className="text-[10.5px] font-medium tracking-[0.28em] text-gold uppercase">
            {eyebrow}
          </span>
          {centered && <span className="h-[1px] w-7 bg-gold/70" />}
        </div>
      </FadeIn>

      <FadeIn delay={0.08} y={20}>
        <h2
          id={id}
          className="mt-5 text-[clamp(2.15rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.036em] text-ivory"
        >
          {title}
        </h2>
      </FadeIn>

      {description && (
        <FadeIn delay={0.16} y={16}>
          <p
            className={`mt-5 text-[15px] leading-[1.75] text-silver md:text-[16px] ${
              centered ? "mx-auto max-w-2xl" : "max-w-xl"
            }`}
          >
            {description}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
