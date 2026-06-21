import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Copy, RotateCcw, Send, Check, Terminal, Cpu } from "lucide-react";
import toast from "react-hot-toast";
import OutputCard from "./OutputCard";
import axios from "axios";

const Generator = () => {
  const [loading, setLoading] = useState(false);
  const [copying, setCopying] = useState(false);
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    skills: "",
    experience: "",
    tone: "Professional",
    type: "LinkedIn Summary",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopying(true);
    toast.success("Copied to clipboard!", {
      style: { background: "#1A1A1A", color: "#FFF", border: "1px solid #333" },
    });
    setTimeout(() => setCopying(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(""); // Purana result clear karein

    try {
      // Backend URL (Abhi localhost, deployment ke baad Render URL)
      const response = await axios.post(
        "https://profileforge-ai-7fdt.onrender.com/api/generate-profile", 
        formData
      );

      if (response.data.success) {
        setResult(response.data.result);
        toast.success("Profile forged successfully!", {
            style: { borderRadius: '10px', background: '#333', color: '#fff' }
        });
      }
    } catch (error) {
      console.error("Connection Error:", error);
      toast.error(error.response?.data?.error || "AI Server is not responding.");
    } finally {
      setLoading(false);
    }
}

  return (
    <section id="generator" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            The Generator
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Fill in your details and let our AI-tuned Claude model craft your 
            professional identity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Form (Col 7) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" name="name" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                    placeholder="e.g. Vanshika Sharma"
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Current Role</label>
                  <input 
                    type="text" name="role" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                    placeholder="e.g. Full Stack Developer"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Skills (comma separated)</label>
                <input 
                  type="text" name="skills" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  placeholder="React, Node.js, AWS..."
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Experience / Achievements</label>
                  <span className="text-[10px] text-gray-600 font-mono">{formData.experience.length}/500</span>
                </div>
                <textarea 
                  name="experience" rows="4" maxLength="500" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
                  placeholder="Briefly describe your key projects or professional journey..."
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Profile Tone</label>
                  <select 
                    name="tone"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                    onChange={handleInputChange}
                  >
                    <option className="bg-[#1A1A1A]">Professional</option>
                    <option className="bg-[#1A1A1A]">Creative</option>
                    <option className="bg-[#1A1A1A]">Friendly</option>
                    <option className="bg-[#1A1A1A]">Corporate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Output Type</label>
                  <select 
                    name="type"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                    onChange={handleInputChange}
                  >
                    <option className="bg-[#1A1A1A]">LinkedIn Summary</option>
                    <option className="bg-[#1A1A1A]">Professional Bio</option>
                    <option className="bg-[#1A1A1A]">Twitter/X Bio</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {loading ? (
                  <>
                    <Cpu className="animate-spin" size={20} />
                    Processing with Claude...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                    Generate Profile
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Output Section (Col 5) */}

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 h-full"
          >
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-3xl h-full min-h-[500px] flex flex-col p-8 relative overflow-hidden group">
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Terminal size={16} className="text-indigo-400" />
                  <span className="text-xs font-mono text-indigo-300">Generated_Output</span>
                </div>
                {result && (
                  <div className="flex gap-2">
                    <button onClick={handleCopy} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                      {copying ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                    <button onClick={() => setResult("")} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                      <RotateCcw size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-grow">
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-full gap-4 text-center"
                    >
                      <div className="relative">
                        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-400" size={16} />
                      </div>
                      <p className="text-gray-400 font-mono text-sm animate-pulse">Analyzing persona and drafting...</p>
                    </motion.div>
                  ) : result ? (
                    <motion.div 
                      key="result"
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="text-gray-200 font-medium leading-relaxed whitespace-pre-wrap font-sans"
                    >
                      {result}
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center opacity-30">
                       <Send size={40} className="text-gray-500 mb-4" />
                       <p className="text-sm text-gray-400 px-10">
                        Input your details and hit generate to see the magic happen.
                       </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
            </div>

          </motion.div>

    <div className="lg:col-span-12 items-center justify-center h-full w-full">
  <OutputCard 
    content={result} 
    loading={loading} 
    onClear={() => setResult("")} 
    onCopy={handleCopy}
    isCopying={copying}
  />
</div>

        </div>

      </div>
    </section>
  );
};

export default Generator;