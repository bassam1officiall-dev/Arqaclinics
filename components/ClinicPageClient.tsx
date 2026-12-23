"use client";

import { useState } from "react";
import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
} from "lucide-react";
import { buildWhatsAppUrl, clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";
import { StickyHeader } from "@/components/StickyHeader";
import { SpecialtiesSection } from "@/components/SpecialtiesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ReviewSection } from "@/components/ReviewSection";
import { PrintableReviewCardModal } from "@/components/PrintableReviewCardModal";

export function ClinicPageClient() {
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const primaryPhone = clinicConfig.phones[0];
  const whatsappUrl = buildWhatsAppUrl(
    `السلام عليكم، أرغب في التواصل مع ${clinicConfig.nameAr}`
  );

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-white pb-24 md:pb-0"
    >
      {/* 1. شريط علوي ثابت */}
      <StickyHeader />

      <main className="no-print">
        {/* 2. الواجهة الرئيسية (Hero) */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <div className="mb-5 flex justify-center">
              <ClinicLogo size="lg" />
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626]/10 px-3 py-1 text-xs font-semibold text-[#DC2626]">
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                <span>{clinicConfig.emergencyBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A]">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                <span>{clinicConfig.hours}</span>
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight text-[#0F172A] sm:text-4xl">
              {clinicConfig.nameAr}
              <span
                className="mt-1 block text-xl font-semibold text-[#475569] sm:mt-1.5 sm:text-2xl"
                dir="ltr"
              >
                ({clinicConfig.nameEn})
              </span>
            </h1>

            <p className="mt-3 text-base text-[#475569] sm:text-lg">
              {clinicConfig.description} — {clinicConfig.location}
            </p>
            <p className="mt-1.5 text-sm text-[#475569]">
              {clinicConfig.address}
            </p>

            {/* زرين رئيسيين بضغطة واحدة */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={`tel:${primaryPhone.tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-7 py-3.5 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#166534]"
              >
                <Phone className="h-5 w-5 shrink-0" />
                <span>اتصل الآن</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-7 py-3.5 text-base font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#15803D]" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>

            {/* الأرقام الثلاثة قابلة للضغط مباشرة للاتصال */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {clinicConfig.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:bg-white hover:text-[#15803D]"
                  aria-label={`اتصل على الرقم ${phone.display}`}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                  <span dir="ltr">{phone.display}</span>
                  {phone.label && (
                    <span className="text-[11px] font-medium text-[#64748B]">
                      ({phone.label})
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. قسم التخصصات والدكاترة (14 تخصص) */}
        <SpecialtiesSection />

        {/* 4. قسم الخدمات الطبية المتكاملة */}
        <ServicesSection />

        {/* 5. قسم الطوارئ والتواصل والخريطة */}
        <section
          id="emergency"
          className="border-t border-[#E2E8F0] bg-white py-12 md:py-16"
        >
          <div className="mx-auto max-w-4xl px-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-xs sm:p-7">
              <div className="mb-6 flex flex-col items-start justify-between gap-3 border-b border-[#E2E8F0] pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626]/10 px-3 py-1 text-xs font-semibold text-[#DC2626]">
                    <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                    {clinicConfig.emergencyBadge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    {clinicConfig.hours}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#0F172A]">
                    الطوارئ والتواصل المباشر
                  </h2>
                  <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-[#475569]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <span>
                      {clinicConfig.address}{" "}
                      <span
                        className="inline-block font-medium text-[#0F172A]"
                        dir="ltr"
                      >
                        (Plus Code: {clinicConfig.plusCode})
                      </span>
                    </span>
                  </p>
                </div>
              </div>

              {/* أزرار الاتصال المباشر بالأرقام الثلاثة */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {clinicConfig.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-xs transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                  >
                    <span className="inline-flex items-center gap-2 text-base font-bold text-[#0F172A]">
                      <Phone className="h-4 w-4 shrink-0 text-[#15803D]" />
                      <span dir="ltr">{phone.display}</span>
                    </span>
                    {phone.label && (
                      <span className="text-xs font-medium text-[#64748B]">
                        {phone.label}
                      </span>
                    )}
                  </a>
                ))}
              </div>

              {/* واتساب + فيسبوك + إنستجرام */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>واتساب</span>
                </a>

                <a
                  href={clinicConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                >
                  <Facebook className="h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>فيسبوك</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                </a>

                <a
                  href={clinicConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>إنستجرام</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                </a>
              </div>

              {/* خريطة جوجل المدمجة + زر الاتجاهات */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                <div className="relative aspect-[16/10] w-full sm:aspect-[16/8]">
                  <iframe
                    src={clinicConfig.GOOGLE_MAPS_EMBED_URL}
                    title={`موقع ${clinicConfig.nameAr} على خرائط جوجل`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E2E8F0] p-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {clinicConfig.nameAr}
                    </p>
                    <p className="text-xs text-[#475569]">
                      Plus Code: <span dir="ltr">{clinicConfig.plusCode}</span>
                    </p>
                  </div>
                  <a
                    href={clinicConfig.GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>افتح الموقع على خرائط جوجل</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. قسم تقييم العيادة على جوجل مابس */}
        <ReviewSection />
      </main>

      {/* 7. الفوتر */}
      <footer className="no-print border-t border-[#E2E8F0] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-start">
            {/* الشعار والاسم والعنوان وساعات العمل */}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <ClinicLogo size="sm" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#0F172A]">
                  {clinicConfig.fullName}
                </p>
                <p className="text-xs text-[#475569]">
                  {clinicConfig.address}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{clinicConfig.hours}</span>
                </p>
              </div>
            </div>

            {/* أرقام الهاتف */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {clinicConfig.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                  dir="ltr"
                >
                  {phone.display}
                </a>
              ))}
            </div>

            {/* السوشيال وزر طباعة كارت التقييم */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={clinicConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <Facebook className="h-4 w-4 text-[#15803D]" />
                <span>فيسبوك</span>
              </a>

              <a
                href={clinicConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <Instagram className="h-4 w-4 text-[#15803D]" />
                <span>إنستجرام</span>
              </a>

              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#15803D]/30 bg-[#15803D]/5 px-3.5 py-2 text-xs font-semibold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
              >
                <Printer className="h-4 w-4" />
                <span>طباعة كارت التقييم</span>
              </button>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-center text-xs text-[#64748B]">
            {clinicConfig.nameAr} — {clinicConfig.description} — {clinicConfig.hours}
          </div>
        </div>
      </footer>

      {/* شريط موبايل سفلي ثابت */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 p-3 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur-sm md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={`tel:${primaryPhone.tel}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>اتصال</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#15803D]" />
            <span>واتساب</span>
          </a>
        </div>
      </div>

      {/* كارت QR للطباعة بمقاس A6 */}
      <PrintableReviewCardModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
}
