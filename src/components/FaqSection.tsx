import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: "How do I secure a spot on the 2026 Mars Voyage?",
    answer: "Simply select 'Claim a Spot' on our navigation deck. Our admissions team will guide you through the physical screening, telemetry training, orbital licensing, and payload allocation steps.",
  },
  {
    question: "What technology powers the AI Scenery and Batch Production engines?",
    answer: "Our rendering pipelines utilize state-of-the-art neural diffusion networks paired with hardware-accelerated ray tracing. This dynamically matches ambient shadows, sky maps, and atmospheric diffusion constants to synthesize flawless imagery for any planetary environment.",
  },
  {
    question: "Is previous aerospace or high-gravity training required?",
    answer: "No prior pilot experience is required. Every civilian payload booking includes entry-level centrifuge integration, vestibular orientation, and automated cabin system training during your pre-launch sequence.",
  },
  {
    question: "How is data telemetry handled across deep space distances?",
    answer: "We deploy active quantum-entangled relay grids that maintain instantaneous sync for vital health registers. Standard high-bandwidth video logs are processed through super-positioned tactical beacons, subject to standard speed-of-light delays based on orbital positioning.",
  },
  {
    question: "Can I adjust or reschedule my designated launch window?",
    answer: "Yes, launches can be rescheduled up to 90 planetary days prior to liftoff. After that window, fuel allocation configurations, payload weight balance variables, and telemetry vectors are locked into orbital trajectories.",
  },
];

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 px-6 md:px-16 lg:px-20 z-10 overflow-hidden" 
      id="section-faq"
    >
      {/* Background radial glow */}
      <div className="absolute pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px] z-0" />

      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col md:flex-row gap-12 md:gap-16">
        
        {/* Left Column: FAQ title and brief note */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/3 flex flex-col justify-start"
          id="faq-left"
        >
          <p className="text-sm font-body text-white/50 mb-4 tracking-wide uppercase">
            // FAQ
          </p>
          <h2 className="font-heading italic text-white text-5xl md:text-6xl leading-[0.95] tracking-[-2px] mb-6">
            Inquiries answered
          </h2>
          <p className="text-sm text-white/60 font-body font-light leading-relaxed">
            Everything you need to know about preparing for deep-space transport, autonomous AI cinematography, and production parameters.
          </p>
        </motion.div>

        {/* Right Column: Accordion Items */}
        <div className="w-full md:w-2/3 flex flex-col gap-4" id="faq-accordions">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                onClick={() => toggleIndex(index)}
                className="liquid-glass rounded-2xl p-5 md:p-6 transition-all duration-300 select-none cursor-pointer border border-transparent hover:border-white/5"
                id={`faq-item-${index}`}
              >
                {/* Accordion Header */}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-body font-medium text-base md:text-lg text-white/95 leading-snug">
                    {item.question}
                  </h3>
                  
                  {/* Rotating Chevron wrapped in an elegant interactive liquid-glass circle */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className="w-9 h-9 md:w-10 md:h-10 rounded-full liquid-glass flex items-center justify-center shrink-0 text-white/70 hover:text-white transition-colors"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Animated Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm md:text-base text-white/70 font-body font-light leading-relaxed pr-6 select-text">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
