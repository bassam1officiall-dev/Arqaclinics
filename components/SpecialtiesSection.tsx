import { ChevronLeft } from "lucide-react";
import {
  PLACEHOLDER_TEXT,
  buildBookingMessage,
  buildWhatsAppUrl,
  clinicConfig,
} from "@/data/clinic";

function hasRealValue(value?: string): boolean {
  return Boolean(value && value.trim() !== "" && value !== PLACEHOLDER_TEXT);
}

export function SpecialtiesSection() {
  const withDoctor = clinicConfig.specialties
    .map((specialty) => ({
      specialty,
      doctors: specialty.doctors.filter((doc) => hasRealValue(doc.name)),
    }))
    .filter((entry) => entry.doctors.length > 0);

  const withoutDoctor = clinicConfig.specialties.filter(
    (specialty) => !specialty.doctors.some((doc) => hasRealValue(doc.name))
  );

  const confirmedUnassigned = clinicConfig.unassignedDoctors.filter(
    (doc) => hasRealValue(doc.specialtyLabel) && hasRealValue(doc.name)
  );

  return (
    <section
      id="specialties"
      className="no-print scroll-mt-16 border-t border-[#D9D9D2] bg-[#FAFAF7] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="mb-8 text-[28px] font-bold leading-[1.2] text-[#14201C] md:text-[36px]">
          ١٤ تخصص في البدرشين
        </h2>

        {/* المجموعة الأولى: احجز مع دكتور بالاسم */}
        {(withDoctor.length > 0 || confirmedUnassigned.length > 0) && (
          <div className="mb-12">
            <h3 className="mb-4 text-[20px] font-bold text-[#14201C]">
              احجز مع دكتور بالاسم
            </h3>

            <ul className="grid grid-cols-1 border-t border-[#D9D9D2] md:grid-cols-2 md:gap-x-10">
              {withDoctor.map(({ specialty, doctors }) =>
                doctors.map((doctor) => {
                  const waLink = buildWhatsAppUrl(
                    buildBookingMessage(specialty.name, doctor.name)
                  );
                  const showSchedule = hasRealValue(doctor.schedule);
                  const showFee = hasRealValue(doctor.fee);

                  return (
                    <li
                      key={doctor.id}
                      className="border-b border-[#D9D9D2] py-5"
                    >
                      <p className="text-[15px] font-medium text-[#006838]">
                        {specialty.name}
                      </p>

                      {/* اسم الدكتور ورابط «احجز» في نفس السطر بالظبط */}
                      <div className="mt-0.5 flex items-center justify-between gap-4">
                        <p className="min-w-0 text-[24px] font-bold leading-snug text-[#14201C]">
                          {doctor.name}
                        </p>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`احجز ${specialty.name} مع ${doctor.name} عبر واتساب`}
                          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-end text-[16px] font-bold text-[#006838] underline decoration-[#006838] underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
                        >
                          احجز
                        </a>
                      </div>

                      {hasRealValue(doctor.title) && (
                        <p className="mt-1 text-[14px] leading-snug text-[#14201C]/80">
                          {doctor.title}
                        </p>
                      )}
                      {showSchedule && (
                        <p className="mt-1 text-[14px] text-[#14201C]/80">
                          المواعيد: {doctor.schedule}
                        </p>
                      )}
                      {showFee && (
                        <p className="mt-0.5 text-[14px] text-[#14201C]/80">
                          سعر الكشف: {doctor.fee}
                        </p>
                      )}
                    </li>
                  );
                })
              )}

              {confirmedUnassigned.map((doctor) => {
                const waLink = buildWhatsAppUrl(
                  buildBookingMessage(doctor.specialtyLabel, doctor.name)
                );
                const showSchedule = hasRealValue(doctor.schedule);
                const showFee = hasRealValue(doctor.fee);

                return (
                  <li
                    key={doctor.id}
                    className="border-b border-[#D9D9D2] py-5"
                  >
                    <p className="text-[15px] font-medium text-[#006838]">
                      {doctor.specialtyLabel}
                    </p>

                    <div className="mt-0.5 flex items-center justify-between gap-4">
                      <p className="min-w-0 text-[24px] font-bold leading-snug text-[#14201C]">
                        {doctor.name}
                      </p>
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`احجز ${doctor.specialtyLabel} مع ${doctor.name} عبر واتساب`}
                        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-end text-[16px] font-bold text-[#006838] underline decoration-[#006838] underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
                      >
                        احجز
                      </a>
                    </div>

                    {hasRealValue(doctor.title) && (
                      <p className="mt-1 text-[14px] leading-snug text-[#14201C]/80">
                        {doctor.title}
                      </p>
                    )}
                    {showSchedule && (
                      <p className="mt-1 text-[14px] text-[#14201C]/80">
                        المواعيد: {doctor.schedule}
                      </p>
                    )}
                    {showFee && (
                      <p className="mt-0.5 text-[14px] text-[#14201C]/80">
                        سعر الكشف: {doctor.fee}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* المجموعة الثانية: تخصصات تانية */}
        {withoutDoctor.length > 0 && (
          <div>
            <h3 className="text-[20px] font-bold text-[#14201C]">
              تخصصات تانية
            </h3>
            <p className="mt-1 mb-4 text-[14px] text-[#14201C]/80">
              اضغط على التخصص للحجز على واتساب
            </p>

            <ul className="grid grid-cols-2 gap-x-6 border-t border-[#D9D9D2] md:gap-x-10">
              {withoutDoctor.map((specialty) => {
                const waLink = buildWhatsAppUrl(
                  buildBookingMessage(specialty.name)
                );

                return (
                  <li key={specialty.id} className="border-b border-[#D9D9D2]">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`اسأل عن مواعيد ${specialty.name} على واتساب`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-2 px-2 py-3 text-[17px] font-medium text-[#14201C] transition-colors duration-200 hover:bg-[#006838]/10 hover:text-[#006838] focus-visible:bg-[#006838]/10 focus-visible:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838]"
                    >
                      <span>{specialty.name}</span>
                      <ChevronLeft
                        className="h-4 w-4 shrink-0 text-[#14201C]/60"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
