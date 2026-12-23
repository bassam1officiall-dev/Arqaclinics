"use client";

import { useState } from "react";
import {
  Activity,
  Baby,
  Banknote,
  Bone,
  Brain,
  CalendarClock,
  Droplets,
  Ear,
  Eye,
  Heart,
  HeartPulse,
  MessageCircle,
  Scissors,
  Smile,
  Sparkles,
  Stethoscope,
  UserRound,
} from "lucide-react";
import {
  PLACEHOLDER_TEXT,
  buildBookingMessage,
  buildWhatsAppUrl,
  clinicConfig,
  type SpecialtyId,
} from "@/data/clinic";

const specialtyIcons: Record<SpecialtyId, typeof Stethoscope> = {
  internal: Stethoscope,
  pediatrics: Baby,
  obgyn: HeartPulse,
  ent: Ear,
  dermatology: Sparkles,
  urology: Droplets,
  dental: Smile,
  physiotherapy: Activity,
  orthopedics: Bone,
  plastic_surgery: Sparkles,
  general_surgery: Scissors,
  neurosurgery: Brain,
  cardiology: Heart,
  ophthalmology: Eye,
};

export function SpecialtiesSection() {
  const [selectedId, setSelectedId] = useState<SpecialtyId | "all">("all");

  const visibleSpecialties =
    selectedId === "all"
      ? clinicConfig.specialties
      : clinicConfig.specialties.filter((s) => s.id === selectedId);

  return (
    <section
      id="specialties"
      className="no-print border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* عنوان القسم */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] md:text-3xl">
            التخصصات والدكاترة
          </h2>
          <p className="mt-2 text-sm text-[#475569] md:text-base">
            اختر التخصص للاطلاع على بيانات الدكاترة والمواعيد والحجز عبر واتساب
          </p>
        </div>

        {/* تبويبات الفلترة (14 تخصص + كل التخصصات) */}
        <div
          role="tablist"
          aria-label="تصفية التخصصات الطبية"
          className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`shrink-0 cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
              selectedId === "all"
                ? "border-[#15803D] bg-[#15803D] text-white"
                : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#15803D]/50 hover:text-[#15803D]"
            }`}
          >
            كل التخصصات
          </button>

          {clinicConfig.specialties.map((specialty) => {
            const Icon = specialtyIcons[specialty.id];
            const isActive = selectedId === specialty.id;
            return (
              <button
                key={specialty.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(specialty.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#15803D] bg-[#15803D] text-white"
                    : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#15803D]/50 hover:text-[#15803D]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{specialty.name}</span>
              </button>
            );
          })}
        </div>

        {/* قائمة التخصصات وكروت الدكاترة */}
        <div className="space-y-8">
          {visibleSpecialties.map((specialty) => {
            const Icon = specialtyIcons[specialty.id];
            return (
              <div key={specialty.id} className="space-y-4">
                <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#15803D] ring-1 ring-[#E2E8F0]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {specialty.name}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {specialty.doctors.map((doctor) => {
                    const waLink = buildWhatsAppUrl(
                      buildBookingMessage(specialty.name, doctor.name)
                    );
                    const isPlaceholderName = doctor.name === PLACEHOLDER_TEXT;
                    const isPlaceholderSchedule =
                      doctor.schedule === PLACEHOLDER_TEXT;
                    const isPlaceholderFee = doctor.fee === PLACEHOLDER_TEXT;

                    return (
                      <article
                        key={doctor.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
                      >
                        <div className="space-y-3.5">
                          <div className="flex items-start gap-3">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#475569] ring-1 ring-[#E2E8F0]">
                              <UserRound className="h-5 w-5" strokeWidth={1.6} />
                            </span>
                            <div className="min-w-0">
                              <p
                                className={`text-base font-bold ${
                                  isPlaceholderName
                                    ? "text-[#475569]"
                                    : "text-[#0F172A]"
                                }`}
                              >
                                {doctor.name}
                              </p>
                              <p className="text-xs font-medium text-[#15803D]">
                                {specialty.name}
                              </p>
                              {doctor.title && (
                                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                                  {doctor.title}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2 rounded-xl bg-[#F8FAFC] p-3 text-sm">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[#475569]">
                                <CalendarClock className="h-4 w-4 shrink-0" />
                                المواعيد
                              </span>
                              <span
                                className={`font-medium ${
                                  isPlaceholderSchedule
                                    ? "text-[#64748B]"
                                    : "text-[#0F172A]"
                                }`}
                              >
                                {doctor.schedule}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2">
                              <span className="inline-flex items-center gap-1.5 text-[#475569]">
                                <Banknote className="h-4 w-4 shrink-0" />
                                سعر الكشف
                              </span>
                              <span
                                className={`font-medium ${
                                  isPlaceholderFee
                                    ? "text-[#64748B]"
                                    : "text-[#0F172A]"
                                }`}
                              >
                                {doctor.fee}
                              </span>
                            </div>
                          </div>
                        </div>

                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" />
                          <span>احجز عبر واتساب</span>
                        </a>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* أطباء يظهرون في العرض العام «كل التخصصات» فقط بدون نسبهم لتخصص غير مؤكد */}
          {selectedId === "all" && clinicConfig.unassignedDoctors.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#15803D] ring-1 ring-[#E2E8F0]">
                  <UserRound className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  أطباء بعيادات أرقى التخصصية
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {clinicConfig.unassignedDoctors.map((doctor) => {
                  const waLink = buildWhatsAppUrl(
                    buildBookingMessage(undefined, doctor.name)
                  );
                  return (
                    <article
                      key={doctor.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-start gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#475569] ring-1 ring-[#E2E8F0]">
                            <UserRound className="h-5 w-5" strokeWidth={1.6} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-base font-bold text-[#0F172A]">
                              {doctor.name}
                            </p>
                            <p className="text-xs font-medium text-[#64748B]">
                              التخصص: {doctor.specialtyLabel}
                            </p>
                            {doctor.title && (
                              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                                {doctor.title}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2 rounded-xl bg-[#F8FAFC] p-3 text-sm">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[#475569]">
                              <CalendarClock className="h-4 w-4 shrink-0" />
                              المواعيد
                            </span>
                            <span className="font-medium text-[#64748B]">
                              {doctor.schedule}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2">
                            <span className="inline-flex items-center gap-1.5 text-[#475569]">
                              <Banknote className="h-4 w-4 shrink-0" />
                              سعر الكشف
                            </span>
                            <span className="font-medium text-[#64748B]">
                              {doctor.fee}
                            </span>
                          </div>
                        </div>
                      </div>

                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>احجز عبر واتساب</span>
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
