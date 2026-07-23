import React, { useState, useEffect } from "react";
import { Play, RotateCcw, Send, CheckCircle, Database, Calendar, Users, Cpu, FileText, Download, ShieldCheck, Activity, BarChart2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectMockupProps {
  type: "attendance" | "cacheflow" | "aiplan";
}

export default function ProjectMockup({ type }: ProjectMockupProps) {
  switch (type) {
    case "cacheflow":
      return <CacheFlowSimulator />;
    case "aiplan":
      return <AIPlanSimulator />;
    case "attendance":
      return <AttendanceSimulator />;
    default:
      return null;
  }
}

// ==========================================
// 1. CACHEFLOW - OBD/METRICS SIMULATOR
// ==========================================
function CacheFlowSimulator() {
  const [hitRate, setHitRate] = useState(88);
  const [latency, setLatency] = useState(2.14);
  const [activeItems, setActiveItems] = useState(14);
  const [processedHits, setProcessedHits] = useState(1420);
  const [logs, setLogs] = useState<string[]>([
    "System initialized with high-performance Redis connector",
    "Cluster cluster01 status validated: HEALTHY",
    "API connection pooled to proxy gateway [port:6379]"
  ]);
  const [simulating, setSimulating] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState("/api/users");

  const routes = ["/api/users", "/api/products", "/api/auth/profile", "/api/analytics/v2"];

  const handleSimulateRequest = () => {
    if (simulating) return;
    setSimulating(true);
    const isHit = Math.random() > 0.15; // 85% cache hit probability
    const responseTime = isHit ? (Math.random() * 2 + 1).toFixed(2) : (Math.random() * 120 + 90).toFixed(2);
    
    // Log message
    const timestamp = new Date().toLocaleTimeString();
    const newLog = `[${timestamp}] ${isHit ? "HIT" : "MISS"} - GET ${selectedRoute} served in ${responseTime}ms`;
    
    setTimeout(() => {
      setSimulating(false);
      setLogs(prev => [newLog, ...prev.slice(0, 5)]);
      
      if (isHit) {
        setProcessedHits(p => p + 1);
        setHitRate(h => Math.min(98, Math.round(h * 0.95 + 100 * 0.05)));
        setLatency(l => parseFloat((l * 0.95 + parseFloat(responseTime) * 0.05).toFixed(2)));
      } else {
        setActiveItems(a => a + 1);
        setHitRate(h => Math.max(70, Math.round(h * 0.95 + 0 * 0.05)));
        setLatency(l => parseFloat((l * 0.95 + parseFloat(responseTime) * 0.05).toFixed(2)));
      }
    }, 400);
  };

  return (
    <div id="cacheflow-sim" className="bg-white border border-black rounded-none overflow-hidden shadow-sm font-mono text-xs text-black/80">
      {/* Container Header */}
      <div className="bg-[#E2E2DF] border-b border-black/10 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-black/40 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-black/30 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-black/20 inline-block"></span>
          </div>
          <span className="text-black font-bold text-[10px] ml-2 select-none uppercase tracking-wider">CacheFlow Observer Terminal</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
          <span className="text-[9px] text-[#121212] font-black uppercase tracking-widest">Active</span>
        </div>
      </div>

      {/* Analytics Widget Grid */}
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#F9F9F7]">
        {/* Metric 1 */}
        <div className="bg-white border border-black/10 p-3 rounded-none flex flex-col justify-between shadow-sm">
          <span className="text-black/55 text-[8px] uppercase font-bold tracking-wider flex items-center justify-between">
            Hit Efficiency <Activity className="w-3.5 h-3.5 text-black" />
          </span>
          <span className="text-xl font-black mt-1 text-black">{hitRate}%</span>
        </div>
        {/* Metric 2 */}
        <div className="bg-white border border-black/10 p-3 rounded-none flex flex-col justify-between shadow-sm">
          <span className="text-black/55 text-[8px] uppercase font-bold tracking-wider flex items-center justify-between">
            Active Keys <Database className="w-3.5 h-3.5 text-black/75" />
          </span>
          <span className="text-xl font-black mt-1 text-black">{activeItems}</span>
        </div>
        {/* Metric 3 */}
        <div className="bg-white border border-black/10 p-3 rounded-none flex flex-col justify-between shadow-sm">
          <span className="text-black/55 text-[8px] uppercase font-bold tracking-wider flex items-center justify-between">
            Processed Hits <CheckCircle className="w-3.5 h-3.5 text-black/75" />
          </span>
          <span className="text-xl font-black mt-1 text-black">{processedHits}</span>
        </div>
        {/* Metric 4 */}
        <div className="bg-white border border-black/10 p-3 rounded-none flex flex-col justify-between shadow-sm">
          <span className="text-black/55 text-[8px] uppercase font-bold tracking-wider flex items-center justify-between">
            System Latency <Cpu className="w-3.5 h-3.5 text-black" />
          </span>
          <span className="text-xl font-black mt-1 text-black">{latency}ms</span>
        </div>
      </div>

      {/* Interactive Interactive Control Section */}
      <div className="px-4 pb-4 bg-[#F9F9F7] grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Controls */}
        <div className="md:col-span-5 bg-white border border-black/10 rounded-none p-3.5 flex flex-col justify-between shadow-sm">
          <div>
            <h4 className="text-black font-black mb-2 flex items-center text-[9px] uppercase tracking-wider">
              <Send className="w-3.5 h-3.5 inline mr-1 text-black" /> API Cache Simulator
            </h4>
            <label className="text-[8px] text-black/45 block mb-1 font-bold uppercase tracking-wide">Target Route:</label>
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className="w-full bg-[#F9F9F7] border border-black/20 rounded-none py-1.5 px-2 text-black focus:outline-none focus:border-black mb-3 cursor-pointer text-xs font-mono"
            >
              {routes.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleSimulateRequest}
            disabled={simulating}
            className={`w-full py-2 px-3 rounded-none text-center transition font-black flex items-center justify-center space-x-2 cursor-pointer uppercase tracking-widest text-[9px] ${
              simulating 
                ? "bg-black/10 text-black/40 cursor-not-allowed" 
                : "bg-black hover:bg-black/85 text-white"
            }`}
          >
            {simulating ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                <span>Resolving...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Fire Request</span>
              </>
            )}
          </button>
        </div>

        {/* Output Console Logs */}
        <div className="md:col-span-7 flex flex-col">
          <div className="mb-1.5 flex justify-between items-center px-1">
            <span className="text-[9px] text-black/55 uppercase font-bold tracking-wider">Caching Logs (Observed Realtime)</span>
            <button 
              onClick={() => {
                setLogs([
                  "Log history cleared.",
                  "System running optimally"
                ]);
                setHitRate(90);
                setActiveItems(8);
                setLatency(1.82);
              }}
              className="text-[9px] text-[#121212]/50 hover:text-black transition flex items-center cursor-pointer uppercase font-bold tracking-wide"
            >
              <RotateCcw className="w-2.5 h-2.5 mr-1" /> Reset Engine
            </button>
          </div>
          <div className="bg-white border border-black/15 rounded-none p-3 h-[135px] overflow-y-auto space-y-1.5 text-[10px]">
            {logs.map((log, index) => {
              const hasHit = log.includes("HIT");
              const hasMiss = log.includes("MISS");
              return (
                <div 
                  key={index} 
                  className={`py-0.5 border-b border-black/5 leading-relaxed font-mono ${
                    index === 0 ? "text-black font-semibold" : "text-black/50"
                  }`}
                >
                  {hasHit && <span className="bg-black text-white px-1.5 py-[1px] rounded-none font-bold mr-1 text-[8px] tracking-wide">HIT</span>}
                  {hasMiss && <span className="bg-[#E2E2DF] text-black px-1.5 py-[1px] rounded-none font-bold mr-1 text-[8px] tracking-wide">MISS</span>}
                  {log}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. AI BUSINESS PLAN GENERATOR - SIMULATOR
// ==========================================
interface BusinessPlan {
  name: string;
  industry: string;
  tagline: string;
  marketGap: string;
  operations: string[];
  timeline: { step: string; desc: string }[];
}

function AIPlanSimulator() {
  const [industry, setIndustry] = useState("Technology & AI");
  const [budget, setBudget] = useState("Under $10k");
  const [bizName, setBizName] = useState("SaaSFlow");
  const [timeframe, setTimeframe] = useState("Short-term (0-6 months)");
  const [valProp, setValProp] = useState("An automated developer ecosystem client that saves engineering hours.");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<BusinessPlan | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName || !valProp) return;
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPlan({
        name: bizName,
        industry: industry,
        tagline: `Next-gen automated systems for ${industry}`,
        marketGap: `Current options in market for users within ${budget} are slow, bulky, and lack robust cloud elasticity. ${bizName} solves this directly.`,
        operations: [
          "Establish high-availability secure REST endpoints",
          "Provision self-scaling container instances via Google Cloud Run",
          "Incorporate micro-caching strategies to maintain rapid TTFB"
        ],
        timeline: [
          { step: "Phase 1: (Month 1-2)", desc: "Build MVP backend loops and integrate telemetry nodes." },
          { step: "Phase 2: (Month 3-4)", desc: "Beta launch to early waiting-list and tune latency curves." },
          { step: "Phase 3: (Month 5-6)", desc: "Expand production scale and deploy responsive management dashboard." }
        ]
      });
    }, 1500);
  };

  return (
    <div id="aiplan-sim" className="bg-white border border-black rounded-none overflow-hidden shadow-sm font-sans text-xs text-[#121212]">
      {/* Container Header */}
      <div className="bg-[#E2E2DF] border-b border-black/10 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xs">✦</span>
          <span className="font-serif italic font-bold text-black uppercase tracking-wider text-[10px]">AI Strategic Plan Generator</span>
        </div>
        <span className="text-black bg-white border border-black/10 px-2 py-0.5 rounded-none text-[8px] font-mono font-bold uppercase tracking-wider">
          Gemini 2.5 Flash
        </span>
      </div>

      <div className="p-4 grid grid-cols-1 md:grid-cols-5 gap-4 bg-[#F9F9F7]">
        {/* Left: Input Form */}
        <form onSubmit={handleGenerate} className="md:col-span-2 space-y-3">
          <div>
            <label className="text-[8px] text-black/55 uppercase font-bold tracking-widest block mb-1">Target Industry</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-white border border-black/20 rounded-none px-2.5 py-1.5 text-black font-bold text-xs focus:outline-none focus:border-black cursor-pointer"
            >
              <option>Technology & AI</option>
              <option>E-Commerce / Retail</option>
              <option>Healthcare Systems</option>
              <option>Food & Culinary Tech</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[8px] text-black/55 uppercase font-bold tracking-widest block mb-1">Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-white border border-black/20 rounded-none px-2 py-1.5 text-black focus:outline-none focus:border-black text-xs cursor-pointer font-medium"
              >
                <option>Under $10k</option>
                <option>$10k - $50k</option>
                <option>$50k+</option>
              </select>
            </div>
            <div>
              <label className="text-[8px] text-black/55 uppercase font-bold tracking-widest block mb-1">Timeframe</label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-white border border-black/20 rounded-none px-2 py-1.5 text-black focus:outline-none focus:border-black text-xs cursor-pointer font-medium"
              >
                <option>Short-term (0-6 mo)</option>
                <option>Medium-term (1-2 yr)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[8px] text-black/55 uppercase font-bold tracking-widest block mb-1">Business Name</label>
            <input
              type="text"
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              required
              placeholder="e.g. CacheFlow"
              className="w-full bg-white border border-black/20 rounded-none px-2.5 py-1.5 text-black font-bold text-xs focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-[8px] text-black/55 uppercase font-bold tracking-widest block mb-1">Value Proposition</label>
            <textarea
              rows={2}
              value={valProp}
              onChange={(e) => setValProp(e.target.value)}
              required
              placeholder="What problem does your business solve?"
              className="w-full bg-white border border-black/20 rounded-none px-2.5 py-1.5 text-black text-xs focus:outline-none focus:border-black leading-normal font-light"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isGenerating || !bizName || !valProp}
            className="w-full py-2 px-4 rounded-none text-center transition font-bold uppercase tracking-widest text-[9px] bg-black text-white hover:bg-black/85 flex items-center justify-center space-x-2 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                <span>Dreaming...</span>
              </>
            ) : (
              <span>Draft Strategy</span>
            )}
          </button>
        </form>

        {/* Right: Output Plan Preview */}
        <div className="md:col-span-3 bg-white border border-black/15 rounded-none p-4 flex flex-col justify-between h-[280px] overflow-y-auto shadow-sm">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full text-black/55 space-y-2 py-8"
              >
                <div className="flex space-x-1.5 mb-1">
                  <div className="w-2.5 h-2.5 bg-black rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2.5 h-2.5 bg-black/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2.5 h-2.5 bg-black/30 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
                <span className="font-mono text-[9px] text-black font-bold uppercase tracking-widest leading-relaxed">Synthesizing Intent</span>
              </motion.div>
            ) : generatedPlan ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="border-b border-black/10 pb-2 flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-black uppercase tracking-tight flex items-center">
                        <FileText className="w-4 h-4 text-black mr-1.5" /> {generatedPlan.name}
                      </h3>
                      <p className="text-[9px] text-black/55 italic font-mono mt-0.5">{generatedPlan.tagline}</p>
                    </div>
                    <span className="bg-[#E2E2DF] border border-black/5 text-[#121212] px-2 py-0.5 rounded-none text-[8px] font-mono uppercase font-bold">{generatedPlan.industry}</span>
                  </div>

                  <div className="space-y-2 text-left">
                    <div>
                      <h4 className="text-[8px] uppercase font-bold text-black/55 tracking-widest font-mono">Market Alignment Summary</h4>
                      <p className="text-black/75 text-[11px] leading-relaxed mt-0.5 font-light">{generatedPlan.marketGap}</p>
                    </div>

                    <div>
                      <h4 className="text-[8px] uppercase font-bold text-black/55 tracking-widest font-mono">Operational Tactics</h4>
                      <ul className="list-disc pl-4 space-y-0.5 text-black/75 text-[11px] mt-0.5 font-light">
                        {generatedPlan.operations.map((op, i) => (
                          <li key={i}>{op}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[8px] uppercase font-bold text-black/55 tracking-widest font-mono">Roadmap</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
                        {generatedPlan.timeline.map((item, i) => (
                          <div key={i} className="bg-[#F9F9F7] p-2 rounded-none border border-black/10">
                            <span className="text-[9px] font-bold text-black block">{item.step}</span>
                            <span className="text-[10px] text-black/60 leading-tight block mt-0.5 font-light">{item.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/10 pt-3 flex flex-wrap gap-2 justify-end">
                  <button 
                    type="button"
                    onClick={() => alert("Simulation: Document generated in production server pipeline.")}
                    className="bg-white border border-black/30 hover:bg-black/5 transition text-black font-bold font-mono px-2.5 py-1.5 rounded-none flex items-center space-x-1.5 cursor-pointer text-[9px] uppercase tracking-wider shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-black" />
                    <span>Download PDF</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => alert("Simulation: Word export ready.")}
                    className="bg-white border border-black/30 hover:bg-black/5 transition text-black font-bold font-mono px-2.5 py-1.5 rounded-none flex items-center space-x-1.5 cursor-pointer text-[9px] uppercase tracking-wider shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-black/55" />
                    <span>DOCX</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-black/45 py-10 text-center">
                <span className="text-lg mb-1">📋</span>
                <p className="text-[10px] leading-relaxed max-w-[200px] text-black/55 font-mono uppercase tracking-wider">
                  Fill options to generate live architecture plan.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. EMPLOYEE ATTENDANCE SYSTEM - SIMULATOR
// ==========================================
interface AttendanceRecord {
  id: string;
  name: string;
  checkIn: string;
  checkOut: string;
  status: "Present" | "Absent";
}

function AttendanceSimulator() {
  const [employees, setEmployees] = useState<AttendanceRecord[]>([
    { id: "EMP001", name: "John Doe", checkIn: "08:45 AM", checkOut: "05:15 PM", status: "Present" },
    { id: "EMP002", name: "Sahul Hameed", checkIn: "09:00 AM", checkOut: "06:00 PM", status: "Present" },
    { id: "EMP003", name: "Rohan Das", checkIn: "--", checkOut: "--", status: "Absent" }
  ]);

  const [selectedEmp, setSelectedEmp] = useState("EMP002");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 3,
    present: 2,
    absent: 1,
    avgHours: "8.2 hrs"
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAction = (type: "checkin" | "checkout") => {
    setLoading(true);
    setTimeout(() => {
      setEmployees(prev => prev.map(emp => {
        if (emp.id === selectedEmp) {
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          if (type === "checkin") {
            return { ...emp, checkIn: timeStr, status: "Present" };
          } else {
            return { ...emp, checkOut: timeStr };
          }
        }
        return emp;
      }));
      setLoading(false);
      
      // Re-calculate statistics
      setTimeout(() => {
        setStats(s => {
          const updatedPres = employees.filter(e => e.status === "Present" || e.id === selectedEmp).length;
          return {
            ...s,
            present: updatedPres,
            absent: 3 - updatedPres
          };
        });
      }, 50);
    }, 400);
  };

  return (
    <div id="attendance-sim" className="bg-white border border-black rounded-none overflow-hidden shadow-sm font-sans text-xs text-black/85">
      {/* Container Header */}
      <div className="bg-[#E2E2DF] border-b border-black/10 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-black" />
          <span className="font-serif italic font-bold text-black uppercase tracking-wider text-[10px]">Rest Attendance Suite</span>
        </div>
        <div className="flex items-center space-x-1 bg-white border border-black/10 py-1 px-2.5 rounded-none text-[8px] font-mono font-bold tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-black mr-1 animate-pulse"></span>
          <span>REST-API Connection</span>
        </div>
      </div>

      {/* Metrics board */}
      <div className="p-3 bg-[#F9F9F7] grid grid-cols-4 gap-2 border-b border-black/10">
        <div className="bg-white p-2 rounded-none border border-black/10 text-center shadow-none">
          <span className="text-[8px] text-black/55 uppercase font-bold tracking-wider font-mono">Total Staff</span>
          <span className="block text-sm font-black text-black">{stats.total}</span>
        </div>
        <div className="bg-white p-2 rounded-none border border-black/10 text-center shadow-none">
          <span className="text-[8px] text-black/55 uppercase font-bold tracking-wider font-mono">Present</span>
          <span className="block text-sm font-black text-black">{stats.present}</span>
        </div>
        <div className="bg-white p-2 rounded-none border border-black/10 text-center shadow-none">
          <span className="text-[8px] text-black/55 uppercase font-bold tracking-wider font-mono">Absent</span>
          <span className="block text-sm font-black text-black/50">{stats.absent}</span>
        </div>
        <div className="bg-white p-2 rounded-none border border-black/10 text-center shadow-none">
          <span className="text-[8px] text-black/55 uppercase font-bold tracking-wider font-mono">Avg Hours</span>
          <span className="block text-sm font-black text-black">{stats.avgHours}</span>
        </div>
      </div>

      <div className="p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3.5 bg-white">
        {/* Actions panel */}
        <div className="md:col-span-5 bg-[#F9F9F7] p-3 rounded-none border border-black/10 flex flex-col justify-between">
          <div>
            <h4 className="text-black font-black mb-2 flex items-center text-[9px] uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-black inline mr-1" /> Dispatch Terminal
            </h4>
            <div className="bg-white text-center border border-black/10 rounded-none p-1.5 mb-2.5 shadow-none">
              <span className="text-[8px] text-black/45 uppercase font-mono block font-bold tracking-wide">Terminal Clock</span>
              <span className="text-xs font-bold text-black font-mono">{currentTime}</span>
            </div>

            <label className="text-[8px] text-black/45 uppercase font-bold tracking-wide block mb-1">Employee Select</label>
            <select
              value={selectedEmp}
              onChange={(e) => setSelectedEmp(e.target.value)}
              className="w-full bg-white border border-black/20 rounded-none py-1 px-2 text-black text-xs focus:ring-1 focus:ring-black focus:outline-none mb-3 cursor-pointer"
            >
              {employees.map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.id})</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleAction("checkin")}
              disabled={loading}
              className={`flex-1 py-1.5 px-3 rounded-none text-center transition font-bold text-[9px] uppercase tracking-wider bg-black text-white cursor-pointer`}
            >
              {loading ? "..." : "Check In"}
            </button>
            <button
              onClick={() => handleAction("checkout")}
              disabled={loading}
              className={`flex-1 py-1.5 px-3 rounded-none text-center transition font-bold text-[9px] uppercase tracking-wider bg-white text-black border border-black/30 hover:bg-black/5 cursor-pointer`}
            >
              {loading ? "..." : "Check Out"}
            </button>
          </div>
        </div>

        {/* Directory Listing Table */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className="overflow-x-auto border border-black/10 rounded-none shadow-none">
            <table className="w-full text-left text-[10px] bg-white">
              <thead className="bg-[#E2E2DF] text-black/55 uppercase font-bold text-[8px] tracking-wider border-b border-black/10">
                <tr>
                  <th className="py-2 px-2 font-bold">ID</th>
                  <th className="py-2 px-2 font-bold">Staff</th>
                  <th className="py-2 px-2 font-bold">Check In</th>
                  <th className="py-2 px-2 font-bold">Check Out</th>
                  <th className="py-2 px-2 text-right font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#F9F9F7] font-mono">
                    <td className="py-1.5 px-2 text-black/50 font-bold">{emp.id}</td>
                    <td className="py-1.5 px-2 font-sans font-bold text-black">{emp.name}</td>
                    <td className="py-1.5 px-2 text-black/60">{emp.checkIn}</td>
                    <td className="py-1.5 px-2 text-black/60">{emp.checkOut}</td>
                    <td className="py-1.5 px-2 text-right">
                      <span className={`px-1.5 py-0.5 rounded-none text-[8px] font-mono tracking-wider uppercase font-bold select-none ${
                        emp.status === "Present" 
                          ? "bg-black text-white" 
                          : "bg-white text-black/40 border border-black/10"
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <span className="text-[8px] text-black/45 italic text-right mt-1 font-mono uppercase tracking-wide">* Integrates with relational SQL database frameworks</span>
        </div>
      </div>
    </div>
  );
}
