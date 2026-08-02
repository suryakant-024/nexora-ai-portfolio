"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useIsMobileViewport, useReducedMotion } from "@/lib/hooks";

interface FloatingFeatureImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  framed?: boolean;
  className?: string;
}

export default function FloatingFeatureImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  framed = true,
  className = "w-full",
}: FloatingFeatureImageProps) {
  const reducedMotion = useReducedMotion();
  const isMobileViewport = useIsMobileViewport();
  const lightMotion = reducedMotion || isMobileViewport;

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className="h-auto w-full object-contain"
    />
  );

  return (
    <motion.div ref={parallaxRef} style={lightMotion ? undefined : { y: parallaxY }} className={className}>
      <motion.div
        animate={lightMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.03, rotate: -1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={
            framed
              ? "rounded-3xl bg-gradient-to-br from-accent-300 via-accent-500 to-accent-600 p-[3px] shadow-[0_30px_70px_-20px_var(--shadow-float)]"
              : undefined
          }
        >
          {framed ? (
            <div className="relative overflow-hidden rounded-[calc(1.5rem-3px)] bg-surface">
              {image}
            </div>
          ) : (
            image
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
