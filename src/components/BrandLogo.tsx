import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  size?: "nav" | "footer";
}

export function BrandLogo({ className = "", size = "nav" }: BrandLogoProps) {
  const isFooter = size === "footer";

  return (
    <Link
      href="/"
      aria-label="VibeCreate Media — Home"
      className={`group inline-flex items-center select-none focus-visible:outline-none ${className}`}
    >
      <Image
        src="/images/vibecreate-logo.png"
        alt="VibeCreate Media"
        width={1171}
        height={1015}
        priority={!isFooter}
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
          isFooter ? "h-20 md:h-24" : "h-12 md:h-[52px]"
        }`}
      />
    </Link>
  );
}
