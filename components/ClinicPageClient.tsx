import { buildWhatsAppUrl, clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";
import { StickyHeader } from "@/components/StickyHeader";
import {
  ClinicPhotosSection,
  type ClinicPhotoItem,
} from "@/components/ClinicPhotosSection";
import { SpecialtiesSection } from "@/components/SpecialtiesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ReviewSection } from "@/components/ReviewSection";

interface ClinicPageClientProps {
  photos: ClinicPhotoItem[];
}

export function ClinicPageClient({ photos }: ClinicPageClientProps) {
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
      {/* رابط تخطي سريع للوصول بالكيبورد */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#006838] focus:px-4 focus:py-2 focus:text-[15px] focus:font-bold focus:text-white"
      >
        انتقل إلى المحتوى الرئيسي
      </a>

      {/* الهيدر */}
      <StickyHeader />

      <main id="main-content" className="no-print">
        {/* الهيرو */}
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
                    aria-label={`اتصل الآن على ${primaryPhone.display}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-[10px] rounded-[4px] bg-[#006838] px-6 py-3 text-[17px] font-bold text-white transition-colors duration-200 hover:bg-[#00522C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
                  >
                    <span>اتصل</span>
                    <span dir="ltr">{primaryPhone.display}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="احجز أو اسأل على واتساب"
                    className="inline-flex min-h-[44px] items-center text-[17px] font-medium text-[#14201C] underline decoration-[#14201C]/50 underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
                  >
                    احجز أو اسأل على واتساب
                  </a>
                </div>
              </div>

              {/* شريط الأرقام + لينك الخريطة: 4 أعمدة على الشمال في الديسكتوب */}
              <div className="md:col-span-4">
                <div className="grid grid-cols-3 border-y border-[#D9D9D2] md:grid-cols-1">
                  <div className="py-3.5 pe-2 md:border-b md:border-[#D9D9D2] md:py-4 md:pe-0">
                    <p className="text-[24px] font-bold leading-tight text-[#14201C] sm:text-[32px]">
                      ٢٤/٧
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/80 sm:text-[14px]">
                      مفتوح طول الأسبوع
                    </p>
                  </div>

                  <a
                    href="#specialties"
                    aria-label="انتقل إلى قائمة ١٤ تخصص"
                    className="block border-s border-[#D9D9D2] px-2 py-3.5 transition-colors duration-200 hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838] md:border-s-0 md:border-b md:px-0 md:py-4"
                  >
                    <p className="text-[24px] font-bold leading-tight text-[#006838] sm:text-[32px]">
                      ١٤
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/80 underline decoration-[#D9D9D2] underline-offset-4 sm:text-[14px]">
                      تخصص
                    </p>
                  </a>

                  <div className="border-s border-[#D9D9D2] py-3.5 ps-2 md:border-s-0 md:py-4 md:ps-0">
                    <p className="text-[24px] font-bold leading-tight text-[#14201C] sm:text-[32px]">
                      ٢٤ ساعة
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#14201C]/80 sm:text-[14px]">
                      صيدلية تحت العيادة
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-3 hidden min-h-[44px] items-center text-[15px] font-medium text-[#006838] underline decoration-[#006838]/60 underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] md:inline-flex"
                >
                  الموقع والأرقام على الخريطة
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* منيو موبايل بسيط تحت الهيرو */}
        <nav
          aria-label="أقسام الصفحة"
          className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] md:hidden"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-x-reverse divide-[#D9D9D2] px-4">
            <a
              href="#specialties"
              className="inline-flex min-h-[44px] items-center justify-start px-1 text-[15px] font-medium text-[#14201C] transition-colors duration-200 hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838]"
            >
              التخصصات
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center justify-start ps-3 text-[15px] font-medium text-[#14201C] transition-colors duration-200 hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838]"
            >
              الخدمات
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-start ps-3 text-[15px] font-medium text-[#14201C] transition-colors duration-200 hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838]"
            >
              تواصل
            </a>
          </div>
        </nav>

        {/* صور العيادة (تختفي تمامًا إذا لم توجد ملفات داخل public/clinic/) */}
        <ClinicPhotosSection photos={photos} />

        {/* التخصصات */}
        <SpecialtiesSection />

        {/* الخدمات */}
        <ServicesSection />

        {/* التواصل والخريطة */}
        <section
          id="contact"
          className="scroll-mt-16 border-t border-[#D9D9D2] bg-[#FAFAF7] pt-24 pb-12"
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
                    {clinicConfig.hours}
                  </p>
                  <p className="text-[14px] text-[#14201C]/80">
                    Plus Code: <span dir="ltr">{clinicConfig.plusCode}</span>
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
                        aria-label={`اتصل على الرقم ${phone.display}`}
                        className="inline-flex min-h-[44px] items-center text-[24px] font-bold text-[#14201C] transition-colors duration-200 hover:text-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
                      >
                        {phone.display}
                      </a>
                      {phone.label && (
                        <span className="text-[14px] text-[#14201C]/80">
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
                    className="inline-flex min-h-[44px] items-center text-[#006838] underline underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
                  >
                    واتساب
                  </a>
                  <a
                    href={clinicConfig.GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
                  >
                    افتح على خرائط جوجل
                  </a>
                  <a
                    href={clinicConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
                  >
                    فيسبوك
                  </a>
                  <a
                    href={clinicConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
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

        {/* التقييم */}
        <ReviewSection />
      </main>

      {/* الفوتر */}
      <footer className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-start md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <ClinicLogo variant="full" size="md" />
            <div className="space-y-1">
              <p className="text-[16px] font-bold text-[#14201C]">
                {clinicConfig.fullName}
              </p>
              <p className="text-[14px] text-[#14201C]/80">
                {clinicConfig.hours}، {clinicConfig.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium">
            <a
              href={clinicConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
            >
              فيسبوك
            </a>
            <a
              href={clinicConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
            >
              إنستجرام
            </a>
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
            aria-label="اتصل الآن على 012 71 91 41 72"
            className="col-span-2 inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-none bg-[#006838] px-4 text-[17px] font-bold text-white transition-colors duration-200 hover:bg-[#00522C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <span>اتصل الآن</span>
          </a>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="قيّم عيادات أرقى التخصصية على جوجل"
            className="col-span-1 inline-flex min-h-[56px] items-center justify-center border-s border-[#D9D9D2] px-2 text-start text-[13px] font-bold leading-tight text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006838]"
          >
            قيّمنا على جوجل
          </a>
        </div>
      </nav>
    </div>
  );
}
