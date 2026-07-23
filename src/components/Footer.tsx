import React from "react";
import { Terminal, Github, Linkedin, Mail } from "lucide-react";
import { personalDetails } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#121212] border-t border-gray-800 py-16 text-xs text-gray-400 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand/Signature */}
          <div className="flex items-center space-x-3">
            <div className="bg-red-600 border border-red-500 text-white p-1.5 rounded-none shadow-xs">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-serif italic font-bold text-white tracking-tight block text-[15px]">
                {personalDetails.fullName}
              </span>
              <span className="text-[8px] text-gray-400 block mt-0.5 uppercase tracking-widest font-bold">
                Full-Stack Systems Engineer
              </span>
            </div>
          </div>

          {/* Quick links block */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[9px] text-gray-300 uppercase tracking-widest font-semibold">
            <button onClick={() => handleScrollTo("home")} className="hover:text-red-400 transition cursor-pointer">~/home</button>
            <button onClick={() => handleScrollTo("about")} className="hover:text-red-400 transition cursor-pointer">~/about</button>
            <button onClick={() => handleScrollTo("projects")} className="hover:text-red-400 transition cursor-pointer">~/projects</button>
            <button onClick={() => handleScrollTo("services")} className="hover:text-red-400 transition cursor-pointer">~/services</button>
            <button onClick={() => handleScrollTo("contact")} className="hover:text-red-400 transition cursor-pointer">~/contact</button>
          </div>

          {/* Icons links list */}
          <div className="flex items-center space-x-3">
            <a 
              href={personalDetails.github} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-red-400 transition p-2 rounded-none border border-transparent hover:border-gray-700 hover:bg-gray-800"
              title="GitHub"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href={personalDetails.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-red-400 transition p-2 rounded-none border border-transparent hover:border-gray-700 hover:bg-gray-800"
              title="LinkedIn"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a 
              href={`mailto:${personalDetails.email}`}
              className="text-gray-400 hover:text-red-400 transition p-2 rounded-none border border-transparent hover:border-gray-700 hover:bg-gray-800"
              title="Mail Sahul"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[9px] text-gray-500 uppercase tracking-widest font-semibold">
          <p>© {currentYear} Sahul Hameed. All rights reserved.</p>
          <p className="flex items-center">
            Pristine Palette Theme — Black, White, Beige, Red & Grey
          </p>
        </div>

      </div>
    </footer>
  );
}
