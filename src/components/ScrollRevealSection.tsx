import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface ScrollRevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  staggerIndex?: number;
}

export function ScrollRevealSection({ children, className = "", id, staggerIndex = 0 }: ScrollRevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Tracks scroll progress of current section relative to viewport bounds
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Calculate staggered offsets for entry animation based on index
  const startProgress = staggerIndex * 0.05;
  const endProgress = Math.min(0.25, 0.15 + staggerIndex * 0.05);

  // Cinematic fade in when entering viewport bottom, and fade out when leaving top (0.85 to 1.0)
  const opacityRaw = useTransform(
    scrollYProgress, 
    [0, startProgress, endProgress, 0.85, 1],
    [0, 0, 1, 1, 0]
  );
  
  // Smooth subtle slide-up when entering viewport, and slight slide-up when leaving
  const yRaw = useTransform(
    scrollYProgress,
    [0, startProgress, endProgress, 0.85, 1],
    [60, 60, 0, 0, -60]
  );

  // Apply spring-based physics interpolation for responsive visual lag (slightly slower mass per stagger for rhythm)
  const massConfig = 0.8 + staggerIndex * 0.15;
  const stiffnessConfig = Math.max(120, 180 - staggerIndex * 15);
  const dampingConfig = Math.max(30, 40 - staggerIndex * 2);

  const opacity = useSpring(opacityRaw, { damping: dampingConfig, stiffness: stiffnessConfig, mass: massConfig });
  const y = useSpring(yRaw, { damping: dampingConfig, stiffness: stiffnessConfig, mass: massConfig });

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
