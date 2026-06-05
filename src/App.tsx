import { useEffect, useState } from "react";
import { ArrowUpRight, Play, Clock, Globe, ArrowUp } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, useScroll, AnimatePresence } from "motion/react";
import { FadingVideo } from "./components/FadingVideo";
import { BlurText } from "./components/BlurText";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { FaqSection } from "./components/FaqSection";
import { VoyagesSection } from "./components/VoyagesSection";
import { WorldsSection } from "./components/WorldsSection";
import { InnovationSection } from "./components/InnovationSection";
import { PlanLaunchSection } from "./components/PlanLaunchSection";
import { VoyageHighlights } from "./components/VoyageHighlights";
import { ScrollRevealSection } from "./components/ScrollRevealSection";
import { CapabilityCard } from "./components/CapabilityCard";
import { Preloader } from "./components/Preloader";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Freeze scrollbar during cinematic preloader entrance
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  // Scroll progress tracker
  const { scrollYProgress } = useScroll();

  // Floating Back to Top button visibility state
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Parallax motion tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Translate vectors: hero slides further due to bigger extra margin
  const heroX = useTransform(smoothX, [-0.5, 0.5], [-45, 45]);
  const heroY = useTransform(smoothY, [-0.5, 0.5], [-45, 45]);

  // Capabilities section (slightly tighter movement border clearance)
  const capX = useTransform(smoothX, [-0.5, 0.5], [-25, 25]);
  const capY = useTransform(smoothY, [-0.5, 0.5], [-25, 25]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth) - 0.5; // range: -0.5 to 0.5
      const y = (event.clientY / innerHeight) - 0.5; // range: -0.5 to 0.5
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="bg-black text-white min-h-screen selection:bg-white/30 selection:text-white" id="main-container">
      {/* Cinematic Space Travel Preloader Screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Custom Circular Cursor */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-white z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Shared Navbar */}
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-between" id="section-hero">
        {/* Background Video inside subtle mouse-parallax wrapper */}
        <motion.div
          style={{ x: heroX, y: heroY }}
          className="absolute inset-x-[-10%] inset-y-[-10%] w-[120%] h-[120%] z-0 pointer-events-none"
        >
          <FadingVideo
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Content Layer (z-10) */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-between max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          
          {/* Spacer to push content below navbar */}
          <div className="h-28" />

          {/* Hero Content (Centered) */}
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto py-12">
            
            {/* Badge (delay 0.4s) */}
            <motion.div
              initial={{ filter: "blur(10px)", opacity: 0, y: 20, scale: 0.92 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="liquid-glass rounded-full p-1 flex items-center gap-2 max-w-full text-left cursor-default"
              id="hero-badge"
            >
              <span className="bg-white text-black px-2.5 py-0.5 text-[10px] font-semibold rounded-full uppercase tracking-wider">
                New
              </span>
              <span className="text-xs sm:text-sm text-white/90 pr-3 font-body font-normal">
                Maiden Crewed Voyage to Mars Arrives 2026
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mt-8 select-none">
              <BlurText
                text="Venture Past Our Sky Across the Universe"
                className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-3xl justify-center tracking-[-3px]"
              />
            </div>

            {/* Subheading (delay 0.8s) */}
            <motion.p
              initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="mt-6 text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-snug"
              id="hero-subheading"
            >
              Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
            </motion.p>

            {/* CTAs (delay 1.1s) */}
            <motion.div
              initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
              className="flex items-center gap-6 mt-8 justify-center"
              id="hero-ctas"
            >
              <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 transition-all duration-200">
                Start Your Voyage
                <ArrowUpRight className="h-5 w-5" />
              </button>
              <button className="flex items-center gap-2 text-white/90 font-body text-sm font-medium hover:text-white transition-colors cursor-pointer group">
                View Liftoff
                <span className="flex items-center justify-center p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-all">
                  <Play className="h-3 w-3 fill-white text-white" />
                </span>
              </button>
            </motion.div>

            {/* Stats row (delay 1.3s) - Responsive Flex-col/row conversion */}
            <motion.div
              initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row justify-center items-stretch gap-4 mt-12 w-full max-w-lg"
              id="hero-stats"
            >
              {/* Card 1 */}
              <div className="liquid-glass p-5 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between items-start text-left">
                <div className="p-1 rounded-full bg-white/5 border border-white/10 mb-6">
                  <Clock className="h-7 w-7 text-white stroke-[1.25]" />
                </div>
                <div>
                  <span className="font-heading italic text-white text-4xl tracking-[-1px] leading-none block">
                    34.5 Min
                  </span>
                  <span className="text-xs text-white/60 font-body font-light mt-1.5 block">
                    Average Videos Watch Time
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="liquid-glass p-5 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between items-start text-left">
                <div className="p-1 rounded-full bg-white/5 border border-white/10 mb-6">
                  <Globe className="h-7 w-7 text-white stroke-[1.25]" />
                </div>
                <div>
                  <span className="font-heading italic text-white text-4xl tracking-[-1px] leading-none block">
                    2.8B+
                  </span>
                  <span className="text-xs text-white/60 font-body font-light mt-1.5 block">
                    Users Across the Globe
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Partners (delay 1.4s) */}
          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            className="flex flex-col items-center gap-4 pb-8"
            id="hero-partners"
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white/80 text-center">
              Collaborating with top aerospace pioneers globally
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-16 mt-2 select-none w-full">
              {["Aeon", "Vela", "Apex", "Orbit", "Zeno"].map((name) => (
                <span
                  key={name}
                  className="font-heading italic text-white text-2xl md:text-3xl tracking-tight opacity-75 hover:opacity-100 transition-opacity"
                >
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Voyage Selection Section */}
      <ScrollRevealSection>
        <VoyagesSection />
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-voyages">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Voyage Highlights Gallery */}
      <ScrollRevealSection>
        <VoyageHighlights />
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-highlights">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* SECTION 2: CAPABILITIES */}
      <ScrollRevealSection>
        <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-between" id="section-capabilities">
        {/* Background Video inside subtle mouse-parallax wrapper (slightly enlarged to clip during slide movement) */}
        <motion.div
          style={{ x: capX, y: capY }}
          className="absolute inset-x-[-5%] inset-y-[-5%] w-[110%] h-[110%] z-0 pointer-events-none"
        >
          <FadingVideo
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Content Layer (z-10) */}
        <div className="relative z-10 px-6 md:px-16 lg:px-20 pt-28 pb-12 flex flex-col min-h-screen justify-between max-w-7xl mx-auto w-full">
          
          {/* Header (mb-auto) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-auto self-start"
            id="capabilities-header"
          >
            <p className="text-sm font-body text-white/80 mb-6 tracking-wide">
              // Capabilities
            </p>
            <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
              Production
              <br />
              evolved
            </h2>
          </motion.div>

          {/* Three cards with dynamic mouse-glow following hover effect */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16" id="capabilities-grid">
            
            {/* Card 1: AI Scenery */}
            <ScrollRevealSection staggerIndex={0} className="h-full flex flex-col">
              <CapabilityCard
                id="capability-card-1"
                icon={
                  <svg className="h-6 w-6" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24">
                    <path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z" />
                  </svg>
                }
                tags={["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"]}
                title="AI Scenery"
                description="AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests."
              />
            </ScrollRevealSection>

            {/* Card 2: Batch Production */}
            <ScrollRevealSection staggerIndex={1} className="h-full flex flex-col">
              <CapabilityCard
                id="capability-card-2"
                icon={
                  <svg className="h-6 w-6" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24">
                    <path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z" />
                  </svg>
                }
                tags={["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"]}
                title="Batch Production"
                description="Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching."
              />
            </ScrollRevealSection>

            {/* Card 3: Smart Lighting */}
            <ScrollRevealSection staggerIndex={2} className="h-full flex flex-col">
              <CapabilityCard
                id="capability-card-3"
                icon={
                  <svg className="h-6 w-6" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24">
                    <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z" />
                  </svg>
                }
                tags={["Ray Tracing", "Physical Shadows", "Studio Quality", "Sunlight Sync"]}
                title="Smart Lighting"
                description="Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight."
              />
            </ScrollRevealSection>

          </div>
        </div>
      </section>
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-2">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Planetary Destinations Section */}
      <ScrollRevealSection>
        <WorldsSection />
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-3">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Invention/Innovation Subsystems Section */}
      <ScrollRevealSection>
        <InnovationSection />
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-4">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Flight Trajectory Booking Planner */}
      <ScrollRevealSection>
        <PlanLaunchSection />
      </ScrollRevealSection>

      {/* SECTION BREAK SEPARATOR */}
      <div className="relative w-full h-[1px] bg-transparent z-10 overflow-hidden" id="section-break-faq">
        <motion.div
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Frequently Asked Questions Section */}
      <ScrollRevealSection>
        <FaqSection />
      </ScrollRevealSection>

      {/* Footer Section */}
      <Footer />

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-12 h-12 rounded-full liquid-glass-strong flex items-center justify-center text-white z-50 cursor-pointer shadow-lg border border-white/15"
            aria-label="Back to top"
            id="back-to-top-btn"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}
