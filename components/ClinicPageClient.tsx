"use client";

import { useState } from "react";
import { buildWhatsAppUrl, clinicConfig } from "@/data/clinic";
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
  const reviewUrl = clinicConfig.GOOGLE_REVIEW_URL.trim();

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-[#FAFAF7] pb-[calc(72px+env(safe-area-inset-bottom))] text-[#14201C] md:pb-0"
    >
      {/* الهيدر */}
      <StickyHeader />

      <main className="no-print">
        {/* الهيرو — pt-10 pb-6 */}
        <section className="bg-[#FAFAF7] pt-10 pb-6">
          <div className="mx-auto max-w-6xl px-4 text-start">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-10">
              {/* العنوان والإجراءات: 8 أعمدة على اليمين في الديسكتوب */}
              <div className="md:col-span-8">
                <h1 className="text-[44px] font-bold leading-[1.2] text-[#14201C] md:text-[72px]">
                  عيادات وطوارئ ٢٤ ساعة في البدرشين
                </h1>

                <p className="mt-3 text-[17px] font-bold text-[#14201C]">
                  {clinicConfig.fullName}
                </p>

                <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#14201C]/80 md:text-[17px]">
                  طريق مصر أسيوط السريع، بجوار البنك الأهلي المصري، أعلى صيدلية د. أحمد شكري
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={`tel:${primaryPhone.tel}`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[#006838] px-6 py-3 text-[17px] font-bold text-white transition-colors hover:bg-[#00522C]"
                  >
                    اتصل{" "}
                    <span className="ms-1.5" dir="ltr">
                      {primaryPhone.display}
                    </span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[17px] font-medium text-[#14201C] underline decoration-[#14201C]/50 underline-offset-4 transition-colors hover:text-[#006838] hover:decoration-[#006838]"
                  >
                    احجز أو اسأل على واتساب
                  </a>
                </div>
              </div>

              {/* شريط الأرقام + لينك الخريطة: 4 أعمدة على الشمال في الديسكتوب */}
              <div className="md:col-span-4">
                <div className="grid grid-cols-3 border-y border-[#D9D9D2] md:grid-cols-1">
                  <div className="pe-2 py-3.5 md:border-b md:border-[#D9D9D2] md:pe-0 md:py-4">
                    <p className="text-[24px] font-bold leading-tight text-[#14201C] sm:text-[32px]">
                      ٢٤/٧
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/75 sm:text-[14px]">
                      مفتوح طول الأسبوع
                    </p>
                  </div>

                  <a
                    href="#specialties"
                    className="block border-s border-[#D9D9D2] px-2 py-3.5 transition-colors hover:text-[#006838] md:border-s-0 md:border-b md:px-0 md:py-4"
                  >
                    <p className="text-[24px] font-bold leading-tight text-[#006838] sm:text-[32px]">
                      ١٤
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/75 underline decoration-[#D9D9D2] underline-offset-4 sm:text-[14px]">
                      تخصص
                    </p>
                  </a>

                  <div className="border-s border-[#D9D9D2] ps-2 py-3.5 md:border-s-0 md:ps-0 md:py-4">
                    <p className="text-[24px] font-bold leading-tight text-[#14201C] sm:text-[32px]">
                      ٢٤ ساعة
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/75 sm:text-[14px]">
                      صيدلية تحت العيادة
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-3 hidden items-center text-[15px] font-medium text-[#006838] underline decoration-[#006838]/60 underline-offset-4 hover:text-[#00522C] md:inline-flex"
                >
                  الموقع والأرقام على الخريطة
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* التخصصات — py-20 */}
        <SpecialtiesSection />

        {/* الخدمات — py-12 */}
        <ServicesSection />

        {/* التواصل والخريطة — pt-24 pb-12 */}
        <section
          id="contact"
          className="border-t border-[#D9D9D2] bg-[#FAFAF7] pt-24 pb-12"
        >
          <div className="mx-auto max-w-6xl px-4 text-start">
            <h2 className="mb-8 text-[28px] font-bold leading-[1.2] text-[#14201C] md:text-[36px]">
              إزاي توصلنا
            </h2>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
              {/* العنوان والأرقام الثلاثة والروابط على اليمين (start) */}
              <div className="space-y-6 md:col-span-5">
                <div className="space-y-1.5">
                  <p className="text-[17px] leading-relaxed text-[#14201C]">
                    {clinicConfig.address}
                  </p>
                  <p className="text-[15px] font-medium text-[#14201C]/80">
                    {clinicConfig.hours} — Plus Code:{" "}
                    <span dir="ltr">{clinicConfig.plusCode}</span>
                  </p>
                </div>

                {/* الأرقام الثلاثة بحجم 24px */}
                <ul className="border-t border-[#D9D9D2]">
                  {clinicConfig.phones.map((phone) => (
                    <li
                      key={phone.tel}
                      className="flex items-baseline justify-between gap-4 border-b border-[#D9D9D2] py-3"
                    >
                      <a
                        href={`tel:${phone.tel}`}
                        dir="ltr"
                        className="inline-flex min-h-[44px] items-center text-[24px] font-bold text-[#14201C] transition-colors hover:text-[#006838]"
                      >
                        {phone.display}
                      </a>
                      {phone.label && (
                        <span className="text-[14px] text-[#14201C]/70">
                          {phone.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                {/* روابط مباشرة */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[16px] font-medium">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#006838] underline underline-offset-4 hover:text-[#00522C]"
                  >
                    واتساب
                  </a>
                  <a
                    href={clinicConfig.GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 hover:text-[#006838] hover:decoration-[#006838]"
                  >
                    افتح على خرائط جوجل
                  </a>
                  <a
                    href={clinicConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 hover:text-[#006838] hover:decoration-[#006838]"
                  >
                    فيسبوك
                  </a>
                  <a
                    href={clinicConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 hover:text-[#006838] hover:decoration-[#006838]"
                  >
                    إنستجرام
                  </a>
                </div>
              </div>

              {/* الخريطة المدمجة على الشمال (end) */}
              <div className="md:col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#D9D9D2] bg-white">
                  <iframe
                    src={clinicConfig.GOOGLE_MAPS_EMBED_URL}
                    title={`موقع ${clinicConfig.nameAr} على خرائط جوجل`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* التقييم — py-6 */}
        <ReviewSection />
      </main>

      {/* الفوتر */}
      <footer className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-start md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="text-[16px] font-bold text-[#14201C]">
              {clinicConfig.fullName}
            </p>
            <p className="text-[14px] text-[#14201C]/75">
              {clinicConfig.hours} — {clinicConfig.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium">
            <a
              href={clinicConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 hover:text-[#006838] hover:decoration-[#006838]"
            >
              فيسبوك
            </a>
            <a
              href={clinicConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 hover:text-[#006838] hover:decoration-[#006838]"
            >
              إنستجرام
            </a>
            <button
              type="button"
              onClick={() => setIsPrintModalOpen(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center text-[#006838] underline decoration-[#006838]/60 underline-offset-4 hover:text-[#00522C]"
            >
              طباعة كارت التقييم
            </button>
          </div>
        </div>
      </footer>

      {/* شريط الموبايل الثابت (أقل من md) */}
      <nav
        aria-label="إجراءات سريعة"
        className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#D9D9D2] bg-[#FAFAF7] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid min-h-[56px] grid-cols-3 items-stretch">
          <a
            href="tel:+201271914172"
            className="col-span-2 inline-flex min-h-[56px] items-center justify-center rounded-none bg-[#006838] px-4 text-[17px] font-bold text-white transition-colors hover:bg-[#00522C]"
          >
            اتصل الآن
          </a>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 inline-flex min-h-[56px] items-center justify-center border-s border-[#D9D9D2] px-2 text-start text-[13px] font-bold leading-tight text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors hover:text-[#006838]"
          >
            قيّمنا على جوجل
          </a>
        </div>
      </nav>

      {/* كارت QR للطباعة بمقاس A6 */}
      <PrintableReviewCardModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
}
