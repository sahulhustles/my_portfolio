import React, { useState, useEffect } from "react";
import { Terminal, Activity, Code2, Cpu } from "lucide-react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const logs = [
    "Initializing environment...",
    "Mounting Spring Boot & Fastify REST modules...",
    "Connecting low-latency caching engine...",
    "Loading developer profile & projects...",
    "System ready // Welcome"
  ];

  useEffect(() => {
    // Total progress count duration: 2500ms (plus 500ms fade buffer = 3.0 seconds total)
    const DURATION = 2500;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(Math.floor((elapsed / DURATION) * 100), 100);
      
      setProgress(currentProgress);

      if (currentProgress < 25) setCurrentStep(0);
      else if (currentProgress < 50) setCurrentStep(1);
      else if (currentProgress < 75) setCurrentStep(2);
      else if (currentProgress < 95) setCurrentStep(3);
      else setCurrentStep(4);

      if (currentProgress >= 100) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Complete 3-second sequence and trigger fade out
      const timer = setTimeout(() => {
        setIsFadingOut(true);
        if (onComplete) {
          setTimeout(onComplete, 400);
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0E0E10] text-[#F5F2EB] flex flex-col justify-between p-6 sm:p-12 transition-all duration-500 select-none ${
        isFadingOut ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Background ambient grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* TOP HEADER */}
      <div className="relative z-10 flex items-center justify-between border-b border-gray-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-red-600 text-white p-2 rounded-none shadow-sm">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="font-sans font-black tracking-tighter text-sm uppercase block text-white">
              Sahul Hameed
            </span>
            <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase block">
              Software Developer // Portfolio
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-[9px] font-mono text-red-400 bg-red-950/60 border border-red-800/60 px-3 py-1 uppercase font-bold">
          <Activity className="w-3 h-3 text-red-500 animate-pulse mr-1" />
          <span>System Boot Sequence</span>
        </div>
      </div>

      {/* CENTER GRAPHIC & COUNTER */}
      <div className="relative z-10 my-auto max-w-xl mx-auto w-full space-y-8 text-center">
        {/* Typography Title Badge */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl font-serif italic text-white tracking-tight">
            Software <span className="not-italic font-sans font-black uppercase text-red-600 block text-3xl sm:text-5xl mt-1">Developer.</span>
          </h1>
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">
            Full-Stack & Backend Engineering
          </p>
        </div>

        {/* Big percentage display */}
        <div className="relative inline-block">
          <span className="text-7xl sm:text-8xl font-mono font-black text-white tracking-tighter block">
            {progress}<span className="text-red-600 text-4xl sm:text-5xl">%</span>
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-3 max-w-md mx-auto">
          <div className="w-full h-1.5 bg-gray-900 border border-gray-800 rounded-none overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Terminal log output status line */}
          <div className="h-6 flex items-center justify-center">
            <span className="text-[11px] font-mono text-gray-300 font-medium tracking-wide flex items-center">
              <span className="text-red-500 mr-2">$</span>
              {logs[currentStep]}
            </span>
          </div>
        </div>
      </div>

      {/* FOOTER METRICS */}
      <div className="relative z-10 border-t border-gray-800 pt-4 flex flex-col sm:flex-row items-center justify-between text-[9px] font-mono text-gray-500 gap-2">
        <div className="flex items-center space-x-4">
          <span className="flex items-center"><Code2 className="w-3 h-3 mr-1 text-red-500" /> Java / Spring Boot</span>
          <span>•</span>
          <span className="flex items-center"><Cpu className="w-3 h-3 mr-1 text-amber-500" /> Fastify / Redis</span>
        </div>
        <span className="uppercase tracking-widest text-gray-400 font-bold">
          STATUS: <span className="text-red-400">{progress === 100 ? "ONLINE" : "BOOTING"}</span>
        </span>
      </div>
    </div>
  );
}
