import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Position of mouse
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring settings for trailing/spring delay
  // Center dot - fast, responsive
  const dotSpringX = useSpring(mouseX, { damping: 40, stiffness: 450, mass: 0.4 });
  const dotSpringY = useSpring(mouseY, { damping: 40, stiffness: 450, mass: 0.4 });

  // Outer circle - larger delay, elegant trailing
  const ringSpringX = useSpring(mouseX, { damping: 25, stiffness: 120, mass: 0.8 });
  const ringSpringY = useSpring(mouseY, { damping: 25, stiffness: 120, mass: 0.8 });

  useEffect(() => {
    // Check if device is desktop / supports hover
    const mediaQuery = window.matchMedia("(any-hover: hover)");
    setIsMobile(!mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsMobile(!e.matches);
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (!isVisible) {
        setIsVisible(true);
      }

      // Check if mouse is hovering over a clickable element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!(
          target.closest("a") ||
          target.closest("button") ||
          target.closest(".cursor-pointer") ||
          target.closest('[role="button"]') ||
          target.closest(".liquid-glass-strong") ||
          target.closest(".liquid-glass")
        );
        setIsHovered(isClickable);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Dynamic style injection to hide default cursor
    if (mediaQuery.matches) {
      const style = document.createElement("style");
      style.id = "hide-default-cursor";
      style.innerHTML = `
        body, a, button, [role="button"], .cursor-pointer, input, select, textarea {
          cursor: none !important;
        }
      `;
      document.head.appendChild(style);
    }

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      
      const styleNode = document.getElementById("hide-default-cursor");
      if (styleNode) {
        styleNode.remove();
      }
    };
  }, [mouseX, mouseY, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white/50 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: ringSpringX,
          y: ringSpringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 56 : 24,
          height: isHovered ? 56 : 24,
          backgroundColor: isHovered ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0)",
          borderColor: isHovered ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.4)",
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: dotSpringX,
          y: dotSpringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 2.5 : 1,
          opacity: isHovered ? 0.3 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </>
  );
}
