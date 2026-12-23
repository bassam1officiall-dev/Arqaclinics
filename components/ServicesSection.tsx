import { clinicConfig } from "@/data/clinic";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="no-print scroll-mt-16 border-t border-[#D9D9D2] bg-[#FAFAF7] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="mb-6 text-[28px] font-bold leading-[1.2] text-[#14201C] md:text-[36px]">
          معمل وأشعة وتمريض وصيدلية
        </h2>

        <ul className="border-t border-[#D9D9D2]">
          {clinicConfig.services.map((service) => {
            const isEmergency = service.id === "emergency";

            return (
              <li
                key={service.id}
                className={`grid grid-cols-1 gap-1 border-b border-[#D9D9D2] py-4 md:grid-cols-12 md:items-baseline md:gap-6 ${
                  isEmergency ? "border-s-2 border-s-[#B42318] ps-3" : ""
                }`}
              >
                <p
                  className={`text-[18px] font-bold md:col-span-5 ${
                    isEmergency ? "text-[#B42318]" : "text-[#14201C]"
                  }`}
                >
                  {service.title}
                </p>

                <div className="text-[17px] leading-relaxed text-[#14201C]/80 md:col-span-7">
                  <p>{service.description}</p>
                  {service.phone && (
                    <p className="mt-1.5">
                      <span>رقم الصيدلية: </span>
                      <a
                        href={`tel:${service.phone.tel}`}
                        dir="ltr"
                        aria-label={`اتصل برقم الصيدلية ${service.phone.display}`}
                        className="inline-flex min-h-[44px] items-center font-bold text-[#006838] underline decoration-[#006838]/60 underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
                      >
                        {service.phone.display}
                      </a>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
