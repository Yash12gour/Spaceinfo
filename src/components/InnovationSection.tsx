import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Zap, Sparkles, Cpu, Radio, Activity } from "lucide-react";

interface Subsystem {
  id: string;
  name: string;
  category: string;
  power: string;
  syncFactor: string;
  coreTemp: string;
  operationalStatus: string;
  textDescription: string;
  metrics: { name: string; val: string; percent: number }[];
}

const subsystems: Subsystem[] = [
  {
    id: "propulsion",
    name: "Ion-Fusion Propulsion Core",
    category: "PHYSICS ENGINE",
    power: "8.4 GW",
    syncFactor: "99.98%",
    coreTemp: "4.8M Kelvin",
    operationalStatus: "Balanced Equilibrium",
    textDescription: "Harnessing controlled helium-3 thermonuclear particles stabilized inside complex high-field magnetic solenoids to provide record-breaking interplanetary thrust with nearly zero propellant mass waste.",
    metrics: [
      { name: "Magnetic Confinement Stability", val: "99.85%", percent: 99.85 },
      { name: "Specific Impulse efficiency", val: "14,200 s", percent: 94.6 },
      { name: "Thrust Vector Adaptability", val: "99.91%", percent: 99.91 }
    ]
  },
  {
    id: "comms",
    name: "Quantum-Entangled Relay Grid",
    category: "TELEMETRY & SYNC",
    power: "1.2 GW",
    syncFactor: "100.00%",
    coreTemp: "1.04 Kelvin",
    operationalStatus: "Active Sync",
    textDescription: "Utilizing super-positioned atomic state registers linked across deep solar system coordinates, allowing instantaneous health logs and video command signals to bypass standard orbital distance lag.",
    metrics: [
      { name: "Entanglement Symmetrical Retention", val: "100.00%", percent: 100 },
      { name: "High-Bandwidth Laser Throughput", val: "4.8 Pbps", percent: 88.2 },
      { name: "Packet Quantum Loss Reserve", val: "0.000 ppm", percent: 99.99 }
    ]
  },
  {
    id: "rendering",
    name: "AI Diffusion Atmosphere Synthesizer",
    category: "IMAGERY PIPELINE",
    power: "420 MW",
    syncFactor: "99.12%",
    coreTemp: "310 Kelvin",
    operationalStatus: "Active Rendering",
    textDescription: "A massively parallel cluster of hardware-accelerated tensor matrices designed to actively scan and composite alien atmospheric dust maps into stable natural visual presets in microseconds.",
    metrics: [
      { name: "Atmospheric Density Matching", val: "99.94%", percent: 99.94 },
      { name: "Global Illumination Consistency", val: "99.81%", percent: 99.81 },
      { name: "Volumetric Dust Map Precision", val: "995/1000 ppm", percent: 99.5 }
    ]
  }
];

export function InnovationSection() {
  const [selectedSubsystem, setSelectedSubsystem] = useState<string>("propulsion");
  const [pulse, setPulse] = useState<number>(0);

  // Live diagnostic ticker pulse simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => (p + 1) % 100);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const activeSub = subsystems.find(s => s.id === selectedSubsystem) || subsystems[0];

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 px-6 md:px-16 lg:px-20 z-10 overflow-hidden" 
      id="section-innovation"
    >
      {/* Subtle geometric radar guidelines */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] border border-white/[0.03] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[550px] h-[550px] border border-white/[0.01] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" id="innovation-hdr">
          <div>
            <span className="text-xs font-mono text-white/50 tracking-wider uppercase block mb-3">
              // Aerospace Tech-spec List
            </span>
            <h2 className="font-heading italic text-white text-5xl md:text-7xl tracking-[-2px] leading-none">
              Invention Stack
            </h2>
          </div>
          <p className="text-sm md:text-base text-white/60 font-body font-light max-w-md leading-relaxed">
            Unveiling deep-space architecture engineered to bypass extreme light speeds, cold solar zones, and planetary hazard states.
          </p>
        </div>

        {/* Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="innovation-core-grid">
          
          {/* Left Column: Diagnostics Viewport (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6" id="innovation-diag-column">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSub.id}
                initial={{ opacity: 0, scale: 0.99, filter: "blur(3px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.99, filter: "blur(3px)" }}
                transition={{ duration: 0.4 }}
                className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/5 flex flex-col justify-between min-h-[420px] sm:min-h-[480px]"
                id="innovation-specs-terminal"
              >
                {/* Header Row */}
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-5 mb-6 gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-white/40 block tracking-widest uppercase">
                        {activeSub.category}
                      </span>
                      <h3 className="font-heading italic text-3xl md:text-4xl text-white mt-1">
                        {activeSub.name}
                      </h3>
                    </div>
                    <span 
                      className="px-2.5 py-1 rounded-full text-[9px] font-mono text-white/80 bg-white/5 border border-white/10 shrink-0 uppercase tracking-widest flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {activeSub.operationalStatus}
                    </span>
                  </div>

                  <p className="text-white/80 text-sm md:text-base font-body font-light leading-relaxed mb-8">
                    {activeSub.textDescription}
                  </p>

                  {/* Operational Metrics list */}
                  <div className="flex flex-col gap-4" id="tech-metrics-bars">
                    {activeSub.metrics.map((metric) => (
                      <div key={metric.name} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-white/80">{metric.name}</span>
                          <span className="text-white font-medium">{metric.val}</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.percent}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="bg-white h-full rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Diagnostic strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 mt-6 text-xs font-mono text-white/55">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5" />
                    <span>SYS_LOAD: NORMAL</span>
                  </div>
                  <div>Power: {activeSub.power}</div>
                  <div>Temp: {activeSub.coreTemp}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Dynamic Controller panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4" id="innovation-controller-column">
            {subsystems.map((sub) => {
              const isActive = sub.id === selectedSubsystem;
              return (
                <motion.div
                  key={sub.id}
                  onClick={() => setSelectedSubsystem(sub.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative p-6 rounded-2xl cursor-pointer border transition-all flex items-start gap-4 ${
                    isActive 
                      ? "liquid-glass-strong border-white/20 shadow-lg" 
                      : "liquid-glass border-transparent hover:border-white/5"
                  }`}
                  id={`subsystem-card-${sub.id}`}
                >
                  <div className={`p-3 rounded-xl ${isActive ? "bg-white text-black" : "bg-white/5 text-white/60"} shrink-0`}>
                    {sub.id === "propulsion" && <Zap className="w-5 h-5" />}
                    {sub.id === "comms" && <Radio className="w-5 h-5" />}
                    {sub.id === "rendering" && <Cpu className="w-5 h-5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-mono text-white/40 tracking-wider block uppercase mb-1">
                      {sub.category}
                    </span>
                    <h4 className="font-heading italic text-xl text-white truncate">
                      {sub.name.split(" ")[0]} {sub.name.split(" ")[1] || ""}
                    </h4>
                    <p className="text-xs text-white/60 font-body font-light mt-1.5 line-clamp-2">
                      {sub.textDescription}
                    </p>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="subsystem-bullet"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
