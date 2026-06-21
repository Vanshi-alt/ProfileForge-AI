import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, User, Menu, X, ExternalLink, ChevronRight } from "lucide-react";

// Custom GitHub Icon Component to avoid library export errors
const GitHubIcon = ({ size = 20 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0B0B0B]/80 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Left: Logo & Dev Info */}
        <div className="flex items-center gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center font-black text-xl transition-transform group-hover:rotate-12">
              P
            </div>
            <div className="flex flex-col">
                <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                ProfileForge AI
                </h1>
                <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase mt-1">Beta Access</span>
            </div>
          </motion.div>

          {/* Requirement #3: Visible Name & Email */}
          <div className="hidden lg:flex items-center gap-4 pl-8 border-l border-white/10">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-tighter text-gray-500 font-bold">Developer</span>
              <span className="text-sm text-gray-300 font-medium">Vanshika Sharma</span>
            </div>
          </div>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {["Features", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full" />
            </a>
          ))}
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-all hover:scale-110"
          >
            <GitHubIcon size={20} />
          </a>
        </div>

        {/* Right: Requirement #2 (Mandatory Button) */}
        <div className="flex items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Built for Digital Heroes
            <ExternalLink size={14} />
          </motion.a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#0B0B0B] border-b border-white/10 overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {/* Dev Info in Mobile Menu (Requirement #3) */}
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">VS</div>
                 <div>
                    <p className="text-white font-medium">Vanshika Sharma</p>
                    <p className="text-xs text-gray-500 font-mono">yourmail@gmail.com</p>
                 </div>
              </div>

              <div className="flex flex-col gap-4">
                <a href="#features" className="text-gray-300 text-lg flex items-center justify-between" onClick={() => setIsMobileMenuOpen(false)}>
                    Features <ChevronRight size={16} />
                </a>
                <a href="https://github.com" className="text-gray-300 text-lg flex items-center justify-between" onClick={() => setIsMobileMenuOpen(false)}>
                    GitHub <GitHubIcon size={18} />
                </a>
              </div>

              <a 
                href="https://digitalheroesco.com" 
                className="bg-white text-black text-center py-4 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              >
                Built for Digital Heroes
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;