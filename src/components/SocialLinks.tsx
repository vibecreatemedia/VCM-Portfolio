"use client";

import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { SITE_CONFIG, type SocialItem } from "@/data/site";

function SocialIcon({ icon }: { icon: SocialItem["icon"] }) {
  switch (icon) {
    case "instagram":
      return <Instagram size={20} strokeWidth={1.65} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin size={20} strokeWidth={1.65} aria-hidden="true" />;
    case "facebook":
      return <Facebook size={20} strokeWidth={1.65} aria-hidden="true" />;
    case "youtube":
      return <Youtube size={20} strokeWidth={1.65} aria-hidden="true" />;
  }
}

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div
      className={`inline-flex items-center gap-4 ${className}`}
      role="list"
      aria-label="VibeCreate Media social media profiles"
    >
      {SITE_CONFIG.social.map((item) => (
        <a
          key={item.icon}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow VibeCreate Media on ${item.label} (opens in a new tab)`}
          title={item.label}
          className="inline-flex items-center justify-center bg-transparent text-[#A1A1AA] transition-all duration-[250ms] ease-out hover:scale-110 hover:text-[#C6A36A] focus-visible:text-[#C6A36A]"
        >
          <SocialIcon icon={item.icon} />
        </a>
      ))}
    </div>
  );
}
