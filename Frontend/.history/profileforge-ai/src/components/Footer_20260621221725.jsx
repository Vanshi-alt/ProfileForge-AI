import React from "react";
import { motion } from "framer-motion";
import { Mail, Heart, ExternalLink, Globe, Zap } from "lucide-react";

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

const Footer = () => {
  return (
    <footer className="relative bg-[#0B0B0B] border-t border-white/10 pt-20 pb-10 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-indigo-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Mission */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center font-bold text-lg">P</div>
              <span className="text-xl font-bold text-white tracking-tight">ProfileForge AI</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
              Empowering developers and professionals to showcase their best selves through AI-optimized career profiles. Built for the modern job market.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                <GitHubIcon size={18} />
              </a>
              <a href="mailto:yourmail@gmail.com" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navigation</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#generator" className="hover:text-white transition-colors">Profile Generator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Requirement #3: Contact Info Section */}
          <div>
            <h4 className="text-white font-semibold mb-6">Developer</h4>
            <div className="space-y-4">
               <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Name</p>
                  <p className="text-gray-300 text-sm font-medium">Vanshika Sharma</p>
               </div>
               <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Reach Out</p>
                  <p className="text-gray-300 text-sm font-medium break-all">yourmail@gmail.com</p>
               </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright & Made with Heart */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-gray-500 text-xs">
              © 2024 ProfileForge AI. All rights reserved.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              Made with <Heart size={12} className="text-red-500 fill-red-500" /> for the 
              <span className="text-gray-300 font-medium ml-1">Digital Heroes Trial Task</span>
            </div>
          </div>

          {/* Requirement #2: The Mandatory Button (Prominent in Footer) */}
          <motion.a
            whileHover={{ y: -3 }}
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-6 py-3 rounded-2xl text-sm font-bold transition-all hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]"
          >
            Built for Digital Heroes
            <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>

          {/* Technical Badges (Shows you followed tools requirements) */}
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <Zap size={12} className="text-yellow-500" />
                <span className="text-[10px] font-bold text-gray-400">CLAUDE AI</span>
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <Globe size={12} className="text-blue-500" />
                <span className="text-[10px] font-bold text-gray-400">VERCEL</span>
             </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;