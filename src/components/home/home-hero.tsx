"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";

import { CustomSelect } from "@/components/ui/custom-select";
import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const trustBadges = [
  "NABL Accredited",
  "Drugs & Cosmetics Act Approved",
  "BIS",
  "FSSAI",
  "MoEF Compliant",
];

export function HomeHero() {
  return (
    <section
      className="bg-[#f3f8fc] bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(243, 248, 252, 0.78) 0%, rgba(243, 248, 252, 0.62) 32%, rgba(243, 248, 252, 0.18) 68%, rgba(243, 248, 252, 0.04) 100%), url('/img/laboratory-hero-v2.png')",
      }}
    >
      <div className="hero-grid grid items-center gap-10 px-5 py-12 sm:gap-14 sm:py-14 lg:min-h-[calc(97vh-213px)] lg:grid-cols-2 lg:px-10 lg:py-[9.6px]">
        <div className="hero-left-content max-w-[700px]">
          <AnimatedSectionHeading
            as="h1"
            className="mt-0 max-w-[680px] text-[38px] font-bold leading-[1.15] tracking-[-0.035em] text-[#16385f] sm:text-[48px] lg:text-[56px]"
          >
            Accurate, Accredited Testing For Pharma, Food, Cosmetics And Water.
          </AnimatedSectionHeading>
          <p className="hero-description mt-6 max-w-[650px] text-[18px] leading-[1.7] text-[#344861]">
            For over 27 years, manufacturers, hospitals and government
            procurement bodies have relied on our NABL-accredited lab for
            reliable results and clear reports, delivered on time.
          </p>

          <div className="hero-actions mt-6 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-[7px] bg-[#D3E4FC] px-4 text-[13px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none sm:min-h-12 sm:px-6 sm:text-[15px]"
              href="/contact"
            >
              Request a Quote
            </Link>
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-[7px] border border-[#D3E4FC] bg-white px-4 text-[13px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B9D3F1] hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none sm:min-h-12 sm:px-6 sm:text-[15px]"
              href="https://wa.me/918447498882"
              rel="noreferrer"
              target="_blank"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="hero-trust-badges mt-8 flex flex-wrap gap-2.5">
            {trustBadges.map((badge) => (
              <span
                className="inline-flex min-h-9 items-center rounded-full border border-[#c9d6e4] bg-white px-3.5 text-[13px] font-bold text-[#173454]"
                key={badge}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}

function QuoteForm() {
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const testingRequired = String(formData.get("testing-required") ?? "").trim();
    const nextErrors: Record<string, boolean> = {};

    if (!name) nextErrors.name = true;
    if (!company) nextErrors.company = true;
    if (!phone) {
      nextErrors.phone = true;
    } else if (!/^[+]?\d[\d\s()-]{8,}$/.test(phone)) {
      nextErrors.phone = true;
    }
    if (!testingRequired) nextErrors["testing-required"] = true;

    setErrors(nextErrors);
  }

  return (
    <div className="hero-quote-form w-full max-w-[620px] rounded-[14px] border border-[#c9dcef] bg-white p-7 shadow-[0_16px_35px_rgba(22,56,95,0.07)] md:justify-self-center lg:justify-self-center xl:w-[60%] xl:justify-self-end">
      <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#16385f]">
        Get A Quote In 24 Hours
      </h2>

      <form className="mt-4 space-y-2" noValidate onSubmit={handleSubmit}>
        <FormField error={errors.name} label="Name" name="name" placeholder="Your name" />
        <FormField error={errors.company} label="Company" name="company" placeholder="Company name" />
        <FormField error={errors.phone} label="Phone" name="phone" placeholder="+91" type="tel" />
        <div className="block text-[14px] font-semibold text-[#102e50]">
          <span id="testing-required-label">
            Testing required <span className="text-red-600" aria-hidden="true">*</span>
          </span>
          <CustomSelect
            defaultValue="pharmaceuticals"
            id="testing-required"
            label="Testing required"
            name="testing-required"
            options={[
              { label: "Pharmaceuticals", value: "pharmaceuticals" },
              { label: "Food", value: "food" },
              { label: "Cosmetics", value: "cosmetics" },
              { label: "Water", value: "water" },
            ]}
            error={Boolean(errors["testing-required"])}
          />
        </div>
        <button
          className="mt-1 h-11 w-full cursor-pointer rounded-[7px] bg-[#D3E4FC] text-[13px] font-bold text-[#16385f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B9D3F1] hover:shadow-[0_8px_18px_rgba(22,56,95,0.15)] motion-reduce:transform-none sm:h-12 sm:text-[15px]"
          type="submit"
        >
          Send enquiry
        </button>
      </form>
    </div>
  );
}

function FormField({
  error,
  label,
  name,
  placeholder,
  type = "text",
}: {
  error?: boolean;
  label: string;
  name: string;
  placeholder: string;
  type?: "text" | "tel";
}) {
  return (
    <label className="block text-[14px] font-semibold text-[#102e50]" htmlFor={name}>
      {label} <span className="text-red-600" aria-hidden="true">*</span>
      <input
        aria-invalid={Boolean(error)}
        className={`mt-2 block h-10 w-full rounded-[7px] border px-3.5 text-[14px] font-medium text-[#1d2940] outline-none placeholder:text-[#7b8490] focus:border-[#D3E4FC] focus:ring-2 focus:ring-[#D3E4FC]/20 ${error ? "border-red-500" : "border-[#c9dcef]"}`}
        id={name}
        name={name}
        placeholder={placeholder}
        required
        type={type}
      />
    </label>
  );
}
