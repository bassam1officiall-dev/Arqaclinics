/**
 * ملف بيانات العيادة الموحّد
 * --------------------------------------------------
 * جميع بيانات الموقع، الروابط، التخصصات، الدكاترة، والخدمات
 * قابلة للتعديل من هذا الملف فقط دون الحاجة لتعديل أي مكوّن آخر.
 */

export const PLACEHOLDER_TEXT = "يُملأ من العيادة";

export type SpecialtyId =
  | "internal"
  | "pediatrics"
  | "obgyn"
  | "ent"
  | "dermatology"
  | "urology"
  | "dental"
  | "physiotherapy"
  | "orthopedics"
  | "plastic_surgery"
  | "general_surgery"
  | "neurosurgery"
  | "cardiology"
  | "ophthalmology";

export type ServiceId =
  | "emergency"
  | "lab_scan"
  | "home_nursing"
  | "insurance"
  | "pharmacy";

export interface ClinicPhone {
  /** الرقم للعرض */
  display: string;
  /** الرقم المستخدم في رابط tel: */
  tel: string;
  /** وصف مختصر اختياري مثل: الرقم الأساسي / أرضي */
  label?: string;
}

export interface DoctorEntry {
  id: string;
  /** اسم الطبيب أو "يُملأ من العيادة" */
  name: string;
  /** الصفة العلمية / المهنية إن وُجدت */
  title?: string;
  /** المواعيد أو "يُملأ من العيادة" */
  schedule: string;
  /** سعر الكشف أو "يُملأ من العيادة" */
  fee: string;
}

export interface UnassignedDoctorEntry extends DoctorEntry {
  /** التخصص الظاهر على الكارت عند عدم تأكيد التخصص */
  specialtyLabel: string;
}

export interface SpecialtyItem {
  id: SpecialtyId;
  name: string;
  doctors: DoctorEntry[];
}

export interface ClinicServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  phone?: {
    display: string;
    tel: string;
    note: string;
  };
}

