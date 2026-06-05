import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calculator, Plane, Compass, CircleCheck, Flame } from "lucide-react";

interface DestinationParams {
  name: string;
  baseDays: number;
  basePrice: number;
  propellantMultiplier: number;
}

const destinationConfig: Record<string, DestinationParams> = {
  mars: { name: "Mars Prime", baseDays: 210, basePrice: 165000, propellantMultiplier: 1.2 },
  europa: { name: "Europa Sentinel", baseDays: 1022, basePrice: 420000, propellantMultiplier: 4.8 },
  titan: { name: "Titan Horizon", baseDays: 1642, basePrice: 680000, propellantMultiplier: 8.4 }
};

interface CabinClass {
  id: string;
  name: string;
  multiplier: number;
  weightAllowance: number;
  amenities: string[];
}

const cabinOptions: CabinClass[] = [
  { id: "crew", name: "Crew Quarters (Standard)", multiplier: 1.0, weightAllowance: 50, amenities: ["Standard bio-pod", "Shared telemetry feed", "Base calorie packs"] },
  { id: "expedition", name: "Expedition Suite (Gold)", multiplier: 1.5, weightAllowance: 120, amenities: ["Enlarged obsidian window", "Dedicated sensory deck", "Personal synthesized diet"] },
  { id: "sovereign", name: "Sovereign Cabin (Platinum)", multiplier: 2.2, weightAllowance: 250, amenities: ["Quantum-uplink terminal", "Micro-gravity centrifuge", "Atmospheric sunroom access"] }
];

