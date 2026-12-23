/**
 * ملف بيانات العيادة الموحّد
 * --------------------------------------------------
 * جميع بيانات الموقع، الروابط، وأسماء الدكاترة والمواعيد والأسعار
 * قابلة للتعديل من هذا الملف فقط دون الحاجة لتعديل أي مكوّن آخر.
 */

export type SpecialtyId =
  | "internal"
  | "pediatrics"
  | "obgyn"
  | "ent"
  | "dermatology"
  | "urology"
  | "dental"
  | "physiotherapy";

export interface ClinicPhone {
  /** الرقم للعرض */
  display: string;
  /** الرقم المستخدم في رابط tel: */
  tel: string;
}

export interface DoctorEntry {
  id: string;
  /** مثال: د. فلان الفلاني — اتركه كما هو لحين إضافة الاسم الحقيقي */
  name: string;
  /** مثال: السبت والاثنين ٦م - ٩م */
  schedule: string;
  /** مثال: ٣٠٠ جنيه */
  fee: string;
}

export interface SpecialtyItem {
  id: SpecialtyId;
  name: string;
  doctors: DoctorEntry[];
}

export const clinicConfig = {
  /** الاسم الكامل بالعربية والإنجليزية */
  nameAr: "عيادات أرقى التخصصية",
  nameEn: "ARQA Clinics",
  fullName: "عيادات أرقى التخصصية (ARQA Clinics)",
  location: "البدرشين، الجيزة",
  description: "مركز طبي، وطوارئ ٢٤ ساعة",
  emergencyBadge: "طوارئ ٢٤ ساعة",

  /** مسار شعار العيادة داخل مجلد public (اتركه "" لإظهار إطار [شعار العيادة]) */
  logoPath: "/logo.jpg",

  /** أرقام التواصل المباشر */
  phones: [
    { display: "02 380 285 91", tel: "0238028591" },
    { display: "012 71 91 41 72", tel: "01271914172" },
    { display: "012 71 91 41 76", tel: "01271914176" },
  ] as ClinicPhone[],

  /** رابط صفحة فيسبوك */
  facebookUrl: "https://www.facebook.com/Arqaclinics/",

  /**
   * بيانات تُضاف لاحقًا قبل التشغيل الفعلي:
   * --------------------------------------------------
   * 1) GOOGLE_REVIEW_URL: رابط تقييم العيادة المباشر على جوجل مابس
   * 2) GOOGLE_MAPS_URL: رابط موقع العيادة على خرائط جوجل
   * 3) WHATSAPP_NUMBER: رقم الواتساب بصيغة دولية بدون + أو مسافات (مثال: 2012XXXXXXXX)
   */
  GOOGLE_REVIEW_URL: "",
  GOOGLE_MAPS_URL: "",
  WHATSAPP_NUMBER: "",

  /** التخصصات الثمانية وقائمة الدكاترة تحت كل تخصص */
  specialties: [
    {
      id: "internal",
      name: "باطنة",
      doctors: [
        {
          id: "internal-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "pediatrics",
      name: "أطفال",
      doctors: [
        {
          id: "pediatrics-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "obgyn",
      name: "نساء",
      doctors: [
        {
          id: "obgyn-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "ent",
      name: "أنف وأذن",
      doctors: [
        {
          id: "ent-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "dermatology",
      name: "جلدية",
      doctors: [
        {
          id: "dermatology-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "urology",
      name: "جراحة مسالك",
      doctors: [
        {
          id: "urology-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "dental",
      name: "أسنان",
      doctors: [
        {
          id: "dental-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
    {
      id: "physiotherapy",
      name: "علاج طبيعي",
      doctors: [
        {
          id: "physiotherapy-1",
          name: "[اسم الدكتور]",
          schedule: "[المواعيد]",
          fee: "[سعر الكشف]",
        },
      ],
    },
  ] as SpecialtyItem[],
};

/**
 * إنشاء رابط واتساب مع رسالة جاهزة.
 * إذا لم يُضف رقم الواتساب بعد، يفتح wa.me مع النص المجهّز دون فرض رقم وهمي.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = clinicConfig.WHATSAPP_NUMBER.replace(/\D/g, "");
  const base = cleanNumber
    ? `https://wa.me/${cleanNumber}`
    : "https://wa.me/";
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** رسالة حجز واتساب مخصصة باسم التخصص والدكتور */
export function buildBookingMessage(specialtyName: string, doctorName: string): string {
  const doctorLabel = doctorName === "[اسم الدكتور]" ? "الدكتور المتاح" : doctorName;
  return `السلام عليكم، أرغب في الاستفسار أو الحجز في ${clinicConfig.nameAr}\nالتخصص: ${specialtyName}\nالدكتور: ${doctorLabel}`;
}
