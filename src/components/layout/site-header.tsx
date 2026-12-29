"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#c9dcef] bg-white text-[#1d2940]">
      <div
        className={`top-area hidden overflow-hidden text-[13px] font-medium leading-none text-white transition-[max-height,opacity] duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] md:block ${
          isScrolled ? "max-h-0 opacity-0" : "max-h-[33px] opacity-100"
        }`}
      >
        <div className="flex min-h-[33px] items-center justify-between gap-6 px-5 lg:px-10">
          <address className="not-italic">{siteConfig.address}</address>
          <div className="hidden items-center gap-7 md:flex">
            <a className="transition-opacity hover:opacity-80" href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>
              {siteConfig.phone}
            </a>
            <a className="transition-opacity hover:opacity-80" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div className="flex min-h-[64px] items-center justify-between gap-4 px-5 sm:min-h-[80px] sm:gap-6 lg:px-10">
        <Link className="flex min-w-0 shrink items-center gap-2 sm:gap-3" href="/" aria-label={siteConfig.name}>
          <Image alt="" className="h-11 w-11 shrink-0 rounded-[9px] object-contain sm:h-[55px] sm:w-[55px] sm:rounded-[10px]" height={55} priority src="/logo.png" width={55} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] font-bold tracking-[-0.02em] sm:text-[17px]">{siteConfig.name}</span>
            <span className="hidden text-[12px] text-[#40526a] min-[400px]:block">(ND) Pvt. Ltd. · NABL Accredited</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-[17.5px] font-semibold xl:flex">
          {siteConfig.navigation.map((item) => (
            <Link className="whitespace-nowrap transition-colors hover:text-[#16385f]" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="hidden shrink-0 rounded-[8px] bg-[#D3E4FC] px-5 py-3 text-[14px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none xl:inline-flex"
          href="/contact"
        >
          Request a Quote
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#c9dcef] text-[#16385f] xl:hidden sm:h-11 sm:w-11"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>
      </div>

      <nav
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[60] min-h-screen overflow-y-auto bg-white px-5 py-6 transition-transform duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          isMenuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        id="mobile-navigation"
        inert={!isMenuOpen}
      >
          <div className="flex justify-end">
            <button
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#c9dcef] text-[24px] leading-none text-[#16385f]"
              onClick={() => setIsMenuOpen(false)}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-1 text-[18px] font-semibold text-[#1d2940]">
            {siteConfig.navigation.map((item) => (
              <Link
                className="rounded-[7px] px-3 py-3 transition-colors hover:bg-[#f3f8fc] hover:text-[#16385f]"
                href={item.href}
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
      </nav>
    </header>
  );
}