export const clinicConfig = {
  /** الاسم الكامل بالعربية والإنجليزية */
  nameAr: "عيادات أرقى التخصصية",
  nameEn: "ARQA Clinics",
  fullName: "عيادات أرقى التخصصية (ARQA Clinics)",
  location: "البدرشين، الجيزة",
  address:
    "طريق مصر أسيوط السريع، البدرشين، الجيزة، بجوار البنك الأهلي المصري، أعلى صيدلية د. أحمد شكري",
  plusCode: "R7WM+X9",
  hours: "مفتوح ٢٤ ساعة طول الأسبوع (٢٤/٧)",
  description: "مركز طبي، وطوارئ ٢٤ ساعة",
  emergencyBadge: "طوارئ ٢٤ ساعة",

  /** مسار شعار العيادة الشفاف داخل مجلد public */
  logoPath: "/logo.png",

  /** أرقام التواصل المباشر (الأساسي أولًا) */
  phones: [
    { display: "012 71 91 41 72", tel: "01271914172", label: "الرقم الأساسي" },
    { display: "012 71 91 41 76", tel: "01271914176", label: "رقم إضافي" },
    { display: "02 380 285 91", tel: "0238028591", label: "أرضي" },
  ] as ClinicPhone[],

  /** روابط التواصل الاجتماعي */
  facebookUrl: "https://www.facebook.com/Arqaclinics/",
  instagramUrl: "https://www.instagram.com/arqa.clinics2021/",

  /** الروابط المعتمدة للواتساب والخرائط والتقييم */
  WHATSAPP_NUMBER: "201271914172",
  GOOGLE_MAPS_URL:
    "https://www.google.com/maps/search/?api=1&query=29.8474058,31.2833889",
  GOOGLE_MAPS_EMBED_URL:
    "https://maps.google.com/maps?q=29.8474058,31.2833889&z=16&output=embed",
  GOOGLE_REVIEW_URL: "https://share.google/jlrhvs5v3ob3TrHma",

  /** التخصصات الأربعة عشر وقائمة الدكاترة تحت كل تخصص */
  specialties: [
    {
      id: "internal",
      name: "باطنة",
      doctors: [
        {
          id: "internal-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "pediatrics",
      name: "أطفال",
      doctors: [
        {
          id: "pediatrics-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "obgyn",
      name: "نساء وتوليد",
      doctors: [
        {
          id: "obgyn-1",
          name: "د. محمود الحديري",
          title: "مدرس أمراض النساء والتوليد، كلية طب جامعة عين شمس",
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "ent",
      name: "أنف وأذن",
      doctors: [
        {
          id: "ent-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "dermatology",
      name: "جلدية",
      doctors: [
        {
          id: "dermatology-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "urology",
      name: "جراحة مسالك",
      doctors: [
        {
          id: "urology-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "dental",
      name: "أسنان",
      doctors: [
        {
          id: "dental-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "physiotherapy",
      name: "علاج طبيعي",
      doctors: [
        {
          id: "physiotherapy-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "orthopedics",
      name: "عظام",
      doctors: [
        {
          id: "orthopedics-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "plastic_surgery",
      name: "تجميل",
      doctors: [
        {
          id: "plastic-surgery-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "general_surgery",
      name: "جراحة عامة",
      doctors: [
        {
          id: "general-surgery-1",
          name: PLACEHOLDER_TEXT,
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "neurosurgery",
      name: "مخ وأعصاب",
      doctors: [
        {
          id: "neurosurgery-1",
          name: "د. أحمد جميل حمدي",
          title:
            "استشاري ومدرس جراحة المخ والأعصاب والعمود الفقري، دكتوراه القصر العيني",
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "cardiology",
      name: "قلب وأوعية دموية",
      doctors: [
        {
          id: "cardiology-1",
          name: "د. عمر طه",
          title: "استشاري القلب والأوعية الدموية",
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
    {
      id: "ophthalmology",
      name: "رمد",
      doctors: [
        {
          id: "ophthalmology-1",
          name: "د. سالي فاروق الجندي",
          title: "أخصائي طب وجراحة العيون",
          schedule: PLACEHOLDER_TEXT,
          fee: PLACEHOLDER_TEXT,
        },
      ],
    },
  ] as SpecialtyItem[],

  /** أطباء يظهرون في العرض العام «كل التخصصات» فقط بدون نسبتهم لتخصص غير مؤكد */
  unassignedDoctors: [
    {
      id: "general-doc-1",
      name: "د. عمرو رأفت",
      title: "طبيب بعيادات أرقى التخصصية",
      specialtyLabel: PLACEHOLDER_TEXT,
      schedule: PLACEHOLDER_TEXT,
      fee: PLACEHOLDER_TEXT,
    },
  ] as UnassignedDoctorEntry[],

  /** الخدمات الطبية المتكاملة */
  services: [
    {
      id: "emergency",
      title: "طوارئ ٢٤ ساعة",
      description:
        "استقبال حالات الطوارئ على مدار ٢٤ ساعة طوال أيام الأسبوع.",
    },
    {
      id: "lab_scan",
      title: "معمل تحاليل وأشعة (بالتعاون مع Cairo Scan)",
      description: "خدمات التحاليل والأشعة بالتعاون مع عيادات كايروسكان.",
    },
    {
      id: "home_nursing",
      title: "تمريض منزلي",
      description:
        "محاليل، غيار جروح وحروق، قسطرة، قياس ضغط وسكر، وحقن.",
    },
    {
      id: "insurance",
      title: "كروت وتأمين الشركات",
      description: "استقبال حاملي كارنيهات وتأمين الشركات.",
    },
    {
      id: "pharmacy",
      title: "صيدلية ٢٤ ساعة أسفل العيادة",
      description:
        "صيدلية د. أحمد شكري أسفل العيادة مع خدمة توصيل ٢٤ ساعة.",
      phone: {
        display: "012 06696616",
        tel: "01206696616",
        note: "رقم الصيدلية (توصيل ٢٤ ساعة)",
      },
    },
  ] as ClinicServiceItem[],
};

/**
 * إنشاء رابط واتساب بالرقم المعتمد مع رسالة عربية جاهزة.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = clinicConfig.WHATSAPP_NUMBER.replace(/\D/g, "");
  const base = `https://wa.me/${cleanNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** رسالة حجز واتساب مخصصة حسب وجود دكتور من عدمه */
export function buildBookingMessage(
  specialtyName?: string,
  doctorName?: string
): string {
  const hasSpecialty =
    Boolean(specialtyName) &&
    specialtyName!.trim() !== "" &&
    specialtyName !== PLACEHOLDER_TEXT;
  const hasDoctor =
    Boolean(doctorName) &&
    doctorName!.trim() !== "" &&
    doctorName !== PLACEHOLDER_TEXT;

  if (hasSpecialty && hasDoctor) {
    return `السلام عليكم، عايز أحجز ${specialtyName} مع ${doctorName}`;
  }
  if (hasSpecialty) {
    return `السلام عليكم، عايز أسأل عن مواعيد ${specialtyName}`;
  }
  return `السلام عليكم، أرغب في الاستفسار من ${clinicConfig.nameAr}`;
}
