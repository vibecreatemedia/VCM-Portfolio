import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialLinks";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-[rgba(198,163,106,0.20)] bg-void">
      <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="footer" />
            <p className="mt-6 max-w-sm text-sm leading-[1.75] text-silver">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-7">
              <SocialLinks />
            </div>
            <div className="mt-8 space-y-2.5">
              <p className="text-[10px] font-medium tracking-[0.24em] text-ash uppercase">
                Start a Conversation
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-sm text-ivory transition-colors hover:text-gold"
              >
                <span>{SITE_CONFIG.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="block text-sm text-silver transition-colors hover:text-gold"
              >
                {SITE_CONFIG.phone}
              </a>
              <a
                href={SITE_CONFIG.mapsPinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Vibe Create Media office location on Google Maps (opens in a new tab)"
                className="group flex max-w-xs items-start gap-2 pt-1 text-xs leading-[1.65] text-ash transition-colors hover:text-gold"
              >
                <MapPin
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-gold/80 transition-transform duration-200 group-hover:scale-110 group-hover:text-gold"
                />
                <span>{SITE_CONFIG.address}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[10.5px] font-medium tracking-[0.24em] text-gold uppercase">
              Navigation
            </h3>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <Link
                    href={link.href}
                    className="text-sm text-silver transition-colors duration-200 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h3 className="text-[10.5px] font-medium tracking-[0.24em] text-gold uppercase">
              Services
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-sm text-silver transition-colors duration-200 hover:text-ivory"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Inquiry */}
          <div className="lg:col-span-2">
            <h3 className="text-[10.5px] font-medium tracking-[0.24em] text-gold uppercase">
              Connect
            </h3>
            <ul className="mt-6 space-y-3.5">
              {SITE_CONFIG.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opens in a new tab)`}
                    className="group inline-flex items-center gap-1.5 text-sm text-silver transition-colors duration-200 hover:text-ivory"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-ash sm:flex-row sm:items-center">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-ash/80">
            Digital Marketing · Branding · Websites · Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
