"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useIsCoarsePointer, useIsMobileViewport, useReducedMotion } from "@/lib/hooks";

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
}

// Deterministic pseudo-randomness (no Math.random) so particle layout is
// stable across renders and safe to compute during render/SSR.
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: pseudoRandom(id + 1) * 100,
    top: pseudoRandom(id + 51) * 100,
    size: 1 + pseudoRandom(id + 101) * 2,
    delay: pseudoRandom(id + 151) * 6,
    duration: 8 + pseudoRandom(id + 201) * 10,
  }));
}

export default function HeroBackground() {
  const isCoarse = useIsCoarsePointer();
  const isMobileViewport = useIsMobileViewport();
  const reducedMotion = useReducedMotion();
  const lightMotion = isCoarse || isMobileViewport || reducedMotion;
  const containerRef = useRef<HTMLDivElement>(null);

  const particles = useMemo(
    () => (lightMotion ? [] : generateParticles(26)),
    [lightMotion]
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const layer1X = useTransform(springX, [-1, 1], [-16, 16]);
  const layer1Y = useTransform(springY, [-1, 1], [-16, 16]);
  const layer2X = useTransform(springX, [-1, 1], [10, -10]);
  const layer2Y = useTransform(springY, [-1, 1], [10, -10]);

  const enableParallax = !lightMotion;

  useEffect(() => {
    if (!enableParallax) return;
    const el = containerRef.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x * 2);
      mouseY.set(y * 2);
    }

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [enableParallax, mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* animated grid */}
      <motion.div
        className="absolute inset-0 grid-bg"
        style={enableParallax ? { x: layer2X, y: layer2Y } : undefined}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.5 }}
      />

      {/* radial mask so grid fades at edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-background)_75%)]" />

      {/* glow blobs */}
      <motion.div
        style={enableParallax ? { x: layer1X, y: layer1Y } : undefined}
        className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent-glow blur-[120px]"
        animate={
          lightMotion
            ? undefined
            : { opacity: [0.5, 0.8, 0.5], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={enableParallax ? { x: layer2X, y: layer2Y } : undefined}
        className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-accent-glow blur-[130px] opacity-40"
        animate={
          lightMotion
            ? undefined
            : { opacity: [0.3, 0.55, 0.3], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-accent-300/50"
          style={{
            left: `${p.left.toFixed(3)}%`,
            top: `${p.top.toFixed(3)}%`,
            width: `${p.size.toFixed(3)}px`,
            height: `${p.size.toFixed(3)}px`,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
