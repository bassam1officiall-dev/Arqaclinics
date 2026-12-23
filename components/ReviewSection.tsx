"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { clinicConfig } from "@/data/clinic";
import { QrCodeBox } from "@/components/QrCodeBox";

export function ReviewSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reviewUrl = clinicConfig.GOOGLE_REVIEW_URL.trim();

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  return (
    <section
      id="review"
      className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-start">
        <p className="text-[17px] font-medium text-[#14201C]">
          زرت العيادة؟ قيّمنا على جوجل
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="قيّم عيادات أرقى التخصصية على جوجل"
            className="inline-flex min-h-[44px] items-center text-[17px] font-bold text-[#006838] underline decoration-[#006838] underline-offset-4 transition-colors duration-200 hover:text-[#00522C] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
          >
            قيّمنا على جوجل
          </a>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-[15px] font-medium text-[#14201C] underline decoration-[#D9D9D2] underline-offset-4 transition-colors duration-200 hover:text-[#006838] hover:decoration-[#006838] focus-visible:rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
          >
            رمز QR للتقييم
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14201C]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm border border-[#D9D9D2] bg-[#FAFAF7] p-6 text-start"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="إغلاق النافذة"
              className="absolute end-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#D9D9D2] bg-white text-[#14201C] transition-colors duration-200 hover:border-[#006838] hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="review-modal-title"
              className="pe-14 text-[20px] font-bold text-[#14201C]"
            >
              قيّم {clinicConfig.nameAr}
            </h3>
            <p className="mt-2 text-[15px] text-[#14201C]/80">
              امسح رمز QR بكاميرا الهاتف أو افتح رابط التقييم مباشرة
            </p>

            <div className="mt-5">
              <QrCodeBox value={reviewUrl} size={184} />
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-[#006838] px-4 py-2.5 text-[15px] font-bold text-white transition-colors duration-200 hover:bg-[#00522C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7]"
              >
                فتح رابط التقييم على جوجل
              </a>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#D9D9D2] bg-white px-4 py-2.5 text-[15px] font-medium text-[#14201C] transition-colors duration-200 hover:border-[#006838] hover:text-[#006838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006838]"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
