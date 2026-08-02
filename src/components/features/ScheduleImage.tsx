import FloatingFeatureImage from "@/components/features/FloatingFeatureImage";

export default function ScheduleImage() {
  return (
    <FloatingFeatureImage
      src="/autoschedule.jpg"
      alt="Automated appointment scheduling synced to calendar"
      width={736}
      height={736}
      sizes="(min-width: 1024px) 32rem, 90vw"
      className="mx-auto w-full max-w-xl"
    />
  );
}
