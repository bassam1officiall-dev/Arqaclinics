"use client";

import { QRCodeSVG } from "qrcode.react";
import { QrCode } from "lucide-react";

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
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-center ${className}`}
      >
        <QrCode className="h-10 w-10 text-[#94A3B8]" strokeWidth={1.5} />
        <span className="text-xs font-medium leading-relaxed text-[#475569]" dir="ltr">
          [GOOGLE_REVIEW_URL]
        </span>
        <span className="text-[11px] leading-snug text-[#64748B]">
          يُولَّد رمز QR تلقائيًا عند إضافة الرابط
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-xs ${className}`}
    >
      <QRCodeSVG
        value={trimmed}
        size={size - 24}
        level="M"
        bgColor="#FFFFFF"
        fgColor="#0F172A"
      />
    </div>
  );
}
