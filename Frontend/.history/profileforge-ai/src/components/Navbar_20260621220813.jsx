import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Mail, User, Menu, X, ExternalLink } from "lucide-react";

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
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Left: Logo & Dev Info */}
        <div className="flex items-center gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-black text-xl">P</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
              ProfileForge AI
            </h1>
          </motion.div>

          {/* Hidden on mobile: Personal Tag (Requirement #3) */}
          <div className="hidden lg:flex items-center gap-4 pl-8 border-l border-white/10">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Developer</span>
              <span className="text-sm text-gray-300 font-medium">Vanshika Sharma</span>
            </div>
          </div>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "How it works"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-all hover:scale-110"
          >
            <Github size={20} />
          </a>
        </div>

        {/* Right: Mandatory CTA (Requirement #2) */}
        <div className="flex items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all"
          >
            Built for Digital Heroes
            <ExternalLink size={14} />
          </motion.a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0B0B0B] border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                 <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center"><User size={20}/></div>
                 <div>
                    <p className="text-white font-medium">Vanshika Sharma</p>
                    <p className="text-xs text-gray-500">yourmail@gmail.com</p>
                 </div>
              </div>
              <a href="#features" className="text-gray-300">Features</a>
              <a href="https://digitalheroesco.com" className="bg-white text-black text-center py-3 rounded-xl font-bold">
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