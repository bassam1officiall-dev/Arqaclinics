"use client";

import { QRCodeSVG } from "qrcode.react";
import { PLACEHOLDER_TEXT } from "@/data/clinic";

interface QrCodeBoxProps {
  value: string;
  size?: number;
  className?: string;
}

export function QrCodeBox({ value, size = 180, className = "" }: QrCodeBoxProps) {
  const trimmed = value.trim();

  if (!trimmed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center border border-dashed border-[#D9D9D2] bg-[#FAFAF7] p-4 text-start ${className}`}
      >
        <span className="text-sm font-medium text-[#14201C]">
          {PLACEHOLDER_TEXT}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center border border-[#D9D9D2] bg-white p-3 ${className}`}
    >
      <QRCodeSVG
        value={trimmed}
        size={size - 24}
        level="M"
        bgColor="#FFFFFF"
        fgColor="#14201C"
      />
    </div>
  );
}
