"use client";

import { useState } from "react";
import { ExternalLink, Star, X } from "lucide-react";
import { clinicConfig } from "@/data/clinic";
import { QrCodeBox } from "@/components/QrCodeBox";

export function ReviewSection() {
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const reviewUrl = clinicConfig.GOOGLE_REVIEW_URL.trim();
  const displayRating = hoveredRating || selectedRating;

  return (
    <section
      id="review"
      className="no-print border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 md:py-16"
    >
      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs md:p-8">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            تقييم العيادة على جوجل مابس
          </h2>
          <p className="mt-2 text-sm text-[#475569] md:text-base">
            رأيك يساعدنا على تحسين الخدمة — شارك تجربتك في {clinicConfig.nameAr}
          </p>

          {/* 5 نجوم تفاعلية */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="group"
            aria-label="اختر تقييمك من 1 إلى 5 نجوم"
          >
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= displayRating;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelectedRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  aria-label={`تقييم ${star} من 5`}
                  aria-pressed={selectedRating === star}
                  className="cursor-pointer rounded-lg p-1.5 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <Star
                    className={`h-8 w-8 transition-colors sm:h-9 sm:w-9 ${
                      active
                        ? "fill-[#15803D] text-[#15803D]"
                        : "text-[#CBD5E1]"
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
              );
            })}
          </div>

          {selectedRating > 0 && (
            <p className="mt-3 text-xs font-medium text-[#15803D]">
              شكرًا لاختيارك — يمكنك إكمال التقييم مباشرة عبر جوجل من الزر أدناه
            </p>
          )}

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <Star className="h-4 w-4 shrink-0" />
              <span>قيّم العيادة على جوجل</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal داخل نفس الصفحة حتى لا يفقد المريض الصفحة */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="إغلاق النافذة"
              className="absolute start-4 top-4 cursor-pointer rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="review-modal-title"
              className="text-lg font-bold text-[#0F172A]"
            >
              قيّم {clinicConfig.nameAr}
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              امسح رمز QR بكاميرا الهاتف أو افتح رابط التقييم في تبويب جديد
            </p>

            <div className="mt-5 flex justify-center">
              <QrCodeBox value={reviewUrl} size={190} />
            </div>

            <div className="mt-5 space-y-2.5">
              {reviewUrl ? (
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" />
                  <span>فتح رابط التقييم في تبويب جديد</span>
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-xs font-medium text-[#475569]">
                  رابط التقييم غير مضاف بعد — أضف{" "}
                  <code className="font-mono text-[#0F172A]" dir="ltr">
                    GOOGLE_REVIEW_URL
                  </code>{" "}
                  في ملف <code className="font-mono text-[#0F172A]">data/clinic.ts</code>
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
              >
                إغلاق والعودة للصفحة
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
