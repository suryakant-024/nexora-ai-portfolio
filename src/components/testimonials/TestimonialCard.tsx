import { Star } from "lucide-react";
import Avatar from "@/components/ui/Avatar";

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  avatar?: string;
  colorIndex?: number;
}

export default function TestimonialCard({ name, role, quote, avatar, colorIndex = 0 }: TestimonialCardProps) {
  return (
    <div className="glass flex w-80 shrink-0 flex-col rounded-2xl p-6 sm:w-96">
      <div role="img" aria-label="5 out of 5 stars" className="flex items-center gap-1 text-accent-300">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">&ldquo;{quote}&rdquo;</p>

      <div className="mt-6 flex items-center gap-3 border-t border-foreground/10 pt-4">
        <Avatar name={name} src={avatar} colorIndex={colorIndex} size={40} />
        <div>
          <p className="text-sm font-medium text-foreground">{name}</p>
          <p className="text-xs text-muted-2">{role}</p>
        </div>
      </div>
    </div>
  );
}
