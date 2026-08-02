import FloatingFeatureImage from "@/components/features/FloatingFeatureImage";

export default function CrmPipelineImage() {
  return (
    <FloatingFeatureImage
      src="/crmpipeline.jpg"
      alt="AI-powered CRM sales pipeline with automated deal stages"
      width={1536}
      height={1024}
      sizes="(min-width: 1024px) 36rem, 90vw"
      className="mx-auto w-full max-w-xl"
    />
  );
}
