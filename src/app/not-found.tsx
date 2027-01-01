import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] flex-col items-center justify-center bg-void px-6 text-center">
      <p className="text-[10.5px] font-medium tracking-[0.3em] text-gold uppercase">
        Error 404
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-ivory sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-silver">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-gold/55 px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-gold hover:text-void"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
