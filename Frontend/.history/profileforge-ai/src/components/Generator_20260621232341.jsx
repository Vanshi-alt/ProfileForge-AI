import React, { useState } from "react";
import axios from "axios"; // 1. Axios import karein
import toast from "react-hot-toast";
import OutputCard from "./OutputCard";

const Generator = () => {
  const [loading, setLoading] = useState(false);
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

  // 2. REAL SUBMIT LOGIC
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(""); // Purana result clear karein

    try {
      // Backend URL (Abhi localhost, deployment ke baad Render URL)
      const response = await axios.post(
        "http://localhost:5000/api/v1/profile/generate", 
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
  };

  // 3. COPY LOGIC
  const [copying, setCopying] = useState(false);
  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopying(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopying(false), 2000);
  };

  return (
    <section id="generator" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header omitted for brevity */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Form */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Saare input fields jo pehle the... */}
              {/* Example Input: */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Full Name</label>
                  <input 
                    type="text" name="name" required 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                    onChange={handleInputChange} 
                  />
                </div>
                {/* ... baki fields bhi waise hi ... */}
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
              >
                {loading ? "Generating..." : "Generate Profile"}
              </button>
            </form>
          </div>

          {/* Right: Output Section (OutputCard use ho raha hai) */}
          <div className="lg:col-span-5 h-full">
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