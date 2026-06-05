import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, Rocket, Compass, ArrowRight } from "lucide-react";

interface Voyage {
  id: string;
  codename: string;
  destination: string;
  launchDate: string;
  duration: string;
  vehicle: string;
  occupancy: number;
  trajectory: string;
  status: string;
  details: string;
}

const voyagesData: Voyage[] = [
  {
    id: "v-01",
    codename: "AST-GALE",
    destination: "Mars Prime",
    launchDate: "August 12, 2026",
    duration: "210 Earth Days",
    vehicle: "Astraea-X Heavy",
    occupancy: 84,
    trajectory: "Hohmann Transfer Orbit",
    status: "Crew Selection Active",
    details: "The inaugural human colonization flight entering Gale Crater, equipped with automated biosphere landing kits and deep-drilling telemetry payloads."
  },
  {
    id: "v-02",
    codename: "EUR-CHAOS",
    destination: "Europa Sentinel",
    launchDate: "October 18, 2029",
    duration: "2.8 Earth Years",
    vehicle: "Vela Superheavy",
    occupancy: 42,
    trajectory: "Gravity Assist Flightpath",
    status: "Payload Staging",
    details: "A high-shielded robotic-human research excursion aiming to descend into Conamara Chaos to establish the first multi-seasonal sub-surface aquatic drone array."
  },
  {
    id: "v-03",
    codename: "TIT-MARE",
    destination: "Titan Horizon",
    launchDate: "March 04, 2032",
    duration: "4.5 Earth Years",
    vehicle: "Zeno Fusion Sovereign",
    occupancy: 15,
    trajectory: "Direct Hohmann Fusion-Burst",
    status: "Scheduled",
    details: "Manning an atmospheric exploration balloon base over Ligeia Mare to sample heavy liquid hydrocarbon dynamics and deploy dense quantum laser relay beacons."
  }
];

export function VoyagesSection() {
  const [selectedVoyageId, setSelectedVoyageId] = useState<string>("v-01");

  const activeVoyage = voyagesData.find(v => v.id === selectedVoyageId) || voyagesData[0];

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 px-6 md:px-16 lg:px-20 z-10 overflow-hidden" 
      id="section-voyages"
    >
      {/* Background soft ambient grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          id="voyages-hdr"
        >
          <div>
            <span className="text-xs font-mono text-white/50 tracking-wider uppercase block mb-3">
              // Cosmic Schedules
            </span>
            <h2 className="font-heading italic text-white text-5xl md:text-7xl tracking-[-2px] leading-none">
              Orbital Voyages
            </h2>
          </div>
          <p className="text-sm md:text-base text-white/60 font-body font-light max-w-md leading-relaxed">
            Choose your window to the cosmos. Schedule details reflect simulated orbital alignments and vehicle status values.
          </p>
        </motion.div>

        {/* Section Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8" id="voyages-grid-container">
          
          {/* Left: Interactive List of Voyages (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4" id="voyages-list-column">
            {voyagesData.map((item) => {
              const isActive = selectedVoyageId === item.id;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setSelectedVoyageId(item.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all border ${
                    isActive 
                      ? "liquid-glass-strong border-white/20 shadow-white/5 shadow-md" 
                      : "liquid-glass border-transparent hover:border-white/5"
                  }`}
                  id={`voyage-card-${item.id}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">
                      {item.codename}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider ${
                      isActive ? "bg-white text-black" : "bg-white/5 text-white/60"
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-heading italic text-2xl text-white mb-2">
                    {item.destination}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-white/60 font-mono mt-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 opacity-70" />
                      {item.launchDate.split(", ")[1]}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 opacity-70" />
                      {item.occupancy}% Filled
                    </span>
                  </div>

                  {/* Highlight bar indicators */}
                  {isActive && (
                    <motion.div
                      layoutId="active-bar"
                      className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right: Detailed Telescope Spec Panel (7 cols) */}
          <div className="lg:col-span-7" id="voyages-spec-column">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVoyage.id}
                initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                className="liquid-glass rounded-3xl p-8 h-full flex flex-col justify-between border border-white/5"
                id="voyage-spec-viewer"
              >
                {/* Header info */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-5 mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-white/50 tracking-wider">
                        DESTINATION LOG
                      </span>
                      <h4 className="font-heading italic text-4xl text-white mt-1">
                        {activeVoyage.destination}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-white/50 tracking-wider block">
                        VESSEL ASSIGNED
                      </span>
                      <span className="text-sm font-mono font-medium text-white/90 block mt-1">
                        {activeVoyage.vehicle}
                      </span>
                    </div>
                  </div>

                  <p className="text-white/80 font-body font-light text-base leading-relaxed mb-8">
                    {activeVoyage.details}
                  </p>

                  {/* Live Telemetry stats */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                    <div className="p-4 rounded-xl liquid-glass border border-white/5">
                      <span className="text-[10px] font-mono text-white/40 block mb-1.5 tracking-wider">
                        TRANSIT DURATION
                      </span>
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-white/80" />
                        <span className="text-sm font-mono text-white/95">
                          {activeVoyage.duration}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl liquid-glass border border-white/5">
                      <span className="text-[10px] font-mono text-white/40 block mb-1.5 tracking-wider">
                        TRAJECTORY VECTOR
                      </span>
                      <div className="flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-white/80" />
                        <span className="text-sm font-mono text-white/95 truncate block max-w-full">
                          {activeVoyage.trajectory.split(" ")[0]} Orbit
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl liquid-glass border border-white/5 col-span-2 md:col-span-1">
                      <span className="text-[10px] font-mono text-white/40 block mb-1.5 tracking-wider">
                        SEAT RESERVATIONS
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${activeVoyage.occupancy}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="bg-white h-full"
                          />
                        </div>
                        <span className="text-sm font-mono text-white/95">
                          {activeVoyage.occupancy}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated booking action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 mt-4">
                  <span className="text-xs font-mono text-white/50 leading-relaxed text-center sm:text-left">
                    * Cabin spaces are configured dynamically based on weight balance payload allocations.
                  </span>
                  <button 
                    onClick={() => {
                      const bookings = document.getElementById("section-plan-launch");
                      if (bookings) {
                        bookings.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="liquid-glass-strong hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all text-sm font-medium px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer text-white whitespace-nowrap self-stretch sm:self-auto justify-center"
                  >
                    Hold Cabin Slot
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
