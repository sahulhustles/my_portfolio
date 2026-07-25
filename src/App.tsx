/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsGallery from "./components/ProjectsGallery";
import CertificationsSection from "./components/CertificationsSection";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

  // Track scroll positions with an IntersectionObserver to dynamically highlight the Navbar menu item
  useEffect(() => {
    const sections = ["home", "about", "projects", "certifications", "services", "contact"];
    const observers: IntersectionObserver[] = [];

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // Focus observers around middle-to-top viewport focus zone
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-[#F5F2EB] min-h-screen text-[#111111] selection:bg-red-600 selection:text-white">
      {/* 0. Initial System Boot Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      {/* Absolute top grid texture overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000009_1px,transparent_1px),linear-gradient(to_bottom,#00000009_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      {/* Navigation Suite */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Content Chapters */}
      <main className="relative">
        {/* 1. Hero Landing Page */}
        <HeroSection />

        {/* 2. Educational & Bio Core */}
        <AboutSection />

        {/* 3. Live Project Sandbox (Dynamic gallery with filters and simulators) */}
        <ProjectsGallery />

        {/* 4. Verified Certifications Repository */}
        <CertificationsSection />

        {/* 5. Service offerings (Website Dev / Copywriting) */}
        <ServicesSection />

        {/* 6. Contact Client submission card */}
        <ContactForm />
      </main>

      {/* Footer Branding Signature */}
      <Footer />
    </div>
  );
}
