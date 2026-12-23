import { clinicConfig } from "@/data/clinic";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="mb-6 text-[28px] font-bold leading-[1.2] text-[#14201C] md:text-[36px]">
          معمل وأشعة وتمريض وصيدلية
        </h2>

        <ul className="border-t border-[#D9D9D2]">
          {clinicConfig.services.map((service) => (
            <li
              key={service.id}
              className="grid grid-cols-1 gap-1 border-b border-[#D9D9D2] py-4 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <p className="text-[18px] font-bold text-[#14201C] md:col-span-5">
                {service.title}
              </p>

              <div className="text-[17px] leading-relaxed text-[#14201C]/80 md:col-span-7">
                <span>{service.description}</span>
                {service.phone && (
                  <span className="mt-1 block md:mt-0 md:ms-3 md:inline">
                    رقم الصيدلية:{" "}
                    <a
                      href={`tel:${service.phone.tel}`}
                      dir="ltr"
                      aria-label={`اتصل برقم الصيدلية ${service.phone.display}`}
                      className="inline-flex min-h-[44px] items-center font-bold text-[#006838] underline decoration-[#006838]/60 underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7] md:min-h-0"
                    >
                      {service.phone.display}
                    </a>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
