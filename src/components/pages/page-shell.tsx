import Link from "next/link";
import { ArrowRight, CheckCircle2, FlaskConical } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

type PageShellProps = {
  eyebrow: string;
  title: string;
  intro: string;
  details: string[];
  related: Array<{ label: string; href: string }>;
};

export function PageShell({ eyebrow, title, intro, details, related }: PageShellProps) {
  return (
    <main className="bg-[#f3f8fc]">
      <section className="border-b border-[#c9dcef] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#16385f]">{eyebrow}</p>
          <AnimatedSectionHeading as="h1" className="mt-4 max-w-[760px] text-[42px] font-bold leading-[1.12] tracking-[-0.04em] text-[#16385f] sm:text-[56px]">
            {title}
          </AnimatedSectionHeading>
          <p className="mt-5 max-w-[680px] text-[18px] leading-[1.6] text-[#40526a]">{intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
        <div className="grid gap-5 md:grid-cols-3">
          {details.map((detail) => (
            <article className="rounded-[14px] border border-[#c9dcef] bg-white p-7 shadow-[0_10px_24px_rgba(22,56,95,0.06)]" key={detail}>
              <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-[#16385f]" strokeWidth={1.8} />
              <p className="mt-5 text-[16px] font-semibold leading-[1.5] text-[#16385f]">{detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-[14px] border border-[#c9dcef] bg-[#16385f] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-9">
          <div>
            <FlaskConical aria-hidden="true" className="h-7 w-7 text-[#63b6ef]" strokeWidth={1.8} />
            <h2 className="mt-4 text-[24px] font-bold">Need Help With This?</h2>
            <p className="mt-2 text-[15px] leading-[1.5] text-[#d8e2ee]">Our team can help you choose the right next step.</p>
          </div>
          <Link className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-white px-5 py-3 text-[14px] font-bold text-[#16385f] transition-colors hover:bg-[#e8f4fd] sm:mt-0" href="/contact">
            Contact our team <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
          </Link>
        </div>
        <nav aria-label="Related pages" className="mt-8 flex flex-wrap gap-3">
          {related.map((link) => (
            <Link className="inline-flex items-center gap-2 rounded-[8px] border border-[#D3E4FC] px-5 py-3 text-[14px] font-bold text-[#16385f] transition-colors hover:bg-[#e8f4fd]" href={link.href} key={link.href}>
              {link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