export function PlanLaunchSection() {
  const [destKey, setDestKey] = useState<string>("mars");
  const [cabinId, setCabinId] = useState<string>("crew");
  const [payloadWeight, setPayloadWeight] = useState<number>(45); // in kg
  const [isSuccessBook, setIsSuccessBook] = useState<boolean>(false);

  const matchedDest = destinationConfig[destKey];
  const matchedCabin = cabinOptions.find(c => c.id === cabinId) || cabinOptions[0];

  // Calculated variables
  const transitDays = Math.round(matchedDest.baseDays + (payloadWeight * 0.1));
  const propulsionRequired = Math.round(payloadWeight * matchedDest.propellantMultiplier * matchedCabin.multiplier * 4.2);
  const calculatedCost = Math.round((matchedDest.basePrice + (payloadWeight * 650)) * matchedCabin.multiplier);

  const handleBookSpot = (e: FormEvent) => {
    e.preventDefault();
    setIsSuccessBook(true);
    setTimeout(() => {
      setIsSuccessBook(false);
    }, 6000);
  };

  return (
    <section 
      className="relative w-full bg-black py-24 md:py-32 px-6 md:px-16 lg:px-20 z-10 overflow-hidden" 
      id="section-plan-launch"
    >
      {/* Background Radial Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.015] rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" id="launch-hdr">
          <div>
            <span className="text-xs font-mono text-white/50 tracking-wider uppercase block mb-3">
              // Trajectory Planner
            </span>
            <h2 className="font-heading italic text-white text-5xl md:text-7xl tracking-[-2px] leading-none">
              Plan Launch
            </h2>
          </div>
          <p className="text-sm md:text-base text-white/60 font-body font-light max-w-md leading-relaxed">
            Configure cabin variables, estimate propulsion requirements, and calculate reservation indexes instantly.
          </p>
        </div>

        {/* Dynamic Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-6" id="launch-calculator-core">
          
          {/* Left Column: Interactive Inputs (7 cols) */}
          <form 
            onSubmit={handleBookSpot}
            className="lg:col-span-7 flex flex-col gap-6 liquid-glass p-6 md:p-8 rounded-3xl border border-white/5"
            id="launch-config-form"
          >
            {/* Input Row: Select Destination */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono text-white/40 tracking-wider uppercase">
                1. SELECT DESTINATION
              </span>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(destinationConfig).map(([key, dest]) => {
                  const isChecked = key === destKey;
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setDestKey(key)}
                      className={`py-3 px-2 rounded-xl text-center text-xs font-mono border transition-all cursor-pointer ${
                        isChecked 
                          ? "bg-white text-black border-white font-semibold" 
                          : "bg-white/5 text-white/70 border-transparent hover:border-white/5"
                      }`}
                      id={`destination-calc-btn-${key}`}
                    >
                      {dest.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Row: Cabin Level */}
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-[10px] font-mono text-white/40 tracking-wider uppercase">
                2. CABIN SECURE CLASS
              </span>
              <div className="flex flex-col gap-2">
                {cabinOptions.map((item) => {
                  const isChecked = item.id === cabinId;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setCabinId(item.id)}
                      className={`p-4 rounded-xl text-left border transition-all flex items-center justify-between cursor-pointer ${
                        isChecked 
                          ? "liquid-glass-strong border-white/20 shadow-md" 
                          : "bg-white/5 text-white/70 border-transparent hover:border-white/5"
                      }`}
                      id={`cabin-calc-btn-${item.id}`}
                    >
                      <div>
                        <span className="text-xs font-mono block font-medium text-white">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-white/50 block font-body font-light mt-1">
                          Up to {item.weightAllowance}kg payload • {item.amenities.slice(0, 2).join(", ")}
                        </span>
                      </div>
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${isChecked ? "border-white bg-white text-black" : "border-white/25"}`}>
                        {isChecked && <div className="w-2 h-2 bg-black rounded-full" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Row: Payload Slider */}
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-white/40 tracking-wider uppercase">
                <span>3. PERSONAL PAYLOAD SPEC</span>
                <span className="text-white/80">{payloadWeight} kg / {matchedCabin.weightAllowance} kg Max</span>
              </div>
              <div className="flex items-center gap-4 py-2">
                <input
                  type="range"
                  min="0"
                  max={matchedCabin.weightAllowance}
                  value={payloadWeight}
                  onChange={(e) => setPayloadWeight(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-white"
                  style={{
                    outline: "none"
                  }}
                  id="payload-weight-slider"
                />
              </div>
              <span className="text-[10px] text-white/50 font-body font-light">
                * Payload weights include diagnostic suits + orbital equipment crates.
              </span>
            </div>

            {/* Simulated Booking Submit Button */}
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-white/40">* Spot claiming calculates dynamic launch trajectory parameters.</span>
              <button
                type="submit"
                className="liquid-glass-strong hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all text-sm font-medium px-6 py-3 rounded-full flex items-center justify-center gap-2 cursor-pointer text-white self-stretch sm:self-auto"
                id="submit-booking-btn"
              >
                Claim Space Cabin
                <Plane className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Right Column: Live Calculated Diagnostics Board (5 cols) */}
          <div className="lg:col-span-5" id="launch-calculations-board">
            <div className="liquid-glass rounded-3xl p-6 md:p-8 h-full border border-white/5 flex flex-col justify-between" id="calculator-receipt">
              
              <div>
                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                  <Calculator className="w-4 h-4 text-white/55" />
                  <span className="text-[10px] font-mono text-white/40 tracking-wider uppercase">LAUNCH PARAMETERS RECEIPT</span>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Dest */}
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block">TARGET SECURE WINDOW</span>
                    <span className="text-2xl font-heading italic text-white mt-1 block">
                      {matchedDest.name}
                    </span>
                  </div>

                  {/* Calculations numbers */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[9px] font-mono text-white/40 block">TRANSIT ALIGN</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Compass className="w-3.5 h-3.5 text-white/60" />
                        <span className="text-sm font-mono text-white font-medium">{transitDays} Days</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[9px] font-mono text-white/40 block">PROPULSION REQ</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Flame className="w-3.5 h-3.5 text-white/60" />
                        <span className="text-sm font-mono text-white font-medium">{propulsionRequired} tons</span>
                      </div>
                    </div>
                  </div>

                  {/* Amenities checklist */}
                  <div>
                    <span className="text-[9px] font-mono text-white/40 block mb-2">CABIN PROFILE DEPLOYED</span>
                    <div className="flex flex-col gap-1.5">
                      {matchedCabin.amenities.map((amenity, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-body font-light text-white/80">
                          <CircleCheck className="w-3.5 h-3.5 text-white/60 shrink-0" />
                          <span className="truncate">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Total index cost */}
              <div className="border-t border-white/5 pt-6 mt-8">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[9px] font-mono text-white/40 block">CABIN RESERVE INDEX</span>
                    <span className="text-3xl font-heading italic text-white block mt-1">
                      ${calculatedCost.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15 uppercase font-medium">
                    EST. GUARANTEED
                  </span>
                </div>
              </div>

              {/* Booking success overlay panel */}
              <AnimatePresence>
                {isSuccessBook && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-black/95 rounded-3xl p-6 flex flex-col justify-center items-center text-center z-20"
                    id="booking-success-message"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 mb-4 animate-bounce">
                      <CircleCheck className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs font-mono text-white/50 tracking-wider block uppercase mb-1">
                      STATUS CODE: 201 OK
                    </span>
                    <h3 className="font-heading italic text-3xl text-white mb-2">
                      Spot claimed.
                    </h3>
                    <p className="text-xs font-body font-light text-white/70 max-w-xs leading-relaxed">
                      Your orbital coordinates have been earmarked. Welcome aboard the crew pool. Standby for physical vetting calendars.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
