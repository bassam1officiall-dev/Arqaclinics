"use client";

import { useState } from "react";
import {
  PLACEHOLDER_TEXT,
  buildBookingMessage,
  buildWhatsAppUrl,
  clinicConfig,
  type SpecialtyId,
} from "@/data/clinic";

export function SpecialtiesSection() {
  const [selectedId, setSelectedId] = useState<SpecialtyId | "all">("all");

  const visibleSpecialties =
    selectedId === "all"
      ? clinicConfig.specialties
      : clinicConfig.specialties.filter((s) => s.id === selectedId);

  return (
    <section
      id="specialties"
      className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="mb-6 text-[28px] font-bold leading-[1.2] text-[#14201C] md:text-[36px]">
          ١٤ تخصص ودكاترتها
        </h2>

        {/* فلاتر نصية في سطر واحد بيتسحب أفقي */}
        <div
          role="tablist"
          aria-label="تصفية التخصصات الطبية"
          className="no-scrollbar mb-8 flex gap-5 overflow-x-auto border-b border-[#D9D9D2]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`shrink-0 cursor-pointer pb-3 text-[15px] whitespace-nowrap transition-colors ${
              selectedId === "all"
                ? "border-b-2 border-[#006838] font-bold text-[#006838]"
                : "border-b-2 border-transparent font-normal text-[#14201C]/75 hover:text-[#006838]"
            }`}
          >
            كل التخصصات
          </button>

          {clinicConfig.specialties.map((specialty) => {
            const isActive = selectedId === specialty.id;
            return (
              <button
                key={specialty.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(specialty.id)}
                className={`shrink-0 cursor-pointer pb-3 text-[15px] whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-b-2 border-[#006838] font-bold text-[#006838]"
                    : "border-b-2 border-transparent font-normal text-[#14201C]/75 hover:text-[#006838]"
                }`}
              >
                {specialty.name}
              </button>
            );
          })}
        </div>

        {/* قائمة صفوف بينها border-b: عمود واحد موبايل وعمودين ديسكتوب */}
        <ul className="grid grid-cols-1 border-t border-[#D9D9D2] md:grid-cols-2 md:gap-x-10">
          {visibleSpecialties.map((specialty) => {
            const publishedDoctors = specialty.doctors.filter(
              (doc) => doc.name !== PLACEHOLDER_TEXT && doc.name.trim() !== ""
            );
            const firstDoctor = publishedDoctors[0];
            const waLink = buildWhatsAppUrl(
              buildBookingMessage(specialty.name, firstDoctor?.name)
            );

            return (
              <li
                key={specialty.id}
                className="flex items-start justify-between gap-4 border-b border-[#D9D9D2] py-4"
              >
                <div className="min-w-0">
                  <p className="text-[20px] font-bold leading-snug text-[#14201C]">
                    {specialty.name}
                  </p>

                  {publishedDoctors.map((doctor) => {
                    const hasSchedule =
                      doctor.schedule !== PLACEHOLDER_TEXT &&
                      doctor.schedule.trim() !== "";
                    const hasFee =
                      doctor.fee !== PLACEHOLDER_TEXT &&
                      doctor.fee.trim() !== "";

                    return (
                      <div key={doctor.id} className="mt-1 space-y-0.5">
                        <p className="text-[16px] font-medium text-[#14201C]">
                          {doctor.name}
                        </p>
                        {doctor.title && (
                          <p className="text-[14px] leading-snug text-[#14201C]/75">
                            {doctor.title}
                          </p>
                        )}
                        {hasSchedule && (
                          <p className="text-[14px] text-[#14201C]/75">
                            المواعيد: {doctor.schedule}
                          </p>
                        )}
                        {hasFee && (
                          <p className="text-[14px] text-[#14201C]/75">
                            سعر الكشف: {doctor.fee}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center text-[15px] font-medium text-[#006838] underline decoration-[#006838]/60 underline-offset-4 transition-colors hover:text-[#00522C] hover:decoration-[#00522C]"
                >
                  احجز واتساب
                </a>
              </li>
            );
          })}
        </ul>

        {/* سطر المواعيد وسعر الكشف */}
        <p className="mt-6 text-[15px] text-[#14201C]/80">
          المواعيد وسعر الكشف: اسأل على واتساب أو بالتليفون
        </p>

        {/* سطر صغير تحت القائمة بأسماء الأطباء غير المؤكد تخصصهم */}
        {selectedId === "all" && clinicConfig.unassignedDoctors.length > 0 && (
          <div className="mt-3 space-y-1 text-[14px] text-[#14201C]/75">
            {clinicConfig.unassignedDoctors.map((doctor) => {
              const waLink = buildWhatsAppUrl(
                buildBookingMessage(undefined, doctor.name)
              );
              return (
                <p key={doctor.id}>
                  <span>{doctor.name}</span>
                  {doctor.title ? ` — ${doctor.title}` : ""}
                  {" — "}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center font-medium text-[#006838] underline underline-offset-4 hover:text-[#00522C]"
                  >
                    احجز واتساب
                  </a>
                </p>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
