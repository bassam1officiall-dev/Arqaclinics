"use client";

import { X } from "lucide-react";
import { clinicConfig } from "@/data/clinic";
import { ClinicLogo } from "@/components/ClinicLogo";
import { QrCodeBox } from "@/components/QrCodeBox";

interface PrintableReviewCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrintableReviewCardModal({
  isOpen,
  onClose,
}: PrintableReviewCardModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14201C]/55 p-4 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-card-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-[#D9D9D2] bg-[#FAFAF7] p-5 text-start print:w-auto print:max-w-none print:border-none print:bg-white print:p-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* شريط علوي للتحكم (مخفي عند الطباعة) */}
        <div className="no-print mb-4 flex items-center justify-between gap-3 border-b border-[#D9D9D2] pb-3">
          <div>
            <h3
              id="print-card-title"
              className="text-[18px] font-bold text-[#14201C]"
            >
              كارت تقييم العيادة للطباعة (A6)
            </h3>
            <p className="text-[14px] text-[#14201C]/75">
              المقاس: 105 × 148 مم
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق معاينة الطباعة"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#D9D9D2] bg-white text-[#14201C] hover:border-[#006838] hover:text-[#006838]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* جسم الكارت القابل للطباعة بمقاس A6 */}
        <div className="print-only-card flex aspect-[105/148] w-full max-w-[300px] flex-col items-start justify-between border border-[#D9D9D2] bg-white p-6 text-start">
          <div className="flex items-center gap-3">
            <ClinicLogo size="md" />
            <div>
              <p className="text-[17px] font-bold text-[#14201C]">
                {clinicConfig.nameAr}
              </p>
              <p className="text-[13px] text-[#14201C]/75">
                {clinicConfig.location}
              </p>
            </div>
          </div>

          <div className="my-3 space-y-1">
            <p className="text-[16px] font-bold leading-snug text-[#14201C]">
              زرت العيادة؟ قيّمنا على جوجل
            </p>
            <p className="text-[13px] text-[#14201C]/75">
              امسح رمز QR بكاميرا الهاتف
            </p>
          </div>

          <div>
            <QrCodeBox value={clinicConfig.GOOGLE_REVIEW_URL} size={156} />
          </div>

          <div className="mt-3 w-full border-t border-[#D9D9D2] pt-2.5 text-[12px] font-medium text-[#14201C]/80">
            <p>{clinicConfig.hours}</p>
          </div>
        </div>

        {/* أزرار المعاينة (مخفية عند الطباعة) */}
        <div className="no-print mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-[4px] bg-[#006838] px-4 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[#00522C]"
          >
            طباعة الكارت
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#D9D9D2] bg-white px-4 py-2.5 text-[15px] font-medium text-[#14201C] transition-colors hover:border-[#006838] hover:text-[#006838]"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
