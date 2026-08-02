import { Sparkles } from "lucide-react";
import { TRUSTED_BY_LOGOS } from "@/lib/constants";

function LogoItem({ name }: { name: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2 px-8 text-muted-2 transition-colors duration-300 hover:text-foreground">
      <Sparkles size={16} aria-hidden="true" />
      <span className="font-heading text-lg font-medium tracking-tight">{name}</span>
    </div>
  );
}

export default function TrustedBy() {
  const logos = [...TRUSTED_BY_LOGOS, ...TRUSTED_BY_LOGOS];

  return (
    <section aria-label="Trusted by" className="border-y border-foreground/5 py-10">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-muted-2">
        Trusted by teams automating with Suryakant Automation
      </p>

      <div className="marquee-fade overflow-hidden">
        <div className="marquee-track flex items-center">
          {logos.map((name, i) => (
            <LogoItem key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
