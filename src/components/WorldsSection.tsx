import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Thermometer, Compass, Sun, ShieldAlert, Orbit, Percent } from "lucide-react";

interface WorldData {
  id: string;
  name: string;
  tagline: string;
  distance: string;
  gravity: string;
  temp: string;
  atmosphere: string;
  notableFeature: string;
  atmosphereBreakdown: { label: string; value: number }[];
  colorTheme: string; // glows
  customIcon: string;
  sceneryDescription: string;
}

const worldsData: WorldData[] = [
  {
    id: "mars",
    name: "Mars",
    tagline: "The Rust-Red Frontier",
    distance: "1.52 AU",
    gravity: "0.38 G",
    temp: "-62°C",
    atmosphere: "Thin, Carbon Dioxide",
    notableFeature: "Olympus Mons, Gale Crater",
    colorTheme: "from-orange-500/20 via-red-500/10 to-transparent",
    customIcon: "♂",
    sceneryDescription: "Winds sweep iron oxide dust across vast polar ice plains, giving life to deep-indigo twilight horizons and sprawling canyon rifts that run deeper than Earth's grandest channels.",
    atmosphereBreakdown: [
      { label: "Carbon Dioxide", value: 95.3 },
      { label: "Nitrogen", value: 2.7 },
      { label: "Argon", value: 1.6 },
      { label: "Oxygen & Others", value: 0.4 }
    ]
  },
  {
    id: "europa",
    name: "Europa",
    tagline: "The Frozen Aquatic",
    distance: "5.20 AU",
    gravity: "0.134 G",
    temp: "-160°C",
    atmosphere: "Trace Oxygen Aura",
    notableFeature: "Conamara Chaos Ice Fractures",
    colorTheme: "from-cyan-500/20 via-blue-500/10 to-transparent",
    customIcon: "♃",
    sceneryDescription: "Encased in absolute crystalline water ice, Europa hosts active deep oceans warmed by tidal gravitational friction, showing immense geometric fracture trails under the massive shadow of Jupiter.",
    atmosphereBreakdown: [
      { label: "Molecular Oxygen", value: 98.5 },
      { label: "Water Vapor", value: 1.2 },
      { label: "Trace Helium", value: 0.3 }
    ]
  },
  {
    id: "titan",
    name: "Titan",
    tagline: "The Amber Horizon",
    distance: "9.58 AU",
    gravity: "0.14 G",
    temp: "-179°C",
    atmosphere: "Dense, Thick Nitrogen",
    notableFeature: "Ligeia Mare Hydrocarbon Lakes",
    colorTheme: "from-amber-600/20 via-yellow-600/10 to-transparent",
    customIcon: "♄",
    sceneryDescription: "The only moon in our solar system with a substantial atmosphere. Amber fog cloaks rolling frozen dunes and quiet, mirror-like lakes composed of liquid methane and dense organic sediment.",
    atmosphereBreakdown: [
      { label: "Diatomic Nitrogen", value: 94.2 },
      { label: "Methane", value: 5.65 },
      { label: "Hydrogen & Ethane", value: 0.15 }
    ]
  }
];

