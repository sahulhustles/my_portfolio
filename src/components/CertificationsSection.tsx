import React from "react";
import { Award, ExternalLink, ShieldCheck, CheckCircle2, FileCheck2, ArrowUpRight } from "lucide-react";
import { certificationsData, certificationsPortalUrl } from "../data";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 border-b border-gray-300 bg-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-600 font-bold block mb-2">
            04 // Verified Credentials
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tighter text-[#111111]">
            Certifications & <span className="not-italic font-sans font-black uppercase text-3xl sm:text-4xl">Technical Credentials</span>
          </h2>
          <p className="text-sm text-gray-600 leading-normal max-w-xl mt-2 font-light">
            Verified course completions, engineering specializations, and professional badges archived in my digital credential registry.
          </p>
        </div>

        {/* Highlight Banner: Live Certification Portal */}
        <div className="bg-[#111111] text-white p-6 sm:p-8 rounded-none border border-gray-800 shadow-2xl mb-12 relative overflow-hidden group">
          {/* Background ambient element */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <h3 className="text-2xl sm:text-3xl font-serif italic font-bold tracking-tight text-white">
                Sahul's Interactive Certifications Vault
              </h3>
              <p className="text-xs text-gray-300 max-w-2xl leading-relaxed font-light">
                Browse through all original verified certificates, course credentials, tech event badges, and specialization documents hosted live on my GitHub Pages portal.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={certificationsPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-mono text-[10px] uppercase font-bold tracking-widest py-3.5 px-6 rounded-none transition duration-300 group shadow-md"
              >
                <span>Explore Certifications Vault</span>
                <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <div 
              key={idx}
              className="bg-white border border-gray-300 p-6 rounded-none shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <span className="text-[9px] font-mono uppercase tracking-widest font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5">
                    {cert.category}
                  </span>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-semibold flex items-center">
                    <FileCheck2 className="w-3 h-3 mr-1 text-gray-400" /> Verified
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg font-serif italic font-bold text-[#111111] group-hover:text-red-600 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-mono">
                    Issued by <span className="text-[#111111] font-semibold">{cert.issuer}</span>
                  </p>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="text-[9px] font-mono py-0.5 px-2 bg-[#F5F2EB] border border-gray-300 text-gray-700 uppercase font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200 mt-6 flex justify-between items-center">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider font-bold flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" /> Authenticated
                </span>
                <a
                  href={cert.credentialUrl || certificationsPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[9px] font-mono uppercase font-bold tracking-widest text-[#111111] hover:text-red-600 transition flex items-center"
                >
                  View Credential <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
