import { useState, MouseEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>, linkText: string) => {
    e.preventDefault();
    setIsOpen(false);
    const linkId = linkText.toLowerCase().replace(" ", "-");

    if (linkId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    let targetElementId = "";
    if (linkId === "voyages") {
      targetElementId = "section-voyages";
    } else if (linkId === "worlds") {
      targetElementId = "section-worlds";
    } else if (linkId === "innovation") {
      targetElementId = "section-innovation";
    } else if (linkId === "plan-launch") {
      targetElementId = "section-plan-launch";
    }

    const element = document.getElementById(targetElementId);
    if (element) {
      // Adding a small offset wait so mobile transition completes smoothly
      setTimeout(() => {
        const yOffset = -96; // Offset to clear the floating navbar
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }, 50);
    }
  };

  const menuItems = ["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"];

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 lg:px-16" id="navbar">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: 48x48 liquid-glass circle with italic serif lowercase "a" */}
          <div 
            onClick={() => {
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center font-heading italic text-2xl text-white select-none cursor-pointer"
          >
            a
          </div>

          {/* Center (Desktop/Tablet): Liquid-glass pill */}
          <div className="hidden md:flex items-center gap-2 p-1.5 rounded-full liquid-glass">
            {menuItems.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                onClick={(e) => handleScroll(e, link)}
                className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
            <button 
              onClick={(e) => handleScroll(e as any, "Plan Launch")}
              className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium flex items-center gap-1 hover:bg-neutral-200 transition-colors whitespace-nowrap ml-2 cursor-pointer"
            >
              Claim a Spot
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Mobile: Hamburger menu toggle */}
          <div className="flex md:hidden items-center justify-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-white cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
              id="mobile-nav-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Right desktop: Spacer to balance logo */}
          <div className="hidden md:block w-12 h-12 invisible" />
        </div>

        {/* Floating Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute left-1/2 -translate-x-1/2 top-20 w-[calc(100%-2rem)] max-w-sm rounded-3xl liquid-glass-strong border border-white/10 p-6 flex flex-col items-center justify-center gap-4 z-40 md:hidden shadow-3xl text-center"
              id="mobile-links-container"
            >
              <div className="flex flex-col gap-1.5 w-full">
                {menuItems.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    onClick={(e) => handleScroll(e, link)}
                    className="px-4 py-3 rounded-xl text-lg font-medium text-white/95 font-body hover:bg-white/5 active:bg-white/10 transition-colors border-b border-white/5 last:border-none flex items-center justify-center gap-2 group w-full"
                  >
                    <span>{link}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-60 transition-opacity" />
                  </a>
                ))}
              </div>

              <button
                onClick={(e) => handleScroll(e as any, "Plan Launch")}
                className="w-full bg-white text-black rounded-2xl py-3.5 text-base font-semibold flex items-center justify-center gap-2 hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer mt-2"
              >
                Claim a Spot
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
