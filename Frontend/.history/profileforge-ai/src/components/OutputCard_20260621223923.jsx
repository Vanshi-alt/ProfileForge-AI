import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Terminal, RotateCcw, Sparkles, Share2 } from "lucide-react";

const OutputCard = ({ content, loading, onClear, onCopy, isCopying }) => {
  return (
    <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-white/10 rounded-3xl h-full min-h-[550px] flex flex-col p-8 relative overflow-hidden group shadow-2xl">
      
      {/* Terminal Style Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-md border border-white/5">
            <Terminal size={12} className="text-indigo-400" />
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">AI_Engine_Output</span>
          </div>
        </div>

        {content && !loading && (
          <div className="flex gap-2">
            <button 
              onClick={onCopy}
              className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all border border-white/5"
              title="Copy to Clipboard"
            >
              {isCopying ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            </button>
            <button 
              onClick={onClear}
              className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all border border-white/5"
              title="Reset"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-grow relative overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full gap-6 text-center"
            >
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin" />
                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-400 animate-pulse" size={20} />
              </div>
              <div className="space-y-2">
                <p className="text-white font-medium">Claude is thinking...</p>
                <p className="text-xs text-gray-500 font-mono tracking-tighter">Analyzing input data • Optimizing for ATS • Polishing tone</p>
              </div>
            </motion.div>
          ) : content ? (
            <motion.div 
              key="content"
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-gray-200 text-lg leading-relaxed font-sans whitespace-pre-wrap select-text">
                {content}
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-40 group-hover:opacity-60 transition-opacity">
               <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                 <Sparkles size={32} className="text-gray-600" />
               </div>
               <h3 className="text-white font-medium mb-2">Ready to Forge?</h3>
               <p className="text-sm text-gray-500 max-w-[240px] leading-relaxed">
                Complete the form and click generate to see your professional profile here.
               </p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Branding (Requirement Check) */}
      {content && !loading && (
        <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Optimized & Ready</span>
            </div>
            <span className="text-[10px] text-gray-600 font-medium italic">Built for Digital Heroes</span>
        </div>
      )}

      {/* Background Decor */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
};

export default OutputCard;