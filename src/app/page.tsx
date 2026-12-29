import { HomeHero } from "@/components/home/home-hero";
import { HomeExperienceStrip } from "@/components/home/home-experience-strip";
import { HomeTestingServices } from "@/components/home/home-testing-services";
import { HomeWhyChooseUs } from "@/components/home/home-why-choose-us";
import { HomeHowItWorks } from "@/components/home/home-how-it-works";
import { HomeTrustedBy } from "@/components/home/home-trusted-by";
import { HomeInsights } from "@/components/home/home-insights";
import { HomeCta } from "@/components/home/home-cta";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata(
  "Home | NABL Accredited Testing Laboratory in Delhi NCR",
  "Standard Analytical Laboratory provides NABL-accredited pharmaceutical, food, cosmetics, water and environmental testing with clear reports and reliable turnaround.",
  ["NABL accredited laboratory", "analytical testing laboratory", "pharmaceutical testing", "food testing", "Delhi NCR laboratory"],
);

export default function HomePage() {
  return (
    <main className="flex-1">
      <HomeHero />
      <HomeExperienceStrip />
      <HomeTestingServices />
      <HomeWhyChooseUs />
      <HomeHowItWorks />
      <HomeTrustedBy />
      <HomeInsights />
      <HomeCta />
    </main>
  );
}
