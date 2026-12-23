import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";

export function StickyHeader() {
  const primaryPhone = clinicConfig.phones[0];
  const whatsappUrl = buildWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار من ${clinicConfig.nameAr}`
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        {/* الشعار + الاسم + شارة الطوارئ */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <ClinicLogo size="sm" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-sm font-bold text-[#0F172A] sm:text-base">
                {clinicConfig.nameAr}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DC2626]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#DC2626]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                {clinicConfig.emergencyBadge}
              </span>
            </div>
            <p className="hidden text-xs text-[#475569] sm:block">
              {clinicConfig.location}
            </p>
          </div>
        </a>

        {/* أزرار التواصل المباشر */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${primaryPhone.tel}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] sm:px-4 sm:text-sm"
            aria-label={`اتصل الآن على ${primaryPhone.display}`}
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>اتصل الآن</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#15803D] hover:text-[#15803D] sm:px-4 sm:text-sm"
            aria-label="تواصل عبر واتساب"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#15803D]" />
            <span>واتساب</span>
          </a>
        </div>
      </div>
    </header>
  );
}
