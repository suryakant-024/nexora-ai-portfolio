import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_DETAILS } from "@/lib/constants";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";

const SERVICE_IMAGES: Record<string, string> = {
  "ai-chatbots": "/aichatbots.png",
  "lead-automation": "/leadautomation.png",
  "crm-automation": "/crmautomation.png",
  "whatsapp-automation": "/whatsappautomation.png",
  "ai-dashboards": "/aidashboards.png",
  "business-intelligence": "/businessintelligent.png",
  "appointment-systems": "/appointmentsystems.png",
  "email-automation": "/emailautomation.png",
  "custom-ai-agents": "/customaiagents.png",
};

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) return {};

  return {
    title: service.title,
    description: service.subheading,
    openGraph: {
      title: service.title,
      description: service.subheading,
      type: "article",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) notFound();

  return <ServiceDetailContent service={service} imageSrc={SERVICE_IMAGES[slug]} />;
}
