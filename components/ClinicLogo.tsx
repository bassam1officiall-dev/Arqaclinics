import Image from "next/image";
import { clinicConfig } from "@/data/clinic";

interface ClinicLogoProps {
  variant?: "full" | "mark";
  size?: "header" | "sm" | "md" | "lg";
  className?: string;
}

export function ClinicLogo({
  variant = "full",
  size = "sm",
  className = "",
}: ClinicLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src="/logo-mark.png"
        alt={clinicConfig.nameAr}
        width={82}
        height={40}
        className={`h-10 w-auto shrink-0 object-contain ${className}`}
        priority
      />
    );
  }

  const dimensions = {
    header: { wrapper: "h-11 sm:h-12 w-auto", img: 96 },
    sm: { wrapper: "h-10 w-14", img: 56 },
    md: { wrapper: "h-16 w-24", img: 96 },
    lg: { wrapper: "h-20 w-28", img: 112 },
  }[size];

  if (size === "header" && clinicConfig.logoPath) {
    return (
      <Image
        src={clinicConfig.logoPath}
        alt={`شعار ${clinicConfig.nameAr}`}
        width={140}
        height={96}
        className={`h-11 w-auto shrink-0 object-contain sm:h-12 ${className}`}
        priority
      />
    );
  }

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
