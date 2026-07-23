import React, { useState, useMemo } from "react";
import { Search, Github, ArrowUpRight, Activity, Cpu, Sparkles, Filter, ChevronRight } from "lucide-react";
import { projectsData } from "../data";
import { Project } from "../types";
import ProjectMockup from "./ProjectMockup";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<Project>(projectsData[0]);

  // Categories extracted automatically + hardcoded All
  const categories = useMemo(() => {
    const list = new Set(projectsData.map(p => p.category));
    return ["All", ...Array.from(list)];
  }, []);

  // Filter projects by both category selection and search bar text
  const filteredProjects = useMemo(() => {
    return projectsData.filter(proj => {
      const matchCat = selectedCategory === "All" || proj.category === selectedCategory;
      const matchQuery = searchQuery === "" || 
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 border-b border-gray-300 bg-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-600 font-bold block mb-2">
              02 // Showcase Sandbox
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tighter text-[#111111]">
              Dynamic Project <span className="not-italic font-sans font-black uppercase text-3xl sm:text-4xl">Sandbox.</span>
            </h2>
            <p className="text-sm text-gray-600 leading-normal max-w-xl mt-2 font-light">
              Explore my technical architecture below. Filter projects, read specification metrics, and try the live built-in simulators.
            </p>
          </div>

          {/* Core Stats overview */}
          <div className="flex items-center space-x-6 bg-white border border-gray-300 p-4 rounded-none text-xs font-mono self-start md:self-auto shadow-sm">
            <div>
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider font-bold">Engine Performance</span>
              <span className="text-red-600 font-black block text-sm mt-0.5">Sub-3ms Caching</span>
            </div>
            <div className="w-px h-8 bg-gray-300" />
            <div>
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider font-bold">Tech Frameworks</span>
              <span className="text-[#111111] font-black block text-sm mt-0.5">Spring Boot & Fastify</span>
            </div>
          </div>
        </div>

        {/* Filters Controls Interface */}
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 mb-8">
          
          {/* Pills Tabs list */}
          <div className="flex flex-wrap items-center gap-1.5 order-2 md:order-1">
            <span className="text-[9px] uppercase font-black text-gray-500 mr-2 flex items-center font-mono tracking-widest">
              <Filter className="w-3 h-3 mr-1 text-red-600" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  // Auto-focus first filtered project if active project is filtered out
                  const matching = projectsData.filter(p => cat === "All" || p.category === cat);
                  if (matching.length > 0 && !matching.some(p => p.id === activeProject.id)) {
                    setActiveProject(matching[0]);
                  }
                }}
                className={`text-[9px] uppercase tracking-wider font-bold px-4 py-2 rounded-none border transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-red-600 border-red-600 text-white shadow-xs"
                    : "bg-white hover:bg-red-50 border-gray-300 text-gray-700 hover:text-red-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Text Search Input bar */}
          <div className="relative order-1 md:order-2 w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
              }}
              placeholder="Query stacks (Redis, Java, Streamlit)..."
              className="bg-white border border-gray-300 rounded-none py-1.5 pl-9 pr-4 text-xs text-[#111111] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 w-full font-mono shadow-xs"
            />
          </div>
        </div>

        {/* Gallery Interface Workspace split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Mini Sidebar lists of Projects matching criteria (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <span className="text-[9px] text-gray-500 uppercase font-bold tracking-widest p-1 block font-mono">
              Matching Repositories ({filteredProjects.length})
            </span>

            {filteredProjects.length > 0 ? (
              <div className="space-y-3">
                {filteredProjects.map((project) => {
                  const isActive = activeProject.id === project.id;
                  return (
                    <div
                      key={project.id}
                      onClick={() => setActiveProject(project)}
                      className={`group p-4 rounded-none border transition-all text-left cursor-pointer ${
                        isActive
                          ? "bg-white border-red-600 shadow-md ring-1 ring-red-600/30"
                          : "bg-white/60 hover:bg-white border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] font-mono font-bold text-gray-500 uppercase">
                          {project.category}
                        </span>
                        {project.isFeatured && (
                          <span className="bg-red-600 text-white px-2 py-0.5 rounded-none text-[8px] font-mono font-bold tracking-wide uppercase flex items-center shadow-xs">
                            <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Core
                          </span>
                        )}
                      </div>

                      <h3 className={`text-sm font-bold tracking-tight mt-1.5 ${
                        isActive ? "text-red-600 font-extrabold" : "text-[#111111] group-hover:text-red-600"
                      }`}>
                        {project.title}
                      </h3>

                      <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed font-light">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-3">
                        {project.technologies.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="bg-[#EBE7DF] text-gray-800 text-[9px] font-mono py-0.5 px-2 rounded-none border border-gray-300 uppercase">
                            {t}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-gray-500 text-[9px] py-0.5 px-1 font-mono uppercase">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center text-[10px] uppercase tracking-widest text-red-600 font-black mt-4 opacity-0 group-hover:opacity-100 transition translate-x-[-4px] group-hover:translate-x-0">
                        Launch Specification <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-gray-300 rounded-none p-8 text-center text-gray-500">
                <p className="text-xs">No matching projects found.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="mt-3 text-xs text-red-600 font-bold underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Spec details and interactive Simulator (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-gray-300 p-5 md:p-7 rounded-none shadow-sm space-y-6 text-[#111111]">
            
            {/* Spec Header */}
            <div className="border-b border-gray-200 pb-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono uppercase bg-red-50 border border-red-200 px-2.5 py-1 text-red-700 font-bold tracking-wide inline-block">
                  {activeProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif italic text-[#111111] tracking-tight mt-3">
                  {activeProject.title}
                </h3>
              </div>

              {/* Resource Repos Links */}
              <div className="flex items-center space-x-2">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white border border-gray-300 hover:border-red-600 hover:text-red-600 transition px-3.5 py-2 rounded-none flex items-center text-[10px] uppercase font-bold tracking-widest text-[#111111] font-mono shadow-xs"
                  >
                    <Github className="w-3.5 h-3.5 mr-1.5 text-gray-700" /> Repository
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#111111] border border-[#111111] hover:bg-red-600 hover:border-red-600 transition px-3.5 py-2 rounded-none flex items-center text-[10px] uppercase font-bold tracking-widest text-white font-mono shadow-xs"
                  >
                    Launch Live <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Spec Specs block */}
            <div className="space-y-5">
              <div>
                <h4 className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-mono">Architectural Brief</h4>
                <p className="text-sm text-gray-700 leading-relaxed mt-1.5 font-light">
                  {activeProject.longDescription || activeProject.description}
                </p>
              </div>

              {/* Specification metrics capsules */}
              {activeProject.metrics && (
                <div>
                  <h4 className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-mono mb-2">Performance Specifications</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {activeProject.metrics.map((m, i) => (
                      <div key={i} className="bg-[#F5F2EB] border border-gray-300 p-3 rounded-none text-left shadow-xs">
                        <span className="text-[8px] text-gray-500 uppercase block leading-none font-mono font-bold">{m.label}</span>
                        <span className="text-xs sm:text-sm font-black text-red-600 block mt-1 font-mono whitespace-nowrap">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technology badges list */}
              <div>
                <h4 className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-mono mb-2">Built With</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.technologies.map((t, idx) => (
                    <span key={idx} className="bg-[#F5F2EB] border border-gray-300 text-gray-800 text-[9px] font-mono py-1 px-2.5 rounded-none uppercase font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom LIVE Interactive Simulator sandbox */}
            <div className="border-t border-gray-200 pt-5 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[9px] text-[#111111] font-mono font-black tracking-widest uppercase flex items-center">
                  <Activity className="w-3.5 h-3.5 mr-1 text-red-600 animate-pulse" /> Dynamic Simulation Module
                </span>
                <span className="text-[9px] text-gray-500 font-mono uppercase tracking-wider font-semibold">Integrates client-side logic</span>
              </div>
              <ProjectMockup type={activeProject.screenshotType} />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
