import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { MoveLeft, MoveRight, Eye, RefreshCw, Milestone } from "lucide-react";

interface HighlightCard {
  id: string;
  title: string;
  location: string;
  exposure: string;
  timestamp: string;
  imageUrl: string;
  details: string;
}

const highlightsData: HighlightCard[] = [
  {
    id: "hl-01",
    title: "Primary Ignition Shift",
    location: "Low Earth Orbit Staging",
    exposure: "F/8.0 • 1/8000s • ISO 100",
    timestamp: "2026-08-12 14:02 UTC",
    imageUrl: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=1200&auto=format&fit=crop",
    details: "High-speed camera captures secondary plasma combustion sequences as Astraea-X rockets unlock escape velocity over the Indian Ocean."
  },
  {
    id: "hl-02",
    title: "Borealis in Indigo",
    location: "Sabatier Ridge Explorer",
    exposure: "F/1.4 • 30s • ISO 3200",
    timestamp: "2026-11-20 03:45 UTC",
    imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1200&auto=format&fit=crop",
    details: "An incredible exposure of red iron oxide dust clouds reflecting localized atmospheric electrostatic currents and glowing ion winds."
  },
  {
    id: "hl-03",
    title: "Quantum Grid Uplink",
    location: "Europa Sentinel Terminal",
    exposure: "F/4.0 • 1/120s • ISO 800",
    timestamp: "2027-01-05 09:12 UTC",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    details: "Testing the high-bandwidth laser telemetry antenna array against the swirling atmospheric storm bands of western Jupiter."
  },
  {
    id: "hl-04",
    title: "Deep Field Luminescence",
    location: "Zeno Sovereign Transit",
    exposure: "F/2.8 • 120s • ISO 1600",
    timestamp: "2027-04-18 22:50 UTC",
    imageUrl: "https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=1200&auto=format&fit=crop",
    details: "Calibrating standard tactical spectrography arrays by imaging interstellar hydrogen gases during direct deep nuclear-burst maneuvers."
  },
  {
    id: "hl-05",
    title: "The Amber Shallows",
    location: "Ligeia Mare Balloon Dock",
    exposure: "F/5.6 • 1/250s • ISO 400",
    timestamp: "2027-07-30 11:15 UTC",
    imageUrl: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=1200&auto=format&fit=crop",
    details: "Hovering at low elevations above thick liquid methane fields, catching reflections of Saturn's golden rings through yellow nitrogen fog."
  }
];

