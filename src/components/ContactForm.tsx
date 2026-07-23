import React, { useState, useEffect } from "react";
import { Send, CheckCircle, Database, Trash2, Mail, MapPin, MessageSquare, Terminal } from "lucide-react";
import { personalDetails } from "../data";
import { ContactMessage } from "../types";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [messagesLog, setMessagesLog] = useState<ContactMessage[]>([]);
  const [showDbLog, setShowDbLog] = useState(false);

  // Fetch log from localStorage on load and on custom updates
  useEffect(() => {
    const handleSync = () => {
      try {
        const stored = localStorage.getItem("portfolio_messages");
        if (stored) {
          setMessagesLog(JSON.parse(stored));
        } else {
          setMessagesLog([]);
        }
      } catch (e) {
        console.error("Local storage lookup failed", e);
      }
    };

    handleSync();
    
    // Listen to standard storage sync & cross-component triggers
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("sending");

    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: "msg_" + Math.random().toString(36).substr(2, 9),
        name,
        email,
        subject: subject || "No Subject Specified",
        message,
        timestamp: Date.now()
      };

      try {
        const updated = [newMessage, ...messagesLog];
        setMessagesLog(updated);
        localStorage.setItem("portfolio_messages", JSON.stringify(updated));
        setStatus("success");
        
        // Reset fields
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");

        // Auto-show local database log so the visitor can see their message is logged!
        setShowDbLog(true);
      } catch (e) {
        setStatus("error");
      }
    }, 800);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messagesLog.filter(m => m.id !== id);
    setMessagesLog(updated);
    try {
      localStorage.setItem("portfolio_messages", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#F5F2EB] border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-600 font-bold block mb-2">
            06 // Collaboration Brief
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tighter text-[#111111]">
            Initiate a <span className="not-italic font-sans font-black uppercase text-3xl sm:text-4xl">Collaboration Contract.</span>
          </h2>
          <p className="text-sm text-gray-600 leading-normal max-w-xl mt-2 font-light">
            Submit your project parameters below to sync directly with my communication channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Traditional contact parameters info card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-300 p-6 md:p-8 rounded-none shadow-sm space-y-8">
              <h3 className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-mono">
                Direct Parameters
              </h3>

              <div className="space-y-6">
                {/* Param 1 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-50 text-red-600 border border-red-200 p-2.5 rounded-none">
                    <Mail className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block font-mono">Inbox Address</span>
                    <a 
                      href={`mailto:${personalDetails.email}`}
                      className="text-sm text-[#111111] hover:text-red-600 font-bold block mt-0.5 font-mono transition-colors"
                    >
                      {personalDetails.email}
                    </a>
                  </div>
                </div>

                {/* Param 2 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-50 text-red-600 border border-red-200 p-2.5 rounded-none">
                    <MapPin className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block font-mono">Location Base</span>
                    <span className="text-sm text-[#111111] block mt-0.5 font-bold">
                      {personalDetails.location}
                    </span>
                  </div>
                </div>

                {/* Param 3 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-50 text-red-600 border border-red-200 p-2.5 rounded-none">
                    <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block font-mono">Consultative Response</span>
                    <span className="text-sm text-[#111111] block mt-0.5 font-bold">
                      Usually within 24 business hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Action indicators */}
              <div className="border-t border-gray-200 pt-6">
                <span className="text-[9px] text-gray-500 block font-mono leading-relaxed">
                  // Looking for high-performance React clients, Fastify middlewares, Docker automation clusters, or clean copywriting briefs.
                </span>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic contact form client */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-gray-300 p-6 md:p-8 rounded-none shadow-sm">
              
              {status === "success" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 bg-red-50 border border-red-200 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-sm animate-bounce">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif italic text-[#111111] font-bold">Message Synced Successfully!</h3>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been routed and logged into the local client database. I'll get back to you shortly at {personalDetails.email}!
                  </p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-[9px] text-red-600 hover:underline font-mono font-bold cursor-pointer uppercase tracking-widest"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block mb-1 font-mono">Your Name *</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Your full name"
                        className="w-full bg-[#F5F2EB] border border-gray-300 rounded-none px-3 py-2 text-xs text-[#111111] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 font-medium font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block mb-1 font-mono">Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="your.email@domain.com"
                        className="w-full bg-[#F5F2EB] border border-gray-300 rounded-none px-3 py-2 text-xs text-[#111111] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 font-medium font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block mb-1 font-mono">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project subject or title"
                      className="w-full bg-[#F5F2EB] border border-gray-300 rounded-none px-3 py-2 text-xs text-[#111111] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 font-medium font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[8px] text-gray-500 uppercase font-bold tracking-widest block mb-1 font-mono">Your Message *</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Write your message or project requirements here..."
                      className="w-full bg-[#F5F2EB] border border-gray-300 rounded-none px-3 py-2 text-xs text-[#111111] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 leading-relaxed font-sans font-light"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending" || !name || !email || !message}
                    className={`w-full py-2.5 px-4 rounded-none font-bold text-[10px] uppercase tracking-widest text-white transition flex items-center justify-center space-x-2 cursor-pointer shadow-xs ${
                      status === "sending"
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Deploying transmission...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5 ml-1.5" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>

            {/* Dynamic client-side messages browser drawer (simulated database) */}
            {messagesLog.length > 0 && (
              <div className="bg-white border border-black/10 rounded-none overflow-hidden shadow-sm">
                <button
                  onClick={() => setShowDbLog(!showDbLog)}
                  className="w-full bg-[#F4F4F0] border-b border-black/10 p-4 flex items-center justify-between text-[10px] font-mono text-[#121212]/60 hover:text-black transition cursor-pointer font-bold uppercase tracking-wide"
                >
                  <span className="flex items-center text-black font-bold">
                    <Database className="w-4 h-4 mr-2" /> Message Log (Observed JSON database: {messagesLog.length})
                  </span>
                  <span>{showDbLog ? "[- Check]" : "[+ Inspect]"}</span>
                </button>

                {showDbLog && (
                  <div className="p-4 space-y-3 max-h-[220px] overflow-y-auto bg-[#F9F9F7] text-[10px] font-mono">
                    {messagesLog.map((msg) => (
                      <div 
                        key={msg.id} 
                        className="bg-white border border-black/10 rounded-none p-3 relative group"
                      >
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="absolute top-2 right-2 text-black/40 hover:text-black transition p-1"
                          title="Purge record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-black/40 mb-1.5 leading-none text-[8px] uppercase tracking-wider font-mono">
                          <span className="bg-[#E2E2DF] text-black px-1.5 py-0.5 rounded-none font-bold">ID: {msg.id}</span>
                          <span>•</span>
                          {msg.message.includes("[Website Development Enquiry]") ? (
                            <span className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded-none font-black text-[7px]">SERVICES // WEB DEV</span>
                          ) : msg.message.includes("[SEO Content Writing Enquiry]") ? (
                            <span className="bg-[#fce7f3] text-pink-800 px-1.5 py-0.5 rounded-none font-black text-[7px]">SERVICES // SEO BRIEF</span>
                          ) : (
                            <span className="bg-stone-200 text-stone-800 px-1.5 py-0.5 rounded-none font-black text-[7px]">GENERAL COLLAB BRIEF</span>
                          )}
                          <span>•</span>
                          <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                        </div>

                        <div className="space-y-1 mt-1.5 leading-normal text-left">
                          <p><span className="text-black/55 font-bold">From:</span> <span className="text-black font-bold">{msg.name}</span> (<span className="text-black/70">{msg.email}</span>)</p>
                          <p><span className="text-black/55 font-bold">Subject:</span> <span className="text-black font-black">{msg.subject}</span></p>
                          <p className="whitespace-pre-wrap text-black/75 mt-2 border-l border-black/15 pl-2 leading-relaxed text-[11px] font-sans font-light">
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
