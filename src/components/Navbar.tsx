import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { personalDetails } from "../data";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Certifications", id: "certifications" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[#F5F2EB]/95 backdrop-blur-md border-b border-gray-300 py-3 shadow-sm" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-red-600 text-white p-2 rounded-sm transition shadow-sm group-hover:bg-red-700">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-sans font-black text-[#111111] tracking-tighter block text-lg uppercase leading-none">
                {personalDetails.name} Hameed.
              </span>
              <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase block mt-1 font-bold">
                Portfolio // System Design
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-xs uppercase tracking-widest font-semibold transition relative py-1 cursor-pointer hover:text-red-600 ${
                    activeSection === item.id 
                      ? "text-red-600 font-black" 
                      : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center space-x-4 border-l border-gray-300 pl-6">
              <a 
                href={personalDetails.github} 
                target="_blank" 
                rel="noreferrer"
                className="text-gray-600 hover:text-red-600 transition p-1"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={personalDetails.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="text-gray-600 hover:text-red-600 transition p-1"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={`mailto:${personalDetails.email}`}
                className="text-gray-600 hover:text-red-600 transition p-1"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#111111] hover:text-red-600 p-1.5 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F2EB] border-b border-gray-300 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-sm text-xs font-semibold uppercase tracking-widest transition cursor-pointer ${
                  activeSection === item.id 
                    ? "bg-red-50 text-red-600 font-bold border-l-2 border-red-600" 
                    : "text-gray-600 hover:bg-white hover:text-[#111111]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-300 flex justify-center space-x-6">
            <a 
              href={personalDetails.github} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-600 hover:text-red-600 transition p-2"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={personalDetails.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-600 hover:text-red-600 transition p-2"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={`mailto:${personalDetails.email}`}
              className="text-gray-600 hover:text-red-600 transition p-2"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
