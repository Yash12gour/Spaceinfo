import { ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useMotionTemplate } from "motion/react";

interface CapabilityCardProps {
  id: string;
  icon: ReactNode;
  tags: string[];
  title: string;
  description: string;
}

export function CapabilityCard({ id, icon, tags, title, description }: CapabilityCardProps) {
  // Motion values to track human micro-interactions with frame budget efficiency
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Radial gradient glow centered exactly at precise mouse coordinates.
  // Utilizes a crisp 250px radius and soft, ice-white luminance (rgba 255,255,255,0.08) that decays smoothly to transparent.
  const backgroundGlow = useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.08), transparent 80%)`;

  return (
    <motion.div
      whileHover={{ scale: 1.02, filter: "brightness(1.08)" }}
      onMouseMove={handleMouseMove}
      className="group relative liquid-glass rounded-[1.25rem] p-6 min-h-[360px] h-full flex flex-col justify-between cursor-pointer overflow-hidden"
      id={id}
    >
      {/* 
        Subtle Interactive Spotlight Layer (z-0)
        Moves in lockstep with user's cursor. Built using CSS transitions to fade state,
        averting heavy React component re-renders.
      */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out z-0"
        style={{ background: backgroundGlow }}
      />

      {/* Content wrapper to establish relative layering above spotlight (z-10) */}
      <div className="relative z-10 flex flex-col justify-between h-full flex-1">
        
        {/* Top Row: Icon Container and Tag Pills */}
        <div className="flex items-start justify-between gap-4">
          
          {/* 44x44 nested glass square with visual accent centering */}
          <div className="w-11 h-11 rounded-[0.75rem] liquid-glass flex items-center justify-center text-white shrink-0">
            {icon}
          </div>

          {/* Interactive Tag Pills */}
          <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
            {tags.map((tag) => (
              <span
                key={tag}
                className="liquid-glass rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] text-white/90 font-body font-light whitespace-nowrap transition-all duration-300 hover:bg-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Dynamic Spacer */}
        <div className="flex-1" />

        {/* Bottom Content: Title and Copy */}
        <div className="mt-6">
          <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none transition-transform duration-300 group-hover:translate-x-1">
            {title}
          </h3>
          <p className="mt-3 text-sm text-white/80 font-body font-light leading-snug max-w-[32ch]">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
