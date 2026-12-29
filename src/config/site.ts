export const siteConfig = {
  name: "Standard Analytical Laboratory",
  shortName: "SAL",
  description: "Standard Analytical Laboratory — NABL accredited testing services.",
  url: "http://localhost:3000",
  address: "69, Functional Industrial Estate, Patparganj, Delhi-110092",
  phone: "+91 84474 98882",
  email: "info@testinglaboratoryindia.com",
  copyrightYear: new Date().getFullYear(),
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Accreditations", href: "/accreditations" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
