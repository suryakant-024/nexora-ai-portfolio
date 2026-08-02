import FloatingFeatureImage from "@/components/features/FloatingFeatureImage";

export default function WhatsAppFlowImage() {
  return (
    <FloatingFeatureImage
      src="/whatsappautoreply.jpg"
      alt="WhatsApp AI auto-reply automation flow — instant reply, CRM logging, and human escalation"
      width={1536}
      height={1024}
      priority
      sizes="(min-width: 1024px) 42rem, 90vw"
      framed={false}
      className="w-full"
    />
  );
}
