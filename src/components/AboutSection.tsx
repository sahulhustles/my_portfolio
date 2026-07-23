import React from "react";
import { GraduationCap, Code2, Layers, Database, Cpu, Award, Calendar, MapPin, Briefcase } from "lucide-react";
import { personalDetails, educationData, skillsData } from "../data";
import myImage from "../images/myimage.jpeg";

export default function AboutSection() {
  // Map icon names to Lucide icons (styled elegantly in black)
  const getIcon = (name: string) => {
    switch (name) {
      case "Code2": return <Code2 className="w-4 h-4 text-[#121212]" />;
      case "Layers": return <Layers className="w-4 h-4 text-[#121212]" />;
      case "Database": return <Database className="w-4 h-4 text-[#121212]" />;
      case "Cpu": return <Cpu className="w-4 h-4 text-[#121212]" />;
      default: return <Code2 className="w-4 h-4 text-[#121212]" />;
    }
  };

  return (
    <section id="about" className="py-24 border-b border-gray-300 bg-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-600 font-bold block mb-2">
            01 // Identity Overview
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tighter text-[#111111]">
            Engineering Student & <span className="not-italic font-sans font-black uppercase text-3xl sm:text-4xl">Freelance Developer</span>
          </h2>
        </div>

        {/* Major Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block - Bio & Education */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Bio Draft */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold">My Journey</h3>
              {personalDetails.aboutDetailed.map((paragraph, idx) => (
                <p key={idx} className="text-sm text-gray-700 leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Experience & Internship Timeline */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold flex items-center">
                <Briefcase className="w-4 h-4 mr-2 text-red-600" /> Internship Experience
              </h3>
              
              <div className="relative border-l border-red-600/30 ml-3 space-y-8 pl-6">
                <div className="relative group">
                  {/* Ring indicator */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-red-600 group-hover:bg-red-600 transition" />
                  
                  <div className="bg-white hover:bg-white/99 transition-colors p-5 rounded-none border border-gray-300 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                      <span className="text-[9px] font-mono font-bold text-red-700 bg-red-50 border border-red-200 py-0.5 px-2.5 rounded-none flex items-center">
                        <Calendar className="w-3 h-3 mr-1" /> MAY 2024
                      </span>
                      <span className="text-[9px] text-gray-500 font-mono flex items-center uppercase tracking-wider font-semibold">
                        <MapPin className="w-3 h-3 mr-1 text-gray-400" /> Coimbatore, TN (Remote)
                      </span>
                    </div>
                    
                    <h4 className="text-base font-serif italic text-[#111111] font-semibold">
                      Python Developer Intern
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5 font-mono">AccentoTechno Soft</p>
                    
                    <ul className="mt-3.5 space-y-1.5 border-t border-gray-200 pt-3">
                      <li className="text-[11px] text-gray-700 flex items-start font-light">
                        <span className="text-red-600 mr-2 text-[10px]">■</span>
                        Developed an AI-powered Business Plan Generator using Python, integrating NLP / Grok APIs to produce structured commercial strategy documents.
                      </li>
                      <li className="text-[11px] text-gray-700 flex items-start font-light">
                        <span className="text-red-600 mr-2 text-[10px]">■</span>
                        Designed interactive Streamlit & Flask user interfaces and applied low-latency data processing pipelines to maximize output consistency.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Timelines */}
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold flex items-center">
                <GraduationCap className="w-4.5 h-4.5 mr-2 text-red-600" /> Academic Timeline
              </h3>
              
              <div className="relative border-l border-gray-300 ml-3 space-y-8 pl-6">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="relative group">
                    {/* Ring indicator */}
                    <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#111111] group-hover:bg-red-600 group-hover:border-red-600 transition" />
                    
                    <div className="bg-white hover:bg-white/99 transition-colors p-5 rounded-none border border-gray-300 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                        <span className="text-[9px] font-mono font-bold text-[#111111] bg-gray-100 border border-gray-300 py-0.5 px-2.5 rounded-none flex items-center">
                          <Calendar className="w-3 h-3 mr-1 text-gray-500" /> {edu.period}
                        </span>
                        <span className="text-[9px] text-gray-500 font-mono flex items-center uppercase tracking-wider font-semibold">
                          <MapPin className="w-3 h-3 mr-1 text-gray-400" /> {edu.location}
                        </span>
                      </div>
                      
                      <h4 className="text-base font-serif italic text-[#111111] font-semibold">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5 font-mono">{edu.school}</p>
                      
                      {edu.detail && (
                        <p className="text-xs text-gray-600 leading-relaxed mt-2.5 font-light">
                          {edu.detail}
                        </p>
                      )}

                      {edu.highlights && (
                        <ul className="mt-3.5 space-y-1.5 border-t border-gray-200 pt-3">
                          {edu.highlights.map((hlt, hIdx) => (
                            <li key={hIdx} className="text-[11px] text-gray-700 flex items-start font-light">
                              <span className="text-red-600 mr-2 text-[10px]">■</span>
                              {hlt}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block - Skills Grid */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            
            {/* Sahul's Digital Portrait Block */}
            <div className="bg-white border border-gray-300 p-5 rounded-none shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#111111] flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-2 animate-ping"></span>
                  Visual Registry Card // 01
                </span>
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider font-bold">
                  Verified Identity
                </span>
              </div>
              
              <div className="max-w-[180px] aspect-square w-full mx-auto relative bg-[#F5F2EB] border border-gray-300 overflow-hidden flex items-center justify-center shadow-xs">
                <img 
                  src={myImage} 
                  alt="Sahul Hameed" 
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="text-center space-y-1 pt-1">
                <span className="font-serif italic font-bold text-base text-[#111111] block leading-tight">
                  Sahul Hameed
                </span>
                <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500 font-bold block">
                  Systems Engineer / Coimbatore
                </span>
              </div>
            </div>

            <h3 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold">
              Skill Infrastructure
            </h3>

            <div className="space-y-4">
              {skillsData.map((skillGroup, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-gray-300 p-5 rounded-none space-y-3 shadow-sm"
                >
                  <div className="flex items-center space-x-2.5 border-b border-gray-200 pb-2.5">
                    {getIcon(skillGroup.iconName)}
                    <span className="text-xs uppercase tracking-widest font-bold text-[#111111]">
                      {skillGroup.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((skill, sIdx) => {
                      // Custom tags for core highlight skills
                      const isGold = ["Spring Boot", "Redis", "React.js", "Java", "Python", "Gemini API"].includes(skill);
                      return (
                        <span 
                          key={sIdx} 
                          className={`text-[9px] font-mono py-1 px-2.5 rounded-none transition uppercase tracking-wider ${
                            isGold 
                              ? "bg-red-600 border border-red-600 text-white font-bold hover:bg-red-700 shadow-xs" 
                              : "bg-[#F5F2EB] border border-gray-300 text-gray-800 hover:bg-[#111111] hover:text-white hover:border-[#111111]"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick status box */}
            <div className="bg-red-50/90 border border-red-200 p-4 rounded-none flex items-center space-x-3 text-left">
              <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse flex-shrink-0" />
              <p className="text-[11px] font-mono text-red-950 leading-relaxed font-medium">
                Currently open to freelance gigs in Coimbatore or remote full-stack / API integration architectures.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
