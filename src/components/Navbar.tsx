"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/projects")) setActiveSection("work");
      else if (pathname.startsWith("/contact")) setActiveSection("contact");
      else setActiveSection("");
      return;
    }

    const sectionIds = ["work", "about", "testimonials", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    const handleTop = () => {
      if (window.scrollY < 240) setActiveSection("");
    };
    window.addEventListener("scroll", handleTop, { passive: true });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener("scroll", handleTop);
    };
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[rgba(198,163,106,0.20)] bg-void/78 py-4 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 md:px-10 lg:px-12">
          <BrandLogo />

          {/* Right-aligned Navigation + CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <nav
              aria-label="Primary navigation"
              className="flex h-[42px] items-center gap-7 rounded-full border border-[rgba(198,163,106,0.38)] bg-void/30 px-6 backdrop-blur-sm transition-colors duration-300 hover:border-gold/65"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    className={`group relative py-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-ivory"
                        : "text-silver hover:text-ivory"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1px] origin-left bg-gold transition-transform duration-300 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <MagneticButton strength={0.14}>
              <Link
                href="/contact"
                className="group inline-flex h-[42px] items-center gap-2.5 rounded-full border border-[rgba(198,163,106,0.38)] bg-void/30 px-5 text-[10px] font-medium tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-gold hover:text-void"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-void/50 text-ivory backdrop-blur-md transition-colors hover:border-gold/60 hover:text-gold lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-void/98 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.sectionId}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between border-b border-white/[0.07] py-4 transition-colors ${
                      activeSection === item.sectionId
                        ? "text-gold"
                        : "text-ivory hover:text-gold"
                    }`}
                  >
                    <span className="text-2xl font-light tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.2em] text-ash">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className="space-y-5"
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold bg-gold px-6 py-4 text-[11px] font-semibold tracking-[0.18em] text-void uppercase transition-colors hover:bg-gold-light"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-between text-[11px] text-ash">
                <span>{SITE_CONFIG.email}</span>
                <span className="tracking-[0.16em] text-gold/80 uppercase">
                  VibeCreate Media
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
