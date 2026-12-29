"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type AnimatedSectionHeadingProps = {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
};

export function AnimatedSectionHeading({ children, className = "", as = "h2" }: AnimatedSectionHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  const Heading = as;

  return (
    <Heading ref={headingRef} className={`${className} ${isVisible ? "section-heading-pop" : "opacity-0"}`}>
      {children}
    </Heading>
  );
}
