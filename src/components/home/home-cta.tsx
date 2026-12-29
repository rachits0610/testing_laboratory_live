import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

export function HomeCta() {
  return (
    <section className="border-y border-[#c9dcef] bg-[#f3f8fc] text-[#16385f]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-[52px] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-[650px]">
          <p className="mb-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#16385f]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            Trusted testing support
          </p>
          <AnimatedSectionHeading className="text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">Have A Sample To Test?</AnimatedSectionHeading>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[1.55] text-[#40526a]">Speak to our team for pricing, methods and turnaround times. We will help you choose the right testing package for your sample.</p>
          <p className="mt-5 text-[14px] font-semibold text-[#16385f]">NABL-accredited · Clear reports · On-time turnaround</p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#D3E4FC] px-4 text-[13px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none sm:min-h-12 sm:px-6 sm:text-[14px]" href="/contact">
            Request a Quote <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </Link>
          <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-[#D3E4FC] bg-white px-4 text-[13px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B9D3F1] hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none sm:min-h-12 sm:px-6 sm:text-[14px]" href="tel:+918447498882">
            <PhoneCall aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
            Call our team
          </a>
        </div>
      </div>
    </section>
  );
}