export function WorldsSection() {
  const [activeWorldId, setActiveWorldId] = useState<string>("mars");

  const activeWorld = worldsData.find(w => w.id === activeWorldId) || worldsData[0];

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 px-6 md:px-16 lg:px-20 z-10 overflow-hidden" 
      id="section-worlds"
    >
      {/* Absolute glow following active planet choice */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-white/[0.015] via-white/[0.005] to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Dynamic atmospheric color backdrop glow */}
      <div className={`absolute top-0 right-0 w-[40vw] h-[40vw] bg-gradient-radial ${activeWorld.colorTheme} rounded-full blur-[140px] opacity-40 transition-all duration-1000 pointer-events-none z-0`} />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" id="worlds-hdr">
          <div>
            <span className="text-xs font-mono text-white/50 tracking-wider uppercase block mb-3">
              // Environment Atlas
            </span>
            <h2 className="font-heading italic text-white text-5xl md:text-7xl tracking-[-2px] leading-none">
              Explore Worlds
            </h2>
          </div>
          
          {/* Custom Navigation Tabs for Worlds Selection */}
          <div className="flex items-center gap-2 p-1 rounded-full liquid-glass border border-white/5 self-start" id="worlds-tab-list">
            {worldsData.map((world) => {
              const checked = world.id === activeWorldId;
              return (
                <button
                  key={world.id}
                  onClick={() => setActiveWorldId(world.id)}
                  className={`px-5 py-2 text-xs font-mono rounded-full tracking-wider transition-all cursor-pointer relative ${
                    checked ? "text-black font-semibold" : "text-white/60 hover:text-white"
                  }`}
                  id={`world-tab-btn-${world.id}`}
                >
                  {checked && (
                    <motion.div
                      layoutId="active-world-pill"
                      className="absolute inset-0 bg-white rounded-full z-0"
                      transition={{ type: "spring", stiffness: 350, damping: 24 }}
                    />
                  )}
                  <span className="relative z-10">{world.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Details Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWorld.id}
            initial={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-6"
            id="worlds-interactive-container"
          >
            
            {/* Left Box: Summary Details & Large glyph indicator (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between liquid-glass p-6 sm:p-8 rounded-3xl border border-white/5 gap-8" id="world-card-left">
              <div>
                <span className="text-sm font-mono text-white/40 block tracking-widest uppercase mb-1">
                  DESTINATION GEOMETRY
                </span>
                <h3 className="font-heading italic text-white text-5xl leading-tight">
                  {activeWorld.name}
                </h3>
                <p className="text-white/60 text-xs font-mono tracking-widest uppercase border-b border-white/5 pb-4 mt-2">
                  {activeWorld.tagline}
                </p>

                <p className="text-sm md:text-base font-body font-light text-white/80 leading-relaxed mt-6">
                  {activeWorld.sceneryDescription}
                </p>
              </div>

              {/* Large Stylized Astronomical Sigil representing the planet */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-4">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-serif text-3xl text-white/80 shrink-0">
                  {activeWorld.customIcon}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-white/40 block tracking-wider">
                    REPRESENTATIVE SYSTEM SYMBOL
                  </span>
                  <span className="text-sm text-white/90 font-mono">
                    Solar System Orbit No. {activeWorld.id === "mars" ? "4" : activeWorld.id === "europa" ? "5 (Moon)" : "6 (Moon)"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Box: Atmospheric metrics & gauges (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6" id="world-card-right">
              
              {/* Telemetry Numbers row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="world-telemetry-numbers">
                <div className="liquid-glass rounded-2xl p-5 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Sun className="w-4 h-4 text-white/60" />
                    <span className="text-[10px] font-mono text-white/40 tracking-wider">DIST. TO SUN</span>
                  </div>
                  <span className="text-2xl font-mono text-white font-medium">{activeWorld.distance}</span>
                </div>

                <div className="liquid-glass rounded-2xl p-5 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Orbit className="w-4 h-4 text-white/60" />
                    <span className="text-[10px] font-mono text-white/40 tracking-wider">SURFACE GRAVITY</span>
                  </div>
                  <span className="text-2xl font-mono text-white font-medium">{activeWorld.gravity}</span>
                </div>

                <div className="liquid-glass rounded-2xl p-5 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-4 h-4 text-white/60" />
                    <span className="text-[10px] font-mono text-white/40 tracking-wider">AMBIENT TEMP</span>
                  </div>
                  <span className="text-2xl font-mono text-white font-medium">{activeWorld.temp}</span>
                </div>
              </div>

              {/* Composition Graph Card */}
              <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/5 flex-1 flex flex-col justify-between" id="world-atmosphere-breakdown">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldAlert className="w-4 h-4 text-white/60" />
                    <span className="text-[10px] font-mono text-white/40 tracking-wider">ATMOSPHERE MATRIX</span>
                  </div>
                  <p className="text-white font-body font-light text-sm mb-6 leading-normal">
                    The chemical landscape consists of <span className="font-medium text-white">{activeWorld.atmosphere}</span>. Baseline planetary landing configurations require tailored gas separation scrubbing before deployment.
                  </p>
                </div>

                {/* Styled Bar Graph representation */}
                <div className="flex flex-col gap-4 mt-2" id="composition-gas-bars">
                  {activeWorld.atmosphereBreakdown.map((gas) => (
                    <div key={gas.label} className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-xs font-mono text-white/90">
                        <span>{gas.label}</span>
                        <span className="text-white/60">{gas.value}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${gas.value}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full bg-white/80 rounded-full`}
                          style={{
                            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.2), rgba(255,255,255,0.95))"
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mt-8 border-t border-white/5 pt-4">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Telemetry source AST-GALE array (2026 calibrated standard).</span>
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
