import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Connect with VibeCreate Media to discuss branding, website design, performance marketing, automation, or custom software solutions.",
};

export default function ContactPage() {
  return (
    <section className="relative min-h-[100svh] bg-void px-6 pb-28 pt-36 md:px-10 md:pt-44 lg:px-12">
      {/* Subtle deep burgundy + champagne ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[520px] w-[860px] -translate-x-1/2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(ellipse, rgba(37,9,9,0.75) 0%, rgba(198,163,106,0.08) 38%, rgba(5,5,5,0) 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1260px]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-silver uppercase transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back Home</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-gold/70" />
              <span className="text-[10.5px] font-medium tracking-[0.28em] text-gold uppercase">
                Start a Conversation
              </span>
            </div>

            <h1 className="mt-6 text-[clamp(2.35rem,4.6vw,3.9rem)] font-medium leading-[1.07] tracking-[-0.032em] text-ivory">
              Let&apos;s Build Something{" "}
              <span className="font-serif text-[1.06em] font-normal italic text-gold">
                Remarkable
              </span>
              <span className="text-gold">.</span>
            </h1>

            <p className="mt-6 max-w-md text-[15.5px] leading-[1.8] text-silver">
              Share your objectives, scope, or challenge. Whether you need a
              flagship website, performance campaigns, or intelligent
              automation, our team starts with clarity.
            </p>

            <div className="mt-10 space-y-6 border-t border-[rgba(198,163,106,0.20)] pt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.05] text-gold">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 block text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.05] text-gold">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                    Contact Number
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1 block text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <a
                  href={SITE_CONFIG.mapsPinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Vibe Create Media office location on Google Maps (opens in a new tab)"
                  title="Open in Google Maps"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.05] text-gold transition-all duration-[250ms] hover:scale-105 hover:border-gold hover:bg-gold hover:text-void"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </a>
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                    Office Address
                  </p>
                  <a
                    href={SITE_CONFIG.mapsPinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-start gap-1.5 max-w-sm text-sm leading-[1.68] text-silver transition-colors hover:text-gold"
                  >
                    <span>{SITE_CONFIG.address}</span>
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                  Social Profiles
                </p>
                <div className="mt-3">
                  <SocialLinks />
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="mt-8 overflow-hidden rounded-[20px] border border-[rgba(198,163,106,0.20)] bg-obsidian">
              <iframe
                src={SITE_CONFIG.mapsEmbedUrl}
                title="Vibe Create Media Office Location — Latur"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[220px] w-full border-0 grayscale contrast-[1.08] brightness-[0.86] transition-all duration-500 hover:grayscale-0 hover:brightness-100"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-[24px] border border-white/[0.08] bg-obsidian" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
