"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export function GsapMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const scrollToHash = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;

      event.preventDefault();
      gsap.to(window, {
        duration: 1.1,
        ease: "power3.inOut",
        overwrite: true,
        scrollTo: { y: target, offsetY: 110, autoKill: true },
        onComplete: () => window.history.pushState({}, "", url.hash),
      });
    };

    document.addEventListener("click", scrollToHash);

    return () => {
      document.removeEventListener("click", scrollToHash);
    };
  }, [pathname]);

  return children;
}
