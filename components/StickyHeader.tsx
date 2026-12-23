import { clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";

const navItems = [
  { href: "#specialties", label: "التخصصات" },
  { href: "#services", label: "الخدمات" },
  { href: "#contact", label: "تواصل" },
];

export function StickyHeader() {
  const primaryPhone = clinicConfig.phones[0];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#D9D9D2] bg-[#FAFAF7]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5 md:grid md:h-20 md:grid-cols-3 md:items-center md:py-0">
        {/* العمود الأول: اللوجو الكامل الشفاف */}
        <a
          href="#top"
          className="inline-flex min-h-[44px] shrink-0 items-center focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] md:justify-self-start"
          aria-label={clinicConfig.nameAr}
        >
          <ClinicLogo variant="full" size="header" />
        </a>

        {/* العمود التاني (ديسكتوب فقط): لينكات المنيو في النص بمسافة 32px */}
        <nav
          aria-label="أقسام الصفحة"
          className="hidden items-center gap-8 md:flex md:justify-self-center"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] font-medium text-[#14201C] transition-colors duration-200 hover:text-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* العمود التالت: شارة الطوارئ + الرقم */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-4 md:justify-self-end md:gap-4">
          <span className="shrink-0 whitespace-nowrap text-[16px] font-bold text-[#B42318]">
            {clinicConfig.emergencyBadge}
          </span>

          <a
            href={`tel:${primaryPhone.tel}`}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[14px] font-bold text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] sm:text-[17px]"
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
