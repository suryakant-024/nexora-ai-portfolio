"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface SparklineProps {
  data: number[];
  variant?: "line" | "area" | "bar";
  className?: string;
  color?: string;
}

function toLinePath(values: number[], width: number, height: number, pad = 3) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = width / (values.length - 1);
  const coords = values.map((v, i): [number, number] => [
    i * step,
    pad + (height - pad * 2) * (1 - (v - min) / range),
  ]);
  const line = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  return line;
}

export default function Sparkline({
  data,
  variant = "line",
  className = "",
  color = "var(--color-accent-300)",
}: SparklineProps) {
  const gradientId = useId();
  const width = 100;
  const height = 28;

  if (variant === "bar") {
    const max = Math.max(...data);
    const barWidth = width / data.length;

    return (
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className={`h-7 w-full ${className}`}
      >
        <motion.g
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "50% 100%" }}
        >
          {data.map((v, i) => {
            const barHeight = Math.max(2, (v / max) * height);
            return (
              <rect
                key={i}
                x={i * barWidth + barWidth * 0.15}
                y={height - barHeight}
                width={barWidth * 0.7}
                height={barHeight}
                rx={1}
                fill={color}
                fillOpacity={0.35}
              />
            );
          })}
        </motion.g>
      </svg>
    );
  }

  const line = toLinePath(data, width, height);
  const area = `${line} L${width},${height} L0,${height} Z`;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`h-7 w-full overflow-visible ${className}`}
    >
      {variant === "area" && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={area}
            fill={`url(#${gradientId})`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </>
      )}
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
