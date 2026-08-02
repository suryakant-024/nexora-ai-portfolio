import FeatureSection from "@/sections/features/FeatureSection";
import WhatsAppFlowImage from "@/components/features/WhatsAppFlowImage";
import CrmPipelineImage from "@/components/features/CrmPipelineImage";
import ReportImage from "@/components/features/ReportImage";
import ScheduleImage from "@/components/features/ScheduleImage";
import { FEATURE_SECTIONS } from "@/lib/constants";

const VISUALS: Record<string, React.ReactNode> = {
  chat: <WhatsAppFlowImage />,
  crm: <CrmPipelineImage />,
  report: <ReportImage />,
  schedule: <ScheduleImage />,
};

export default function FeatureSections() {
  return (
    <div id="solutions">
      {FEATURE_SECTIONS.map((section, i) => {
        const reverse = i % 2 === 1;
        return (
          <FeatureSection
            key={section.id}
            id={section.id}
            eyebrow={section.eyebrow}
            heading={section.heading}
            body={section.body}
            bullets={section.bullets}
            reverse={reverse}
            visualFirstOnMobile={reverse}
            visual={VISUALS[section.visual]}
          />
        );
      })}
    </div>
  );
}