export function VoyageHighlights() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragLimit, setDragLimit] = useState<number>(0);
  const [activeHighlight, setActiveHighlight] = useState<HighlightCard | null>(null);

  const calculateDragLimit = () => {
    if (containerRef.current && trackRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const trackWidth = trackRef.current.scrollWidth;
      setDragLimit(Math.min(0, containerWidth - trackWidth));
    }
  };

  useEffect(() => {
    // Small timeout to ensure images are partially loaded/DOM has settled bounds
    const timer = setTimeout(calculateDragLimit, 500);
    window.addEventListener("resize", calculateDragLimit);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateDragLimit);
    };
  }, []);

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 z-10 overflow-hidden" 
      id="section-highlights"
    >
      {/* Background Soft Flare Accent */}
      <div className="absolute pointer-events-none top-0 right-1/4 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-[100px] z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20 flex flex-col gap-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          id="highlights-header"
        >
          <div>
            <span className="text-xs font-mono text-white/50 tracking-wider uppercase block mb-3">
              // Imagery Repository
            </span>
            <h2 className="font-heading italic text-white text-5xl md:text-7xl tracking-[-2px] leading-none">
              Voyage Highlights
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 max-w-md">
            <p className="text-sm text-white/60 font-body font-light leading-relaxed text-left md:text-right">
              Glance at raw telemetry logs captured by high-speed diagnostic drones and crew cameras during active planetary alignments.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mt-1">
              <Milestone className="w-3.5 h-3.5" />
              <span>DRAG CARDS TO EXPLORE GALERIES</span>
            </div>
          </div>
        </motion.div>

        {/* DRAGGABLE CAROUSEL CONTAINER */}
        <div 
          ref={containerRef} 
          className="relative w-full overflow-hidden select-none px-1 py-4"
          id="carousel-outer-container"
        >
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: dragLimit, right: 0 }}
            dragElastic={0.15}
            whileTap={{ cursor: "grabbing" }}
            className="flex gap-6 cursor-grab w-max"
            id="carousel-track"
          >
            {highlightsData.map((highlight, index) => (
              <motion.div
                key={highlight.id}
                whileHover={{ y: -5 }}
                className="w-[280px] sm:w-[360px] md:w-[420px] rounded-3xl liquid-glass overflow-hidden border border-white/5 p-4 flex flex-col justify-between shrink-0 hover:border-white/10 transition-colors"
                id={`highlight-card-${index}`}
              >
                {/* Image layout container */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-white/5 border border-white/5" id={`highlight-img-wrap-${index}`}>
                  <img
                    src={highlight.imageUrl}
                    alt={highlight.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover pointer-events-none brightness-95 contrast-105 hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Shutter Stats overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/70">
                    <span className="bg-black/50 backdrop-blur-md px-2 py-1 rounded">
                      {highlight.exposure}
                    </span>
                    <span className="bg-black/50 backdrop-blur-md px-2 py-1 rounded">
                      {highlight.id}
                    </span>
                  </div>
                </div>

                {/* Text specifics */}
                <div className="mt-5 flex flex-col justify-between flex-1" id={`highlight-text-wrap-${index}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-white/40 mb-1.5">
                      <span className="uppercase">{highlight.location}</span>
                      <span>{highlight.timestamp.split(" ")[0]}</span>
                    </div>

                    <h3 className="font-heading italic text-2xl md:text-3xl text-white leading-tight mb-2">
                      {highlight.title}
                    </h3>

                    <p className="text-xs font-body font-light text-white/70 leading-relaxed line-clamp-3">
                      {highlight.details}
                    </p>
                  </div>

                  {/* Action link */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                    <span className="text-[9px] font-mono text-white/40">
                      TELEMETRY SYNCED
                    </span>
                    <button
                      onClick={() => setActiveHighlight(highlight)}
                      className="text-xs font-mono text-white hover:text-white/80 transition-colors flex items-center gap-1.5 cursor-pointer bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Telemetry
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Draggable Guide bar overlay */}
          <div className="flex items-center gap-4 mt-4 justify-between" id="carousel-hints">
            <div className="flex items-center gap-2 text-[10px] font-mono text-white/30">
              <MoveLeft className="w-3 h-3" />
              <span>Drag to slide</span>
              <MoveRight className="w-3 h-3" />
            </div>
            
            <button 
              onClick={calculateDragLimit} 
              className="text-[10px] font-mono text-white/30 hover:text-white/60 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              Recalibrate Track
            </button>
          </div>
        </div>
      </div>

      {/* MODAL VIEW OVERLAY FOR HIGH-RES GRAPHICS */}
      {activeHighlight && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-[200] flex items-center justify-center p-6 md:p-12 overflow-y-auto"
          onClick={() => setActiveHighlight(null)}
          id="highlight-telemetry-modal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-4xl liquid-glass-strong rounded-3xl overflow-hidden border border-white/15 p-6 md:p-8 flex flex-col md:flex-row gap-8"
            onClick={(e) => e.stopPropagation()}
            id="modal-card-container"
          >
            {/* Modal Image (Left) */}
            <div className="w-full md:w-3/5 rounded-2xl overflow-hidden border border-white/10 relative bg-black/45" id="modal-image-col">
              <img
                src={activeHighlight.imageUrl}
                alt={activeHighlight.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/90 px-2.5 py-1 rounded">
                DRONE UNIT ID: HD-STG-2026
              </div>
            </div>

            {/* Modal specifications (Right) */}
            <div className="w-full md:w-2/5 flex flex-col justify-between gap-6" id="modal-specifications-col">
              <div>
                <span className="text-[10px] font-mono text-white/40 block tracking-widest uppercase">
                  {activeHighlight.location}
                </span>
                <h3 className="font-heading italic text-3xl md:text-4xl text-white mt-1 mb-4 leading-tight">
                  {activeHighlight.title}
                </h3>

                <p className="text-sm font-body font-light text-white/80 leading-relaxed mb-6">
                  {activeHighlight.details}
                </p>

                {/* Subsystem specific telemetry items */}
                <div className="flex flex-col gap-3 font-mono text-xs border-t border-white/5 pt-4">
                  <div className="flex justify-between text-white/70">
                    <span className="text-white/45">LATENCY BUFFER</span>
                    <span className="text-white">0.00ms (ENTANGLED)</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span className="text-white/45">IMAGE SHUTTER INDEX</span>
                    <span className="text-white">{activeHighlight.exposure}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span className="text-white/45">SHOTTING ACCELERATION</span>
                    <span className="text-white">0.38 G COMPENSATED</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span className="text-white/45">INDEX TIMESTAMP</span>
                    <span className="text-white">{activeHighlight.timestamp}</span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button 
                onClick={() => setActiveHighlight(null)}
                className="w-full py-3 rounded-full bg-white text-black hover:bg-neutral-200 text-sm font-medium transition-all active:scale-95 cursor-pointer font-body text-center"
              >
                Close Logs Deck
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
