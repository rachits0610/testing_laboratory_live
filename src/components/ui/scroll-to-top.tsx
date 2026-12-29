"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const handleScroll = () => setIsVisible(window.scrollY > 420);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <a
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-5 z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_14px_rgba(22,56,95,0.25)] transition-all duration-300 hover:scale-110 hover:bg-[#1fba59] hover:shadow-[0_8px_18px_rgba(37,211,102,0.35)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 motion-reduce:transform-none sm:bottom-8 sm:right-8"
        href="https://wa.me/918447498882"
        rel="noreferrer"
        target="_blank"
        title="Chat on WhatsApp"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89c0 2.096.547 4.142 1.588 5.945L.057 24l6.304-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.89a11.821 11.821 0 0 0-3.478-8.416" />
        </svg>
      </a>
      <button
        aria-label="Back to top"
        className={`fixed bottom-[76px] right-5 z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#D3E4FC] text-[#16385f] shadow-[0_6px_14px_rgba(22,56,95,0.25)] transition-all duration-300 hover:scale-110 hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.28)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3E4FC] focus-visible:ring-offset-2 motion-reduce:transform-none sm:bottom-[84px] sm:right-8 ${
          isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        onClick={scrollToTop}
        title="Back to top"
        type="button"
      >
        <ArrowUp aria-hidden="true" className="h-5 w-5" strokeWidth={2.2} />
      </button>
    </>
  );
}
