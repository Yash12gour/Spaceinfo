import { motion } from "motion/react";
import { Twitter, Instagram, Youtube, ArrowUpRight, Check } from "lucide-react";
import { useState, FormEvent } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full bg-black border-t border-white/5 py-16 px-6 md:px-16 lg:px-20 z-10"
      id="footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Left Column: Brand & Newsletter */}
        <div className="flex flex-col gap-6 max-w-md w-full">
          <div>
            <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-tight leading-none mb-2">
              astralis
            </h3>
            <p className="text-sm font-body font-light text-white/60 leading-relaxed">
              Explore the outer limits with absolute precision. Join our network to stay updated on maiden voyages and astrophysical updates.
            </p>
          </div>

          {/* Newsletter Input using Liquid-Glass style */}
          <form onSubmit={handleSubmit} className="relative w-full max-w-sm" id="newsletter-form">
            <div className="liquid-glass rounded-full flex items-center p-1 pl-4 gap-2 border border-white/5">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="bg-transparent text-white placeholder-white/40 text-sm font-body font-light w-full focus:outline-none pr-2 disabled:opacity-50"
                required
              />
              <button
                type="submit"
                disabled={subscribed}
                className={`rounded-full p-2.5 flex items-center justify-center transition-all cursor-pointer ${
                  subscribed
                    ? "bg-emerald-500 text-white"
                    : "bg-white text-black hover:bg-neutral-200"
                }`}
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
              </button>
            </div>
            {subscribed && (
              <p className="text-xs text-emerald-400 font-body font-normal mt-2 absolute left-4">
                Thank you! You have successfully subscribed.
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Links & Social Grid */}
        <div className="flex flex-wrap md:flex-nowrap gap-12 md:gap-20">
          {/* Quick Navigation Links */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest font-body font-semibold text-white/50">
              Navigation
            </span>
            <ul className="flex flex-col gap-2.5">
              {["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm font-body font-light text-white/80 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Outer Signals */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest font-body font-semibold text-white/50">
              Social Signals
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white transition-all hover:scale-105 active:scale-95"
                aria-label="Twitter / X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white transition-all hover:scale-105 active:scale-95"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white transition-all hover:scale-105 active:scale-95"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs font-body font-light text-white/40 max-w-[200px]">
              Active transmissions monitored 24/7 outer solar metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright Notice */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs font-body font-light text-white/40">
          © {new Date().getFullYear()} Astralis Aerospace Corp. All cosmic rights reserved.
        </span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">
          Vessel-ID: AST-2026-X1
        </span>
      </div>
    </motion.footer>
  );
}
