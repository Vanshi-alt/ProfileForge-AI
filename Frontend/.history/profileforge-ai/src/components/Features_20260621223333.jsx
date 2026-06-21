import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  ShieldCheck, 
  Sparkles, 
  MousePointerClick, 
  Cpu 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "AI-Powered Precision",
      desc: "Leveraging Claude 4.6 Sonnet to analyze your career trajectory and highlight your unique value proposition.",
      icon: <Cpu className="text-indigo-400" size={24} />,
    },
    {
      title: "ATS Optimized",
      desc: "Our algorithms ensure your profile contains the right keywords to bypass robotic filters and reach human recruiters.",
      icon: <Target className="text-purple-400" size={24} />,
    },
    {
      title: "Tone Customization",
      desc: "Whether you need a Corporate look or a Creative vibe, switch tones instantly to match your target industry.",
      icon: <Sparkles className="text-pink-400" size={24} />,
    },
    {
      title: "Instant Generation",
      desc: "Get professional-grade LinkedIn summaries and bios in under 3 seconds. No more writer's block.",
      icon: <Zap className="text-yellow-400" size={24} />,
    },
    {
      title: "One-Click Export",
      desc: "Directly copy your generated content to your clipboard with professional formatting preserved.",
      icon: <MousePointerClick className="text-blue-400" size={24} />,
    },
    {
      title: "Privacy Focused",
      desc: "Your data is used only for generation and never stored. Your professional journey remains yours alone.",
      icon: <ShieldCheck className="text-green-400" size={24} />,
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0B0B0B] relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Built for the Modern <br /> 
            <span className="text-gray-500">Professional Journey</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Everything you need to craft a compelling digital presence that 
            opens doors to your next big opportunity.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-default group"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trial Task Badge (Subtle reminder) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex justify-center"
        >
          <div className="px-6 py-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
             <span className="text-xs font-semibold text-indigo-300 tracking-widest uppercase">
               Optimized for Digital Heroes Deployment
             </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;