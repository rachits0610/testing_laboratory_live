import Link from "next/link";
import { Atom, Droplets, Factory, Leaf, Microscope, Pill, Sparkles, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const testingServices: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Pharmaceuticals",
    description: "Raw materials, APIs and finished products tested to pharmacopoeial standards.",
    icon: Pill,
  },
  {
    title: "Nitrosamine (NDMA) testing",
    description: "Detection of nitrosamine impurities in drug substances and products.",
    icon: Atom,
  },
  {
    title: "Microbiology",
    description: "Microbial limits, sterility and pathogen testing for drugs, foods and cosmetics.",
    icon: Microscope,
  },
  {
    title: "Herbal & Ayurvedic",
    description: "Plant material specifications, chemical tests and assays for herbal products.",
    icon: Leaf,
  },
  {
    title: "Food products",
    description: "Physicochemical, heavy metals, pesticide residue and additives, to FSSAI norms.",
    icon: Utensils,
  },
  {
    title: "Cosmetics",
    description: "Safety and quality testing of cosmetics as required under the Drugs & Cosmetics Act.",
    icon: Sparkles,
  },
  {
    title: "Water",
    description: "Drinking, packaged, process and wastewater testing to BIS standards.",
    icon: Droplets,
  },
  {
    title: "Transformer oil & environmental",
    description: "Transformer oil analysis plus air, soil and effluent testing for compliance.",
    icon: Factory,
  },
];

export function HomeTestingServices() {
  return (
    <section className="bg-white" id="testing-services">
      <div className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
        <div className="mx-auto max-w-[700px] text-center">
          <AnimatedSectionHeading className="mt-0 text-[32px] font-bold leading-[1.15] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">
            Complete Testing Under One Roof
          </AnimatedSectionHeading>
          <p className="mx-auto mt-4 text-[17px] leading-[1.55] text-[#40526a]">
            From raw materials to finished products, we test to Indian and international standards, including IP, BP, USP, FSSAI and BIS methods.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testingServices.map((service) => (
            <article
              className="group flex min-h-[262px] flex-col rounded-[12px] border border-[#c9dcef] bg-white px-7 py-7 transition-all duration-500 ease-in-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D3E4FC] hover:shadow-[0_14px_30px_rgba(22,56,95,0.12)] motion-reduce:transform-none"
              key={service.title}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#D3E4FC] text-[#16385f] transition-colors duration-300 group-hover:bg-[#16385f] group-hover:text-white sm:h-12 sm:w-12">
                <service.icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-[18px] font-bold leading-[1.25] tracking-[-0.02em] text-[#16385f]">{service.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#40526a]">{service.description}</p>
              <Link className="mt-auto pt-4 text-[14px] font-bold text-[#16385f] transition-colors group-hover:text-[#102e50] hover:text-[#102e50]" href="/contact">
                Learn more <span aria-hidden="true" className="inline-block transition-transform duration-300 ease-out group-hover:-rotate-45 motion-reduce:transform-none">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
