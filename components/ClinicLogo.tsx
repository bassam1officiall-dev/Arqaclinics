import Image from "next/image";
import { clinicConfig } from "@/data/clinic";

interface ClinicLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ClinicLogo({ size = "sm", className = "" }: ClinicLogoProps) {
  const dimensions = {
    sm: { wrapper: "h-10 w-10", img: 40, text: "text-[10px]" },
    md: { wrapper: "h-24 w-24", img: 96, text: "text-xs" },
    lg: { wrapper: "h-28 w-28 sm:h-36 sm:w-36", img: 144, text: "text-xs" },
  }[size];

  if (!clinicConfig.logoPath) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-center font-medium text-[#475569] ${dimensions.wrapper} ${dimensions.text} ${className}`}
      >
        <span>[شعار العيادة]</span>
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white ${dimensions.wrapper} ${className}`}
    >
      <Image
        src={clinicConfig.logoPath}
        alt={`شعار ${clinicConfig.nameAr}`}
        width={dimensions.img}
        height={dimensions.img}
        className="h-full w-full object-contain p-0.5"
        priority={size !== "md"}
      />
    </div>
  );
}
