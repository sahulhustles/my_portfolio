import React, { useState } from "react";
import { Globe, PenTool, FileText, Code2, CheckCircle2, X } from "lucide-react";
import { servicesData } from "../data";
import { ContactMessage } from "../types";

export default function ServicesSection() {
  const [activeForm, setActiveForm] = useState<"web" | "seo" | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // Web Design Form States
  const [webName, setWebName] = useState("");
  const [webEmail, setWebEmail] = useState("");
  const [webProjectType, setWebProjectType] = useState("Landing Page");
  const [webTechStack, setWebTechStack] = useState("Next.js / React");
  const [webBudget, setWebBudget] = useState("$500 - $1500");
  const [webTimeline, setWebTimeline] = useState("2 - 4 weeks");
  const [webBrief, setWebBrief] = useState("");

  // SEO Content Form States
  const [seoName, setSeoName] = useState("");
  const [seoEmail, setSeoEmail] = useState("");
  const [seoContentType, setSeoContentType] = useState("Technical Blog/Article");
  const [seoWordCount, setSeoWordCount] = useState("1000 - 2500 words");
  const [seoKeywords, setSeoKeywords] = useState("");
  const [seoVoice, setSeoVoice] = useState("Analytical / Tech-Focused");
  const [seoBrief, setSeoBrief] = useState("");

  const getIcon = (name: string) => {
    switch (name) {
      case "Globe":
        return <Globe className="w-6 h-6 text-red-600" />;
      case "PenTool":
        return <PenTool className="w-6 h-6 text-red-600" />;
      case "FileText":
        return <FileText className="w-6 h-6 text-red-600" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-red-600" />;
      default:
        return <Globe className="w-6 h-6 text-red-600" />;
    }
  };

  const handleCloseModal = () => {
    setActiveForm(null);
    setStatus("idle");
    // Clear forms
    setWebName("");
    setWebEmail("");
    setWebBrief("");
    setSeoName("");
    setSeoEmail("");
    setSeoBrief("");
    setSeoKeywords("");
  };

  const handleWebSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!webName || !webEmail || !webBrief) return;

    setStatus("sending");

    const formattedMessage = `[Website Development Enquiry]
-----------------------------------------
• Project Type: ${webProjectType}
• Preferred Tech: ${webTechStack}
• Expected Budget: ${webBudget}
• Project Timeline: ${webTimeline}
-----------------------------------------
• Brief Specs:
${webBrief}`;

    try {
      const response = await fetch("https://formspree.io/f/mrenoagp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: webName,
          email: webEmail,
          subject: `Website Development Contract [${webProjectType}]`,
          message: formattedMessage
        })
      });

      if (response.ok) {
        const newMessage: ContactMessage = {
          id: "enq_web_" + Math.random().toString(36).substring(2, 9),
          name: webName,
          email: webEmail,
          subject: `Website Development Contract [${webProjectType}]`,
          message: formattedMessage,
          timestamp: Date.now()
        };

        const stored = localStorage.getItem("portfolio_messages");
        const existingLog: ContactMessage[] = stored ? JSON.parse(stored) : [];
        const updated = [newMessage, ...existingLog];
        localStorage.setItem("portfolio_messages", JSON.stringify(updated));
        
        window.dispatchEvent(new Event("storage"));
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  const handleSeoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoName || !seoEmail || !seoBrief) return;

    setStatus("sending");

    const formattedMessage = `[SEO Content Writing Enquiry]
-----------------------------------------
• Content Type: ${seoContentType}
• Target Length: ${seoWordCount}
• Target Keywords: ${seoKeywords || "Not specified"}
• Audience Tone: ${seoVoice}
-----------------------------------------
• Content Guidelines:
${seoBrief}`;

    try {
      const response = await fetch("https://formspree.io/f/mrenoagp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: seoName,
          email: seoEmail,
          subject: `SEO Content Contract [${seoContentType}]`,
          message: formattedMessage
        })
      });

      if (response.ok) {
        const newMessage: ContactMessage = {
          id: "enq_seo_" + Math.random().toString(36).substring(2, 9),
          name: seoName,
          email: seoEmail,
          subject: `SEO Content Contract [${seoContentType}]`,
          message: formattedMessage,
          timestamp: Date.now()
        };

        const stored = localStorage.getItem("portfolio_messages");
        const existingLog: ContactMessage[] = stored ? JSON.parse(stored) : [];
        const updated = [newMessage, ...existingLog];
        localStorage.setItem("portfolio_messages", JSON.stringify(updated));

        window.dispatchEvent(new Event("storage"));
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="services" className="py-24 border-b border-gray-300 bg-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-600 font-bold block mb-2">
            05 // Service Capabilities
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tighter text-[#111111]">
            Comprehensive <span className="not-italic font-sans font-black uppercase text-3xl sm:text-4xl">Freelance Services.</span>
          </h2>
          <p className="text-sm text-gray-600 leading-normal max-w-xl mt-2 font-light">
            I offer reliable client contracts, engineering fast web applications and writing clear, conversion-driven technical content.
          </p>
        </div>

        {/* Dual columns list of offerings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {servicesData.map((service, idx) => {
            const isWeb = service.title.toLowerCase().includes("web");
            return (
              <div 
                key={idx}
                className="bg-white border border-gray-300 p-6 md:p-8 rounded-none hover:border-red-600 transition flex flex-col justify-between shadow-sm group"
              >
                <div>
                  {/* Header Icon + Title */}
                  <div className="flex items-center space-x-3.5 mb-6">
                    <div className="bg-red-50 p-3 rounded-none border border-red-200 text-red-600">
                      {getIcon(service.iconName)}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif italic tracking-tight text-[#111111] group-hover:text-red-600 transition-colors">
                        {service.title}
                      </h3>
                      <span className="text-[9px] text-gray-500 font-mono uppercase font-bold tracking-wider">Freelance Agreement Gigs</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>

                  {/* What I Offer list */}
                  <div className="space-y-4 border-t border-gray-200 pt-6">
                    <h4 className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-mono">
                      What You Receive
                    </h4>
                    <ul className="space-y-2.5">
                      {service.offers.map((offer, oIdx) => (
                        <li key={oIdx} className="flex items-start text-xs text-gray-700 font-light">
                          <CheckCircle2 className="w-4 h-4 text-red-600 mr-2.5 flex-shrink-0 mt-0.5" />
                          <span className="leading-normal">{offer}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct redirect to freelance enquiry portals */}
                <div className="mt-8 pt-4">
                  <a
                    href={service.redirectUrl || "#contact"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block w-full text-center py-2.5 px-4 rounded-none bg-[#111111] hover:bg-red-600 transition text-[10px] uppercase font-bold tracking-widest text-white cursor-pointer shadow-xs"
                  >
                    Hire for {service.title} →
                  </a>
                </div>
              </div>
            );
          })}

        </div>

        {/* Quote slide */}
        <div className="mt-16 bg-white border border-gray-300 rounded-none p-6 text-center max-w-4xl mx-auto shadow-sm">
          <p className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed max-w-xl mx-auto italic font-serif">
            "Sahul designed a high-speed landing system for my product page. Excellent communication, prompt delivery, and exceptionally clean Next.js/Tailwind code."
          </p>
          <span className="text-[10px] font-mono uppercase text-red-600 font-black block mt-3 tracking-widest">
            — Verified Client Review
          </span>
        </div>

      </div>

      {/* UNIQUE SERVICE ENQUIRY MODALS */}
      {activeForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#000000]/60 backdrop-blur-xs transition-opacity" onClick={handleCloseModal} />

          <div className="relative bg-[#F9F9F7] border border-black/15 shadow-2xl max-w-xl w-full p-6 sm:p-8 z-10 rounded-none max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-black/10 pb-4 mb-6">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-black/55 font-bold block mb-1">
                  Enquiry Channel // {activeForm === "web" ? "03-A" : "03-B"}
                </span>
                <h3 className="text-2xl font-serif italic text-[#121212] font-semibold">
                  {activeForm === "web" ? "Website Development Brief" : "SEO Content Writing Brief"}
                </h3>
              </div>
              <button 
                onClick={handleCloseModal} 
                className="text-black/45 hover:text-black hover:bg-black/5 p-1.5 transition select-none cursor-pointer border border-transparent hover:border-black/5 rounded-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {status === "success" ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 bg-white border border-black text-black rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="text-xl font-serif italic text-black font-bold">Project Brief Registered!</h4>
                <p className="text-xs text-black/65 max-w-sm mx-auto leading-relaxed font-light">
                  Thank you! Your unique service parameters have been verified and processed directly into the local registry logs. Sahul will evaluate this briefing sheet shortly.
                </p>
                <button 
                  onClick={handleCloseModal}
                  className="mt-6 inline-block bg-black hover:bg-black/85 text-[#F9F9F7] py-2.5 px-6 font-mono text-[10px] uppercase tracking-widest font-bold transition cursor-pointer"
                >
                  Return to Portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={activeForm === "web" ? handleWebSubmit : handleSeoSubmit} className="space-y-4 text-left">
                
                {/* General Identifiers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={activeForm === "web" ? webName : seoName}
                      onChange={(e) => activeForm === "web" ? setWebName(e.target.value) : setSeoName(e.target.value)}
                      className="w-full bg-white border border-black/20 px-3 py-2 text-xs text-black placeholder-black/35 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-medium font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@domain.com"
                      value={activeForm === "web" ? webEmail : seoEmail}
                      onChange={(e) => activeForm === "web" ? setWebEmail(e.target.value) : setSeoEmail(e.target.value)}
                      className="w-full bg-white border border-black/20 px-3 py-2 text-xs text-black placeholder-black/35 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-medium font-mono"
                    />
                  </div>
                </div>

                {/* WEBSITE DEVELOPMENT FIELDS */}
                {activeForm === "web" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Project Scope</label>
                        <select
                          value={webProjectType}
                          onChange={(e) => setWebProjectType(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="Landing Page">High-Speed Landing Page</option>
                          <option value="Developer Portfolio">Interactive Portfolio</option>
                          <option value="SaaS Web Application">SaaS Web Application</option>
                          <option value="Full-Stack System">Full-Stack Spring/Express Integration</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Preferred Tech Stack</label>
                        <select
                          value={webTechStack}
                          onChange={(e) => setWebTechStack(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="Next.js / React">Next.js + React + Tailwind</option>
                          <option value="Spring Boot">Spring Boot (Java Core REST APIs)</option>
                          <option value="Fastify + Redis">Fastify + Node + Redis Caching</option>
                          <option value="Streamlit / Python">Python + Streamlit AI App</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Contract Budget Scale</label>
                        <select
                          value={webBudget}
                          onChange={(e) => setWebBudget(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="< $500">Starter Gig (&lt; $500)</option>
                          <option value="$500 - $1500">Engineering Level ($500 - $1500)</option>
                          <option value="$1500+">Enterprise Core / Retainer ($1500+)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Target Delivery Span</label>
                        <select
                          value={webTimeline}
                          onChange={(e) => setWebTimeline(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="< 2 weeks">Rapid Prototype (&lt; 2 weeks)</option>
                          <option value="2 - 4 weeks">Standard Sprint (2 - 4 weeks)</option>
                          <option value="1 month+">Long Term Roadmap (1 month+)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1 font-mono">Project Requirements & Features *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Detail the target pages, performance guidelines, APIs needed, or architectural objectives..."
                        value={webBrief}
                        onChange={(e) => setWebBrief(e.target.value)}
                        className="w-full bg-white border border-black/20 px-3 py-2 text-xs text-black placeholder-black/35 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-light leading-relaxed"
                      />
                    </div>
                  </>
                )}

                {/* SEO CONTENT WRITING FIELDS */}
                {activeForm === "seo" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Deliverable Type</label>
                        <select
                          value={seoContentType}
                          onChange={(e) => setSeoContentType(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="Technical Blog/Article">In-Depth Technical Article</option>
                          <option value="Product Copywriting">Product Landing Copywriting</option>
                          <option value="SEO Audit Report">Core Keyword Audit Report</option>
                          <option value="Documentation">User Guide / Documentation</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Target Wordcount Pack</label>
                        <select
                          value={seoWordCount}
                          onChange={(e) => setSeoWordCount(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="Under 1000 words">Short Pitch (&lt; 1000 words)</option>
                          <option value="1000 - 2500 words">Standard Brief (1000 - 2500 words)</option>
                          <option value="2500+ words">Longform Deep Dive (2500+ words)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Primary Target Keywords</label>
                        <input
                          type="text"
                          placeholder="redis caching, spring rest, api optimization"
                          value={seoKeywords}
                          onChange={(e) => setSeoKeywords(e.target.value)}
                          className="w-full bg-white border border-black/20 px-3 py-1.5 text-xs text-black placeholder-black/35 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1.5 font-mono">Audience Profile & Tone</label>
                        <select
                          value={seoVoice}
                          onChange={(e) => setSeoVoice(e.target.value)}
                          className="w-full bg-white border border-black/20 px-2.5 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-mono"
                        >
                          <option value="Analytical / Tech-Focused">Developer-Authoritative & Tech-Heavy</option>
                          <option value="Conversational & Friendly">Engaging, Simplified Storytelling</option>
                          <option value="Formal & Business">Institutional, Conversion-Driven Business Cop</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[8px] text-[#121212]/55 uppercase font-bold tracking-widest block mb-1 font-mono">Content Outline & Subject *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Outline the core thesis, code blocks to include, target references, or key user outcomes..."
                        value={seoBrief}
                        onChange={(e) => setSeoBrief(e.target.value)}
                        className="w-full bg-white border border-black/20 px-3 py-2 text-xs text-black placeholder-black/35 focus:outline-none focus:ring-1 focus:ring-black focus:border-black font-light leading-relaxed"
                      />
                    </div>
                  </>
                )}

                {/* Submit Action */}
                <div className="pt-2 border-t border-black/10 mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="border border-black/20 hover:bg-black/5 py-2.5 px-5 font-mono text-[10px] uppercase tracking-widest font-bold text-black transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="bg-black hover:bg-black/85 text-[#F9F9F7] py-2.5 px-6 font-mono text-[10px] uppercase tracking-widest font-bold transition flex items-center space-x-2 cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                        <span>Syncing...</span>
                      </>
                    ) : (
                      <span>Submit Project Brief</span>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
}
