import Image from "next/image";

import { AnimatedSectionHeading } from "@/components/ui/animated-section-heading";

const testimonials = [
  { quote: "Reliable results, clear reports and dependable turnaround every time we send a sample.", person: "Quality Manager, Leading Pharma Manufacturer" },
  { quote: "The team understood our testing requirements quickly and helped us keep our submission on schedule.", person: "Regulatory Affairs Lead, Food Brand" },
  { quote: "Their technical guidance and consistent documentation make them a trusted laboratory partner.", person: "R&D Head, Personal Care Company" },
  { quote: "We value the responsive communication and the confidence their reports give our procurement team.", person: "Hospital Procurement Manager" },
];

const clientLogos = [
  { name: "FSSAI", src: "/img/clients/fassai.png" },
  { name: "Reliance Industries", src: "/img/clients/Reliance.png" },
  { name: "Parle Agro", src: "/img/clients/parle.png" },
  { name: "Jaypee Cement", src: "/img/clients/jaypee.png" },
  { name: "Dabur", src: "/img/clients/dabur.png" },
  { name: "UltraTech Cement", src: "/img/clients/ultrstech.png" },
  { name: "Unistar", src: "/img/clients/unistar.png" },
  { name: "Marico", src: "/img/clients/marico.png" },
  { name: "TÜV SÜD", src: "/img/clients/TUV.png" },
  { name: "Air India", src: "/img/clients/airIndia.png" },
  { name: "Jakson", src: "/img/clients/jakson.png" },
  { name: "Revlon", src: "/img/clients/revlon.png" },
  { name: "IndianOil", src: "/img/clients/indianoil.png" },
  { name: "Bajaj Corp", src: "/img/clients/bajaj.png" },
  { name: "Asian Paints", src: "/img/clients/asianpaints.png" },
  { name: "Aquafina", src: "/img/clients/aquafina.png" },
  { name: "Bisleri", src: "/img/clients/bisleri.png" },
  { name: "Cremica", src: "/img/clients/cremica.png" },
  { name: "Linde", src: "/img/clients/linda.png" },
  { name: "Metro Group of Hospitals", src: "/img/clients/mertogoh.png" },
];

export function HomeTrustedBy() {
  return (
    <section className="bg-white">
      <div className="px-5 py-[58px] lg:px-10">
        <AnimatedSectionHeading className="text-center text-[32px] font-bold leading-[1.2] tracking-[-0.035em] text-[#16385f] sm:text-[38px] lg:text-[40px]">
          Trusted By Manufacturers And Institutions
        </AnimatedSectionHeading>

        <div className="client-ribbon-viewport -mx-5 mt-4 overflow-hidden bg-white px-0 py-0 lg:-mx-10">
          <div className="client-ribbon-track flex w-max">
            {[0, 1].map((copy) => (
              <div className="flex shrink-0" key={copy} aria-hidden={copy === 1}>
                {clientLogos.map((client) => (
                  <div className="flex h-[108px] w-[225px] shrink-0 items-center justify-center bg-white p-0 rounded-none" key={`${copy}-${client.src}`}>
                    <Image
                      alt={copy === 0 ? `${client.name} logo` : ""}
                      className="h-[108px] w-[225px] max-w-none shrink-0 rounded-none object-contain"
                      height={300}
                      src={client.src}
                      width={500}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-ribbon-viewport -mx-5 mt-10 overflow-x-clip overflow-y-visible px-0 py-5 lg:-mx-10">
          <div className="testimonial-ribbon-track flex w-max gap-5 px-5 lg:px-10">
            {[0, 1].map((copy) => (
              <div className="flex gap-5" key={copy} aria-hidden={copy === 1}>
                {testimonials.map((testimonial, index) => (
                  <figure
                    className="flex min-h-[220px] w-[300px] shrink-0 flex-col rounded-[12px] border border-[#c9dcef] bg-white p-7 transition-all duration-500 ease-in-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D3E4FC] hover:shadow-[0_14px_30px_rgba(22,56,95,0.12)] motion-reduce:transform-none sm:min-h-[195px] sm:w-[360px]"
                    key={`${copy}-${index}`}
                  >
                    <blockquote className="min-h-[115px] text-[17px] leading-[1.55] text-[#16385f] sm:min-h-[95px]">“{testimonial.quote}”</blockquote>
                    <figcaption className="mt-2 text-[14px] text-[#40526a]">{testimonial.person}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
