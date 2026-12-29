import Link from "next/link";

import { siteConfig } from "@/config/site";

const serviceLinks = [
  ["Pharmaceuticals", "/#testing-services"],
  ["Herbal & Ayurvedic Products", "/#testing-services"],
  ["Food Products", "/#testing-services"],
  ["Water", "/#testing-services"],
  ["Cosmetics", "/#testing-services"],
  ["Transformer Oil Testing", "/#testing-services"],
  ["Environmental Testing", "/#testing-services"],
];

const footerLinks = [
  ["Directors", "/about"],
  ["Clients", "/clients"],
  ["Certificates", "/accreditations"],
  ["Training", "/training"],
  ["Latest News", "/insights"],
  ["Testimonials", "/#clients"],
  ["Enquiry", "/contact"],
  ["Contact Us", "/contact"],
];

export function SiteFooter() {
  return (
    <footer className="top-area text-[#d8e2ee]">
      <div className="px-5 pb-7 pt-11 lg:px-10 lg:pt-[43px]">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.45fr_1fr_1.1fr_0.9fr] lg:gap-8">
          <div>
            <h2 className="max-w-[260px] text-[16px] font-bold leading-[1.35] text-white">{siteConfig.name} (ND) Pvt. Ltd.</h2>
            <p className="mt-4 max-w-[260px] text-[14px] leading-[1.6]">NABL-accredited pharmaceutical and analytical testing laboratory in Delhi NCR.</p>
          </div>

          <div className="text-[14px] leading-[1.65]">
            <h2 className="text-[14px] font-bold text-white">Patparganj lab</h2>
            <address className="mt-3 not-italic">{siteConfig.address}</address>
            <p className="mt-4 font-bold text-white">[Second lab name]</p>
            <p className="mt-2">[Second lab address]</p>
          </div>

          <div className="text-[14px] leading-[1.8]">
            <h2 className="text-[14px] font-bold text-white">Contact</h2>
            <div className="mt-3">
              <a className="block hover:text-white" href="tel:+918447498882">{siteConfig.phone}</a>
              <a className="block hover:text-white" href="tel:+919811110632">+91 98111 10632</a>
              <a className="block hover:text-white" href="tel:01140520672">011-4052 0672</a>
              <a className="block hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </div>

          <div className="text-[14px] leading-[1.9]">
            <h2 className="text-[14px] font-bold text-white">Our services</h2>
            <nav aria-label="Services navigation" className="mt-3">
              {serviceLinks.map(([label, href]) => (
                <Link className="block transition-colors hover:text-white" href={href} key={href + label}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="text-[14px] leading-[1.9]">
            <h2 className="text-[14px] font-bold text-white">Links</h2>
            <nav aria-label="Footer navigation" className="mt-2">
              {footerLinks.map(([label, href]) => (
                <Link className="block transition-colors hover:text-white" href={href} key={href + label}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/30 pt-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.copyrightYear} {siteConfig.name} (ND) Pvt. Ltd. All rights reserved.</p>
          <p>
            <Link className="hover:text-white" href="/privacy">Privacy policy</Link>
            <span className="px-1.5">·</span>
            <Link className="hover:text-white" href="/terms">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
