import Image from "next/image";
import { clinicConfig } from "@/data/clinic";

interface ClinicLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ClinicLogo({ size = "sm", className = "" }: ClinicLogoProps) {
  const dimensions = {
    sm: { wrapper: "h-10 w-10", img: 40 },
    md: { wrapper: "h-20 w-20", img: 80 },
    lg: { wrapper: "h-24 w-24", img: 96 },
  }[size];

  if (!clinicConfig.logoPath) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center border border-dashed border-[#D9D9D2] bg-white text-start text-xs font-medium text-[#14201C] ${dimensions.wrapper} ${className}`}
      >
        <span>{clinicConfig.nameAr}</span>
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 bg-white ${dimensions.wrapper} ${className}`}>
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
