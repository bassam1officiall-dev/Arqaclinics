import {
  Ambulance,
  FlaskConical,
  Phone,
  Pill,
  ShieldCheck,
  Syringe,
} from "lucide-react";
import { clinicConfig, type ServiceId } from "@/data/clinic";

const serviceIcons: Record<ServiceId, typeof Ambulance> = {
  emergency: Ambulance,
  lab_scan: FlaskConical,
  home_nursing: Syringe,
  insurance: ShieldCheck,
  pharmacy: Pill,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="no-print border-t border-[#E2E8F0] bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] md:text-3xl">
            الخدمات الطبية المتكاملة
          </h2>
          <p className="mt-2 text-sm text-[#475569] md:text-base">
            خدمات مساندة على مدار الساعة لراحة المرضى والمراجعين
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clinicConfig.services.map((service) => {
            const Icon = serviceIcons[service.id];
            const isEmergency = service.id === "emergency";

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-xs transition-shadow hover:shadow-sm"
              >
                <div>
                  <div className="mb-3.5 flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-[#E2E8F0] ${
                        isEmergency ? "text-[#DC2626]" : "text-[#15803D]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-base font-bold leading-snug text-[#0F172A]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                </div>

                {service.phone && (
                  <div className="mt-4 border-t border-[#E2E8F0] pt-3.5">
                    <p className="mb-2 text-xs font-semibold text-[#475569]">
                      {service.phone.note}
                    </p>
                    <a
                      href={`tel:${service.phone.tel}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#15803D]/30 bg-white px-4 py-2.5 text-sm font-bold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
                      aria-label={`اتصل برقم الصيدلية ${service.phone.display}`}
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>اتصال بالصيدلية:</span>
                      <span dir="ltr">{service.phone.display}</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
