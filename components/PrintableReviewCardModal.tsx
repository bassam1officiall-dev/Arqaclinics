"use client";

import { Printer, X } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px] print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-card-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-lg print:w-auto print:max-w-none print:border-none print:p-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* شريط علوي للتحكم (مخفي عند الطباعة) */}
        <div className="no-print mb-4 flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
          <div>
            <h3
              id="print-card-title"
              className="text-base font-bold text-[#0F172A]"
            >
              كارت تقييم العيادة للطباعة (A6)
            </h3>
            <p className="text-xs text-[#475569]">
              المقاس: 105 × 148 مم — جاهز للطباعة مباشرة
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق معاينة الطباعة"
            className="cursor-pointer rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* جسم الكارت القابل للطباعة بمقاس A6 */}
        <div className="print-only-card mx-auto flex aspect-[105/148] w-full max-w-[300px] flex-col items-center justify-between rounded-2xl border-2 border-[#E2E8F0] bg-white p-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <ClinicLogo size="md" />
            <div>
              <p className="text-base font-bold text-[#0F172A]">
                {clinicConfig.nameAr}
              </p>
              <p className="text-xs text-[#475569]">{clinicConfig.location}</p>
            </div>
          </div>

          <div className="my-3 space-y-1.5">
            <p className="text-sm font-bold leading-relaxed text-[#0F172A]">
              رأيك يهمنا — قيّم {clinicConfig.nameAr} على جوجل
            </p>
            <p className="text-[11px] text-[#475569]">
              امسح رمز QR بكاميرا الهاتف
            </p>
          </div>

          <div className="flex justify-center">
            <QrCodeBox value={clinicConfig.GOOGLE_REVIEW_URL} size={156} />
          </div>

          <div className="mt-3 w-full border-t border-[#E2E8F0] pt-2.5 text-[11px] font-medium text-[#475569]">
            <p>{clinicConfig.description}</p>
          </div>
        </div>

        {/* أزرار المعاينة (مخفية عند الطباعة) */}
        <div className="no-print mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <Printer className="h-4 w-4 shrink-0" />
            <span>طباعة الكارت</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
