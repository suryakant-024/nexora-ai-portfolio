import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/testimonials/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];
  const totalLength = TESTIMONIALS.length;

  return (
    <section aria-label="Testimonials" className="py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by the teams who use it daily."
          subtitle="Real feedback style from the kind of businesses Suryakant Automation is built for."
        />
      </div>

      <div className="marquee-pausable marquee-fade mt-16 overflow-hidden">
        <div className="marquee-track flex items-stretch gap-5" style={{ animationDuration: "44s" }}>
          {items.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} {...t} colorIndex={i % totalLength} />
          ))}
        </div>
      </div>
    </section>
  );
}
