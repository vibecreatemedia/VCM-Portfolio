"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  MapPin,
  MessageSquare,
  Share2,
  Target,
  Video,
  X,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";
import { FadeIn, SectionHeader } from "./Reveal";

function ServiceIcon({
  icon,
  className = "h-5 w-5 text-gold stroke-[1.4]",
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "globe":
      return <Globe className={className} />;
    case "target":
      return <Target className={className} />;
    case "share":
      return <Share2 className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "video":
      return <Video className={className} />;
    case "message":
      return <MessageSquare className={className} />;
    case "mapPin":
      return <MapPin className={className} />;
    case "code":
      return <Code2 className={className} />;
  }
}

export function ServicesSection() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveService(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-t border-[rgba(198,163,106,0.20)] bg-obsidian py-24 md:py-32 lg:py-36"
    >
      {/* Layered burgundy + subtle gold radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[960px] -translate-x-1/2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(37,9,9,0.72) 0%, rgba(198,163,106,0.05) 38%, rgba(16,16,16,0) 74%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            id="services-heading"
            eyebrow="Capabilities"
            title={
              <>
                Everything Your Brand{" "}
                <span className="text-gold">Needs to Grow.</span>
              </>
            }
            description="Integrated creative, marketing, and engineering disciplines working together under one roof."
          />

          <FadeIn delay={0.18}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:text-gold"
            >
              <span>Discuss a Custom Scope</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>

        {/* 8 Services Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <FadeIn key={service.slug} delay={Math.min(idx * 0.05, 0.3)}>
              <button
                type="button"
                onClick={() => setActiveService(service)}
                className="group flex h-full w-full flex-col justify-between rounded-[20px] border border-[rgba(198,163,106,0.20)] bg-void/70 p-7 text-left transition-all duration-400 hover:-translate-y-1 hover:border-gold/55 hover:bg-charcoal"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.04] transition-all duration-300 group-hover:border-gold/65 group-hover:bg-gold/[0.1]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="text-[10.5px] font-medium tracking-[0.24em] text-ash transition-colors group-hover:text-gold">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-ivory transition-colors duration-300 group-hover:text-gold-light">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] leading-[1.7] text-silver">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 border-t border-white/[0.07] pt-4 text-[10.5px] font-medium tracking-[0.2em] text-silver uppercase transition-colors duration-300 group-hover:border-gold/25 group-hover:text-gold">
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Slide-Over Drawer */}
      <AnimatePresence>
        {activeService && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            className="fixed inset-0 z-[80] flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveService(null)}
              className="absolute inset-0 bg-void/78 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/[0.1] bg-[#0a0a0a] p-7 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
                  <div className="inline-flex items-center gap-3">
                    <span className="text-[11px] font-medium tracking-[0.24em] text-gold">
                      SERVICE {activeService.number}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    aria-label="Close service details"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/35 bg-gold/[0.06]">
                  <ServiceIcon
                    icon={activeService.icon}
                    className="h-6 w-6 text-gold stroke-[1.4]"
                  />
                </div>

                <h3
                  id="service-drawer-title"
                  className="mt-6 text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-ivory sm:text-3xl"
                >
                  {activeService.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.8] text-silver">
                  {activeService.fullDescription}
                </p>

                <div className="mt-9">
                  <h4 className="text-[10.5px] font-medium tracking-[0.24em] text-gold uppercase">
                    Core Capabilities
                  </h4>
                  <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                    {activeService.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center justify-between py-3.5 text-sm text-ivory/90"
                      >
                        <span>{cap}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-white/[0.08] bg-void/60 p-5">
                  <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                    Best Suited For
                  </p>
                  <p className="mt-2 text-sm leading-[1.65] text-silver">
                    {activeService.idealFor}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    activeService.title
                  )}`}
                  onClick={() => setActiveService(null)}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 text-[11px] font-semibold tracking-[0.2em] text-void uppercase transition-all duration-300 hover:bg-gold-light"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
