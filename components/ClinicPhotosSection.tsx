import Image from "next/image";

export interface ClinicPhotoItem {
  key: "reception" | "entrance" | "room";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface ClinicPhotosSectionProps {
  photos: ClinicPhotoItem[];
}

export function ClinicPhotosSection({ photos }: ClinicPhotosSectionProps) {
  if (photos.length === 0) return null;

  const reception = photos.find((p) => p.key === "reception");
  const others = photos.filter((p) => p.key !== "reception");

  return (
    <section
      aria-label="صور العيادة"
      className="no-print border-t border-[#D9D9D2] bg-[#FAFAF7] py-10"
    >
      <div className="mx-auto max-w-6xl px-4 text-start">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
          {/* صورة الاستقبال الكبيرة: 8 أعمدة ديسكتوب / بعرض الشاشة موبايل */}
          {reception && (
            <figure
              className={others.length > 0 ? "md:col-span-8" : "md:col-span-12"}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9D9D2] bg-[#FAFAF7]">
                <Image
                  src={reception.src}
                  alt={reception.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="rounded-none object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[14px] text-[#14201C]/80">
                {reception.caption}
              </figcaption>
            </figure>
          )}

          {/* الصورتين التانيين: جنب بعض موبايل / فوق بعض في 4 أعمدة ديسكتوب */}
          {others.length > 0 && (
            <div
              className={`grid gap-4 ${
                others.length >= 2 ? "grid-cols-2" : "grid-cols-1"
              } ${reception ? "md:col-span-4 md:grid-cols-1" : "md:col-span-12 md:grid-cols-2"}`}
            >
              {others.map((photo) => (
                <figure key={photo.key}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9D9D2] bg-[#FAFAF7]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="rounded-none object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[14px] text-[#14201C]/80">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
