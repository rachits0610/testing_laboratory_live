import { ClipboardList, FileCheck2, FlaskConical, PackageCheck } from "lucide-react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const processSteps = [
  {
    number: "01",
    title: "Request a quote",
    description: "Share your product and tests needed by form, phone or WhatsApp.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Send your sample",
    description: "Courier or drop it at our Patparganj lab with the sample form.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "We test",
    description: "Analysis by qualified chemists and microbiologists to the agreed method.",
    icon: FlaskConical,
  },
  {
    number: "04",
    title: "Receive your report",
    description: "Get your signed certificate of analysis by email and hard copy.",
    icon: FileCheck2,
  },
];

export function HomeHowItWorks() {
  return (
    <section className="bg-[#f3f8fc]">
      <div className="mx-auto max-w-[1440px] px-5 py-[58px] lg:px-10">
        <AnimatedSectionHeading className="text-center text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">How It Works</AnimatedSectionHeading>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li
              className="group relative min-h-[220px] rounded-[16px] border border-[#dbe8f3] bg-white px-7 py-7 transition-all duration-500 ease-in-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D3E4FC] hover:shadow-[0_14px_30px_rgba(22,56,95,0.12)] motion-reduce:transform-none"
              key={step.number}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#D3E4FC] text-[#16385f] transition-colors duration-300 group-hover:bg-[#16385f] group-hover:text-white sm:h-12 sm:w-12">
                  <step.icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
                </div>
                <p className="font-mono text-[13px] font-bold leading-none tracking-[0.08em] text-[#7b8fa6]">{step.number}</p>
              </div>
              <h3 className="mt-5 text-[18px] font-bold leading-[1.25] tracking-[-0.02em] text-[#16385f]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#40526a]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
