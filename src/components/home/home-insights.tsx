import Link from "next/link";
import { BadgeCheck, FlaskConical, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const articles: Array<{
  title: string;
  summary: string;
  details: string;
  icon: LucideIcon;
}> = [
  {
    title: "Nitrosamine impurities: what drug manufacturers need to test for",
    summary: "A practical overview of risk assessment, sample preparation and reporting expectations for pharmaceutical products.",
    details: "18 Dec 2025 · 5 min read",
    icon: FlaskConical,
  },
  {
    title: "FSSAI testing requirements for packaged food: a practical guide",
    summary: "Key checks for safety, composition and compliance when preparing packaged food products for the Indian market.",
    details: "04 Dec 2025 · 6 min read",
    icon: Utensils,
  },
  {
    title: "How to choose an NABL-accredited lab for your products",
    summary: "The questions to ask about scope, methods, documentation and turnaround before sending your next sample.",
    details: "21 Nov 2025 · 4 min read",
    icon: BadgeCheck,
  },
];

export function HomeInsights() {
  return (
    <section className="border-t border-[#e6f0f8] bg-[#f3f8fc]">
      <div className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
        <div className="relative">
          <AnimatedSectionHeading className="text-center text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">
            Insights &amp; Regulatory Updates
          </AnimatedSectionHeading>
          <Link className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-[14px] font-bold text-[#16385f] transition-colors hover:text-[#B9D3F1] lg:inline-flex" href="/insights">
            View all articles <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              className="group min-h-[164px] rounded-[12px] border border-transparent bg-white px-7 py-7 transition-all duration-500 ease-in-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D3E4FC] hover:shadow-[0_14px_30px_rgba(22,56,95,0.12)] motion-reduce:transform-none"
              key={article.title}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#D3E4FC] text-[#16385f] transition-colors duration-300 group-hover:bg-[#16385f] group-hover:text-white sm:h-12 sm:w-12">
                <article.icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-[18px] font-bold leading-[1.35] tracking-[-0.02em] text-[#16385f]">{article.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-[#40526a]">{article.summary}</p>
              <p className="mt-4 text-[13px] font-semibold text-[#16385f]">{article.details}</p>
            </article>
          ))}
        </div>

        <Link className="mt-8 inline-flex text-[14px] font-bold text-[#16385f] transition-colors hover:text-[#B9D3F1] lg:hidden" href="/insights">
          View all articles <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </div>
    </section>
  );
}
