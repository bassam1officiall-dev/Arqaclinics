import { clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";

export function StickyHeader() {
  const primaryPhone = clinicConfig.phones[0];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#D9D9D2] bg-[#FAFAF7]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        {/* اللوجو على اليمين (start في RTL) */}
        <a
          href="#top"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
          aria-label={clinicConfig.nameAr}
        >
          <ClinicLogo size="sm" />
        </a>

        {/* «طوارئ ٢٤ ساعة» بالأحمر ورقم الهاتف الأساسي على الشمال (end في RTL) */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <span className="shrink-0 text-[13px] font-bold text-[#B42318] sm:text-[15px]">
            {clinicConfig.emergencyBadge}
          </span>
          <a
            href={`tel:${primaryPhone.tel}`}
            className="inline-flex min-h-[44px] shrink-0 items-center text-[15px] font-bold text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] sm:text-[17px]"
            dir="ltr"
            aria-label={`اتصل على ${primaryPhone.display}`}
          >
            {primaryPhone.display}
          </a>
        </div>
      </div>
    </header>
  );
}
