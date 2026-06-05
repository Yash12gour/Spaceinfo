import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

const CONSTANT_DIAGNOSTICS = [
  "INITIATING PORTAL COUPLING GUIDES",
  "ALIGNING CELESTIAL VECTORS",
  "CALIBRATING QUANTUM DESCENT ENGINES",
  "OPTIMIZING WARP CORE RESONANCE",
  "HYPER-DRIVE FULLY CALIBRATED & READY",
];

interface Star {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(CONSTANT_DIAGNOSTICS[0]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Synchronous fluid progress accumulator
  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Accelerate progress smoothly but rapidly to keep UX snappy
      const increment = Math.floor(Math.random() * 3) + 1;
      currentProgress = Math.min(100, currentProgress + increment);
      setProgress(currentProgress);

      const stepIndex = Math.min(
        CONSTANT_DIAGNOSTICS.length - 1,
        Math.floor((currentProgress / 100) * CONSTANT_DIAGNOSTICS.length)
      );
      setStatusText(CONSTANT_DIAGNOSTICS[stepIndex]);

      if (currentProgress >= 100) {
        clearInterval(interval);
        const timeout = setTimeout(() => {
          onComplete();
        }, 350);
        return () => clearTimeout(timeout);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Infinite Canvas Starfield Hyper-Speed Space Loop Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const numStars = 220;
    const stars: Star[] = [];
    const maxDepth = 1000;

    // Create initial stars distributed in 3D coordinate space
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * maxDepth,
        px: 0,
        py: 0,
      });
    }

    const render = () => {
      // Transparent trails background for authentic warp stretch glow
      ctx.fillStyle = "rgba(10, 10, 10, 0.18)";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const fov = 180;

      // Map progress straight into warp speed metric (extremely high speed stretch near 100%)
      const baseSpeed = 1.5;
      const warpModifier = (progress / 100) * 44; 
      const currentSpeed = baseSpeed + warpModifier;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Store old coordinates for dynamic trajectory drawing
        const oldX = ((star.x / star.z) * fov) + cx;
        const oldY = ((star.y / star.z) * fov) + cy;

        // Move star closer in 3D depth dimension
        star.z -= currentSpeed;

        // Cycle stars back to far background when they exit visible screen borders
        if (
          star.z <= 0 ||
          oldX < 0 ||
          oldX > width ||
          oldY < 0 ||
          oldY > height
        ) {
          star.z = maxDepth;
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
          star.px = ((star.x / star.z) * fov) + cx;
          star.py = ((star.y / star.z) * fov) + cy;
          continue;
        }

        const newX = ((star.x / star.z) * fov) + cx;
        const newY = ((star.y / star.z) * fov) + cy;

        // Draw star trail or point based on velocity stretch multiplier
        const alpha = Math.min(1, 1 - star.z / maxDepth);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.45})`;
        ctx.lineWidth = Math.max(0.75, (1 - star.z / maxDepth) * 2.2);

        ctx.beginPath();
        ctx.moveTo(oldX, oldY);
        ctx.lineTo(newX, newY);
        ctx.stroke();

        star.px = newX;
        star.py = newY;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [progress]);

  // Concentric structural rotation rings alignment metrics
  const outerRingAngle = (progress / 100) * 360;
  const innerRingRadius = Math.max(50, 120 - (progress / 100) * 70); // Align radius down
  const midRingRadius = Math.max(70, 180 - (progress / 100) * 110);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%", 
        transition: { 
          duration: 0.9, 
          ease: [0.16, 1, 0.3, 1] 
        } 
      }}
      className="fixed inset-0 bg-neutral-950 font-body flex flex-col justify-between p-6 md:p-12 z-[9999] overflow-hidden select-none outline-none"
      id="preloader-container"
    >
      {/* Immersive Canvas Starfield Star-stretch Engine */}
      <canvas ref={canvasRef} className="absolute inset-0 block pointer-events-none" />

      {/* Futuristic Structural UI Guides Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-screen" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(255,255,255) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(255,255,255) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />
      
      {/* Glowing Starry Ambient Centerpiece backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.012] rounded-full blur-[140px] pointer-events-none" />

      {/* Top Margin Info HUD */}
      <div className="flex justify-between items-start w-full z-10" id="preloader-header">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-mono font-medium tracking-[0.3em] text-neutral-400">Voyage Protocol</span>
          <span className="text-[10px] text-neutral-500 font-mono mt-0.5">LAUNCH SEQUENCE LOCK IN PROGRESS</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase font-mono font-medium tracking-[0.3em] text-neutral-400">Navigation Bounds</span>
          <span className="text-[10px] text-neutral-500 font-mono mt-0.5">C-COORD // SF-34.992</span>
        </div>
      </div>

      {/* Centerpiece: Hyper-realistic Concentric Orbital Portal HUD */}
      <div className="flex flex-col items-center justify-center relative w-full flex-1 z-10" id="preloader-center">
        
        {/* Alignment Rings Space */}
        <div className="relative flex items-center justify-center w-[250px] h-[250px] overflow-visible">
          
          {/* Outer Alignment Orbit Ring */}
          <motion.div
            style={{ 
              width: `${midRingRadius * 2}px`, 
              height: `${midRingRadius * 2}px`,
              rotate: outerRingAngle
            }}
            className="absolute rounded-full border border-dashed border-white/10 flex items-center justify-center pointer-events-none duration-100"
          >
            {/* Nav Node Tracker Dot */}
            <div className="absolute -top-1 w-2 h-2 rounded-full bg-white/50 blur-[1px]" />
          </motion.div>

          {/* Middle Alignment Orbit Ring */}
          <motion.div
            style={{ 
              width: `${innerRingRadius * 2}px`, 
              height: `${innerRingRadius * 2}px`,
              rotate: -outerRingAngle * 1.5
            }}
            className="absolute rounded-full border border-white/5 flex items-center justify-center pointer-events-none duration-100"
          >
            {/* Secondary Star Guide Dot */}
            <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-white/30" />
          </motion.div>

          {/* Central Monogram Core */}
          <div className="relative flex items-center justify-center w-24 h-24">
            <svg className="absolute inset-0 transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="transparent"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="2"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="transparent"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="2"
                strokeDasharray="277"
                animate={{ strokeDashoffset: 277 - (277 * progress / 100) }}
                strokeLinecap="round"
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </svg>

            {/* Glowing Space Monogram Token Frame */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 rounded-full liquid-glass flex items-center justify-center font-heading italic text-3xl text-white select-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] border border-white/10"
              style={{
                boxShadow: progress >= 100 ? "0 0 25px rgba(255,255,255,0.25)" : ""
              }}
            >
              a
            </motion.div>
          </div>
        </div>

        {/* Cinematic Title & Space Lock HUD Copy */}
        <div className="mt-8 text-center">
          <motion.h2 
            animate={{ letterSpacing: progress >= 95 ? "0.22em" : "0.08em" }}
            transition={{ duration: 0.6 }}
            className="font-heading italic font-light text-2xl tracking-normal text-white uppercase text-center"
          >
            Aether Portal
          </motion.h2>
          <p className="text-[10px] font-mono tracking-[0.45em] font-light text-neutral-400 mt-2.5 uppercase">
            Trajectory Vector Plotting
          </p>
        </div>
      </div>

      {/* Bottom Status bar HUD layout */}
      <div className="flex flex-col items-center w-full pb-6 z-10 font-mono" id="preloader-footer">
        
        {/* Dynamic Frame Counter Percentage */}
        <div className="flex items-baseline gap-1 relative" id="preloader-metric-percent">
          <span className="text-7xl md:text-8xl font-light tracking-[-0.05em] text-white select-none tabular-nums leading-none">
            {progress.toString().padStart(3, "0")}
          </span>
          <span className="text-neutral-500 text-[11px] font-mono tracking-wider">UNIT // CALIB</span>
        </div>

        {/* Interactive Diagnostics Status Console bar */}
        <div className="mt-6 flex flex-col items-center gap-1.5" id="preloader-metric-status">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-[10px] tracking-[0.4em] text-neutral-200 font-light uppercase text-center max-w-[400px] transition-all duration-300">
              {statusText}
            </span>
          </div>

          <div className="w-48 h-[1px] bg-white/10 mt-2 relative overflow-hidden">
            <motion.div 
              style={{ left: `${progress - 100}%` }}
              className="absolute top-0 bottom-0 w-full bg-white/40 left-0 right-0 h-full"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
