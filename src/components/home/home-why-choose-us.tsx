import { FileCheck2, ListChecks, Microscope, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const reasons: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Accredited and approved",
    description: "NABL accredited and approved under the Drugs & Cosmetics Act, with BIS and FSSAI recognition. Certificate no. [NABL CERT. NO.]",
    icon: ShieldCheck,
  },
  {
    title: "Standard methods",
    description: "Testing to IP, BP, USP, FSSAI and IS methods, with documented quality control at every step.",
    icon: ListChecks,
  },
  {
    title: "Modern instruments",
    description: "FTIR, AAS, GC-MS/MS, ICP-MS, HPLC and LC-MS/MS operated by experienced analysts.",
    icon: Microscope,
  },
  {
    title: "Clear, on-time reports",
    description: "Easy-to-read certificates of analysis and a named contact for every order.",
    icon: FileCheck2,
  },
];

export function HomeWhyChooseUs() {
  return (
    <section className="bg-[#D3E4FC] text-[#16385f]">
      <div className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
        <div className="mx-auto max-w-[680px] text-center">
          <AnimatedSectionHeading className="mt-0 text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">
            Results You Can Submit With Confidence
          </AnimatedSectionHeading>
          <p className="mx-auto mt-5 max-w-[620px] text-[17px] font-medium leading-[1.6] text-[#40526a]">
            Our reports are accepted by regulators, government procurement bodies and leading hospitals across India.
          </p>
        </div>

        <div className="mx-auto mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <article
              className="group rounded-[12px] bg-white p-7 transition-all duration-500 ease-in-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#f8fbff] hover:shadow-[0_14px_30px_rgba(22,56,95,0.2)] motion-reduce:transform-none"
              key={reason.title}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#D3E4FC] text-[#16385f] transition-colors duration-300 group-hover:bg-[#16385f] group-hover:text-white sm:h-12 sm:w-12">
                <reason.icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-[18px] font-bold leading-[1.3] tracking-[-0.02em] text-[#16385f]">{reason.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#40526a]">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
