"use client";

import { useEffect, useRef, useState } from "react";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const experienceStats = [
  { value: 27, suffix: "+", label: "Years of analytical experience", accent: "text-[#16385f]" },
  { value: 500, suffix: "+", label: "Clients served across India", accent: "text-[#7b73d8]" },
  { value: 3, suffix: " days", label: "Maximum report turnaround", accent: "text-[#2c8b72]" },
  { value: 2, suffix: "", label: "Laboratory sites in Delhi NCR", accent: "text-[#d18a3a]" },
];

export function HomeExperienceStrip() {
  return (
    <section aria-label="Laboratory experience" className="bg-[#F3F8FC] px-5 py-[58px] sm:px-8 lg:px-10">
      <div className="w-full">
        <AnimatedSectionHeading className="text-center text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">
          Built For Reliable Testing
        </AnimatedSectionHeading>

        <dl className="mx-auto mt-10 grid w-full max-w-[1360px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {experienceStats.map((stat) => (
          <div className="stat-card min-h-[185px] overflow-hidden rounded-[24px] border border-[#d6e5f0] p-7 transition-all duration-500 ease-in-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D3E4FC] hover:shadow-[0_14px_30px_rgba(22,56,95,0.12)] motion-reduce:transform-none sm:min-h-[195px]" key={stat.label}>
            <dt className={`text-[54px] font-medium leading-none tracking-[-0.065em] sm:text-[68px] lg:text-[78px] ${stat.accent}`}>
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </dt>
            <dd className="mt-5 max-w-[230px] text-[16px] leading-[1.45] text-[#16385f]">{stat.label}</dd>
          </div>
        ))}
        </dl>
      </div>
    </section>
  );
}

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const numberRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const frame = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(frame);
    }

    const duration = 1100;
    const startTime = performance.now();
    let animationFrame = 0;

    const update = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * easedProgress));

      if (progress < 1) animationFrame = requestAnimationFrame(update);
    };

    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, value]);

  return (
    <span ref={numberRef}>
      {displayValue}
      {suffix ? <span className={suffix.trim() === "+" ? "ml-1" : "ml-2 text-[0.48em] tracking-normal"}>{suffix.trim()}</span> : null}
    </span>
  );
}
