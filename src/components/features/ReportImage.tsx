import FloatingFeatureImage from "@/components/features/FloatingFeatureImage";

export default function ReportImage() {
  return (
    <FloatingFeatureImage
      src="/weeklyreport.jpg"
      alt="Automated weekly business report dashboard"
      width={736}
      height={736}
      sizes="(min-width: 1024px) 32rem, 90vw"
      className="mx-auto w-full max-w-xl"
    />
  );
}
