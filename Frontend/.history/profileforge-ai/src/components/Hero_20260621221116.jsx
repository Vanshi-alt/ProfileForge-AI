import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, Zap } from "lucide-react";

const HeroSection = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center bg-[#0B0B0B]">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            {/* Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <Sparkles size={14} className="text-indigo-400" />
              <span className="text-xs font-medium text-indigo-300 tracking-wide uppercase">
                Powered by Claude 4.6 Sonnet
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
            >
              Craft a Profile that <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Demands Attention
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed"
            >
              Stop struggling with "About Me" sections. ProfileForge AI generates 
              high-impact LinkedIn summaries and professional bios optimized for 
              recruiters and modern AI filters.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('generator').scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95 shadow-xl shadow-white/5"
              >
                Start Crafting
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="flex items-center gap-2 bg-white/5 text-white border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">
                View Examples
              </button>
            </motion.div>

            {/* Social Proof / Features */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 flex flex-wrap gap-6 items-center"
            >
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CheckCircle2 size={16} className="text-green-500/70" />
                No Credit Card Required
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Zap size={16} className="text-yellow-500/70" />
                Instant Generation
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual Element (AI Teaser Card) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className="relative hidden lg:block"
          >
            {/* The "Output" Card Preview */}
            <div className="relative z-20 bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden group">
              {/* Glass Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] text-gray-500 font-mono">linkedin_summary.txt</div>
              </div>

              {/* Text Animation Simulation */}
              <div className="space-y-4">
                <div className="h-4 w-[90%] bg-white/5 rounded-md animate-pulse" />
                <div className="h-4 w-[70%] bg-white/5 rounded-md animate-pulse delay-75" />
                <div className="h-4 w-[85%] bg-white/5 rounded-md animate-pulse delay-150" />
                
                <div className="py-4 px-5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mt-6">
                  <p className="text-sm text-indigo-200 font-mono leading-relaxed">
                    "Driven Software Developer with a focus on scalable MERN applications. 
                    I transform complex problems into elegant, user-centric solutions..."
                  </p>
                </div>
              </div>

              {/* Floating Action Badge */}
              <div className="absolute bottom-6 right-6">
                 <div className="bg-white text-black text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-lg">
                    COPYING...
                 </div>
              </div>
            </div>

            {/* Glowing Orbs behind the card */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-2xl rounded-[40px] z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;