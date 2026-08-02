"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

interface FloatingCardProps {
  src: string;
  alt: string;
  className?: string;
  size?: string;
  duration?: number;
  delay?: number;
  distance?: number;
  priority?: boolean;
}

function FloatingCard({
  src,
  alt,
  className = "",
  size = "w-24 sm:w-28 lg:w-32 xl:w-36",
  duration = 6,
  delay = 0,
  distance = 8,
  priority = false,
}: FloatingCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute z-10 ${size} ${className}`}
      animate={reducedMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <Image
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(min-width: 1024px) 11rem, 30vw"
        className="h-auto w-full rounded-2xl object-contain shadow-[0_20px_45px_-15px_var(--shadow-float)]"
      />
    </motion.div>
  );
}

function FounderPhoto({ sizes, className = "" }: { sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[4/4.1] rounded-3xl bg-gradient-to-br from-accent-300 via-accent-500 to-accent-600 p-[3px] shadow-[0_30px_70px_-20px_var(--shadow-float)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-3px)] bg-surface">
        <Image
          src="/founder.jpg"
          alt="Suryakant — founder, Suryakant Automation"
          width={1122}
          height={1402}
          priority
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

export default function DashboardMockup() {
  return (
    <div className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
      {/* framed layout — desktop/tablet: photo with cards floating along its edges */}
      <div className="relative mx-auto hidden max-w-lg lg:block xl:max-w-xl">
        <FounderPhoto sizes="(min-width: 1280px) 28rem, 24rem" className="w-full" />

        {/* CRM Pipeline — left edge, between the top corner and mid-height, enlarged */}
        <FloatingCard
          src="/crmpipelinecard.png"
          alt="CRM pipeline metrics card"
          size="w-32 sm:w-36 lg:w-40 xl:w-44"
          className="-left-8 top-[22%] -translate-y-1/2 xl:-left-10"
          duration={7}
          delay={0.2}
          priority
        />
        {/* New WhatsApp lead — right edge, mirrored, same enlarged size */}
        <FloatingCard
          src="/whatsappreplycard.png"
          alt="WhatsApp auto-reply card"
          size="w-32 sm:w-36 lg:w-40 xl:w-44"
          className="-right-8 top-[22%] -translate-y-1/2 xl:-right-10"
          duration={6.5}
          delay={0.5}
          priority
        />
        {/* AI Insight — bottom-left, enlarged to match the top cards, fully inside the hero */}
        <FloatingCard
          src="/aiinsightcard.png"
          alt="AI insight summary card"
          size="w-32 sm:w-36 lg:w-40 xl:w-44"
          className="-left-8 bottom-[2%] xl:-left-10"
          duration={7.5}
          delay={0.35}
        />
        {/* Booked Today — bottom-right, enlarged to match the top cards, fully inside the hero */}
        <FloatingCard
          src="/bookedcard.png"
          alt="Auto-scheduled bookings card"
          size="w-32 sm:w-36 lg:w-40 xl:w-44"
          className="-right-8 bottom-[2%] xl:-right-10"
          duration={8}
          delay={0.1}
        />
      </div>

      {/* stacked layout — mobile/tablet: photo on top, cards in a 2x2 grid below */}
      <div className="lg:hidden">
        <FounderPhoto sizes="(min-width: 640px) 28rem, 90vw" className="mx-auto w-full max-w-md" />

        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4">
          <Image
            src="/crmpipelinecard.png"
            alt="CRM pipeline metrics card"
            width={1536}
            height={1024}
            loading="lazy"
            sizes="(min-width: 640px) 16rem, 45vw"
            className="h-auto w-full rounded-2xl object-contain shadow-[0_20px_45px_-15px_var(--shadow-float)]"
          />
          <Image
            src="/whatsappreplycard.png"
            alt="WhatsApp auto-reply card"
            width={1536}
            height={1024}
            loading="lazy"
            sizes="(min-width: 640px) 16rem, 45vw"
            className="h-auto w-full rounded-2xl object-contain shadow-[0_20px_45px_-15px_var(--shadow-float)]"
          />
          <Image
            src="/aiinsightcard.png"
            alt="AI insight summary card"
            width={1536}
            height={1024}
            loading="lazy"
            sizes="(min-width: 640px) 16rem, 45vw"
            className="h-auto w-full rounded-2xl object-contain shadow-[0_20px_45px_-15px_var(--shadow-float)]"
          />
          <Image
            src="/bookedcard.png"
            alt="Auto-scheduled bookings card"
            width={1536}
            height={1024}
            loading="lazy"
            sizes="(min-width: 640px) 16rem, 45vw"
            className="h-auto w-full rounded-2xl object-contain shadow-[0_20px_45px_-15px_var(--shadow-float)]"
          />
        </div>
      </div>
    </div>
  );
}
