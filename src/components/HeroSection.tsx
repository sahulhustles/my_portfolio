import React, { useState, useEffect } from "react";
import { Terminal, ArrowDown, Activity, Sparkles, Download, Network, ShieldAlert } from "lucide-react";
import { personalDetails } from "../data";

export default function HeroSection() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    // Current Indian Standard Time (or fallback)
    const updateTime = () => {
      const now = new Date();
      // Format time in Indian context as Sahul lives in Coimbatore, India (UTC+5:30)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setLocalTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen pt-32 pb-20 flex flex-col justify-center relative overflow-hidden bg-[#F5F2EB] border-b border-gray-300"
    >
      {/* Editorial layout elements (ambient overlays) */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-red-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Text & Branding Info (7 cols) */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Display Editorial Heading */}
            <div className="space-y-4">
              <span className="font-mono text-red-600 font-bold text-xs tracking-widest uppercase block">
                hello world // i am
              </span>
              <h1 className="text-6xl sm:text-[105px] leading-[0.85] font-serif italic -ml-1 tracking-tighter text-[#111111]">
                {personalDetails.name} <br />
                <span className="not-italic font-sans font-black uppercase text-5xl sm:text-7xl block mt-2 text-[#111111]">Hameed.</span>
              </h1>
              <p className="text-md sm:text-lg text-gray-700 max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed pt-2">
                {personalDetails.tagline}
              </p>
            </div>

            {/* Brief Introduction */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light border-l-2 border-red-600 pl-4">
              {personalDetails.bio} Pursuing B.E Computer Science at <span className="text-[#111111] font-semibold">Sri Krishna College of Technology</span>. Master of fast REST engines, cache middleware logic, and automated client interfaces.
            </p>

            {/* Core Action Call To Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto text-center bg-[#111111] hover:bg-red-600 transition duration-300 py-3.5 px-8 rounded-none text-[10px] uppercase tracking-widest font-bold text-white flex items-center justify-center cursor-pointer shadow-sm"
              >
                <span>Get in Touch</span>
              </button>
              <button
                onClick={() => handleScrollTo("projects")}
                className="w-full sm:w-auto text-center bg-white hover:bg-red-600 hover:text-white border border-gray-400 hover:border-red-600 transition duration-300 py-3.5 px-8 rounded-none text-[10px] uppercase tracking-widest font-bold text-[#111111] flex items-center justify-center cursor-pointer shadow-sm"
              >
                <span>View Projects</span>
              </button>
              <a
                href={personalDetails.resumeUrl && personalDetails.resumeUrl !== "#" ? personalDetails.resumeUrl : personalDetails.github}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center bg-red-50 hover:bg-red-600 hover:text-white border border-red-300 hover:border-red-600 text-red-700 transition duration-300 py-3.5 px-6 rounded-none text-[10px] uppercase tracking-widest font-bold flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume / GitHub</span>
              </a>
            </div>

          </div>

          {/* RIGHT: Visual Terminal Frame (5 cols) */}
          <div className="lg:col-span-5 relative self-center">
            
            {/* Terminal Window frame overlay in dark black as contrast */}
            <div className="bg-[#121212] text-gray-100 rounded-none border border-gray-800 p-6 shadow-2xl relative">
              
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
                <div className="flex space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-400 inline-block"></span>
                </div>
                <span className="text-[9px] font-mono text-gray-400 flex items-center uppercase tracking-widest font-bold">
                  <Network className="w-3 h-3 mr-1 text-red-500" /> bash - sahul@coimbatore
                </span>
              </div>

              {/* Terminal Code Outputs */}
              <div className="space-y-4 font-mono text-[11px]">
                {/* Clock */}
                <div className="space-y-1 bg-[#1A1A1E] p-3 border border-gray-800 flex justify-between items-center">
                  <div>
                    <span className="text-[8px] text-gray-400 block uppercase tracking-wide font-bold">COIMBATORE LOCAL TIME</span>
                    <span className="text-xs font-bold mt-1 tracking-wide flex items-center text-white">
                      <Activity className="w-3.5 h-3.5 mr-1 text-red-500 animate-pulse" /> {localTime || "09:00:00 AM"} IST
                    </span>
                  </div>
                  <span className="text-[9px] text-red-400 bg-red-950/60 border border-red-800 px-2.5 py-0.5 uppercase font-bold">
                    Online
                  </span>
                </div>

                {/* Stacks lists */}
                <div className="space-y-1 pt-1.5 text-gray-300">
                  <p className="text-white font-semibold"><span className="text-red-500">$</span> cat focus_identity.json</p>
                  <pre className="text-[10px] leading-relaxed text-gray-400 border-l border-red-600/40 pl-2 bg-[#1A1A1E] p-2 rounded-none">
{`{
  "role": "Full-Stack Dev / Freelancer",
  "major_languages": ["Java", "JS", "Python"],
  "core_clusters": ["Spring Boot", "Redis"],
  "pursuit": "Computer Science B.E"
}`}
                  </pre>
                </div>

                <div className="space-y-1.5 text-gray-300">
                  <p className="text-white font-semibold"><span className="text-red-500">$</span> npx sahul --status</p>
                  <p className="text-[10px] leading-relaxed text-gray-400 font-sans">
                    ✓ Code compiler initialized perfectly.<br />
                    ✓ Spring attendance REST service online.<br />
                    ✓ CacheFlow engine serving responses in sub-3ms.
                  </p>
                </div>

                <div className="pt-3 flex justify-between items-center border-t border-gray-800">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                    SYSTEM: <span className="text-red-400">SECURE</span>
                  </span>
                  <a 
                    href="#projects"
                    className="text-[9px] text-red-400 hover:text-red-300 uppercase tracking-wider font-bold transition flex items-center"
                  >
                    Load Sandbox Module →
                  </a>
                </div>

              </div>
            </div>

            {/* Dynamic abstract graphic background border */}
            <div className="absolute -inset-1.5 border border-red-500/20 -z-10 pointer-events-none" />
          </div>

        </div>
      </div>

      {/* Floating Scroll indicator anchor */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block select-none">
        <button
          onClick={() => handleScrollTo("about")}
          className="text-gray-500 hover:text-red-600 hover:border-red-600 duration-200 cursor-pointer p-2 rounded-full border border-gray-300 bg-white/50 shadow-xs"
          title="Scroll down"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
