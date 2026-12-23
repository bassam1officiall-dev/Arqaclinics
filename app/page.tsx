import fs from "node:fs";
import path from "node:path";
import { ClinicPageClient } from "@/components/ClinicPageClient";
import type { ClinicPhotoItem } from "@/components/ClinicPhotosSection";

const candidatePhotos: ClinicPhotoItem[] = [
  {
    key: "reception",
    src: "/clinic/reception.jpg",
    alt: "صالة استقبال عيادات أرقى التخصصية في البدرشين",
    caption: "الاستقبال",
    width: 1200,
    height: 750,
  },
  {
    key: "entrance",
    src: "/clinic/entrance.jpg",
    alt: "مدخل عيادات أرقى التخصصية على طريق مصر أسيوط السريع",
    caption: "مدخل العيادة",
    width: 800,
    height: 500,
  },
  {
    key: "room",
    src: "/clinic/room.jpg",
    alt: "غرفة كشف داخل عيادات أرقى التخصصية",
    caption: "غرفة الكشف",
    width: 800,
    height: 500,
  },
];

export default function HomePage() {
  const existingPhotos = candidatePhotos.filter((photo) => {
    const filePath = path.join(process.cwd(), "public", photo.src.replace(/^\//, ""));
    return fs.existsSync(filePath);
  });

  return <ClinicPageClient photos={existingPhotos} />;
}
