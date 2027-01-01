import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INSIGHTS } from "@/data/site";
import { FinalCtaSection } from "@/components/FinalCtaSection";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: "Insight Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((a) => a.slug !== article.slug);

  return (
    <>
      <article className="bg-void px-6 pb-24 pt-36 md:px-10 md:pt-44 lg:px-12">
        <div className="mx-auto max-w-[920px]">
          <Link
            href="/#insights"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-silver uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[10.5px] font-medium tracking-[0.24em] uppercase">
            <span className="text-gold">{article.category}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="text-silver">{article.label}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="text-ash">{article.readTime}</span>
          </div>

          <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ivory">
            {article.title}
          </h1>

          <p className="mt-5 text-[16.5px] leading-[1.8] text-silver">
            {article.excerpt}
          </p>

          <div className="relative mt-11 aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-obsidian">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              sizes="(max-width: 920px) 94vw, 920px"
              className="object-cover"
              priority
            />
          </div>

          <div className="mt-14 space-y-11">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-ivory md:text-[26px]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[16px] font-light leading-[1.9] text-silver"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-14 rounded-[22px] border border-gold/25 bg-obsidian p-7 md:p-9">
            <h2 className="text-[10.5px] font-medium tracking-[0.26em] text-gold uppercase">
              Key Takeaways
            </h2>
            <ul className="mt-5 space-y-3.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] leading-[1.7] text-ivory/90"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Insights */}
          <div className="mt-20 border-t border-white/[0.08] pt-12">
            <p className="text-[10.5px] font-medium tracking-[0.26em] text-ash uppercase">
              Continue Reading
            </p>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group rounded-[18px] border border-white/[0.08] bg-obsidian p-6 transition-colors hover:border-gold/45"
                >
                  <p className="text-[10px] font-medium tracking-[0.2em] text-gold uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-3 text-lg font-medium leading-[1.35] text-ivory transition-colors group-hover:text-gold-light">
                    {item.title}
                  </h3>
                  <div className="mt-5 inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.2em] text-silver uppercase group-hover:text-gold">
                    <span>Read Insight</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
