import Image from "next/image";
import { clinicConfig } from "@/data/clinic";

interface ClinicLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ClinicLogo({ size = "sm", className = "" }: ClinicLogoProps) {
  const dimensions = {
    sm: { wrapper: "h-10 w-14", img: 56 },
    md: { wrapper: "h-16 w-24", img: 96 },
    lg: { wrapper: "h-20 w-28", img: 112 },
  }[size];

  if (!clinicConfig.logoPath) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center border border-dashed border-[#D9D9D2] bg-transparent text-start text-xs font-medium text-[#14201C] ${dimensions.wrapper} ${className}`}
      >
        <span>{clinicConfig.nameAr}</span>
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 ${dimensions.wrapper} ${className}`}>
      <Image
        src={clinicConfig.logoPath}
        alt={`شعار ${clinicConfig.nameAr}`}
        width={dimensions.img}
        height={dimensions.img}
        className="h-full w-full object-contain"
        priority={size !== "md"}
      />
    </div>
  );
}
