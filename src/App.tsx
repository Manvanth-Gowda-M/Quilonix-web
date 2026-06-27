/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FeaturedProducts from './components/FeaturedProducts';
import Process from './components/Process';
import WhyQuilonix from './components/WhyQuilonix';
import TechStack from './components/TechStack';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Monitor scroll transitions using IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'products', 'process', 'why', 'tech', 'cases', 'faq', 'contact'];
    
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: '-30% 0px -60% 0px' // High precision offset triggering
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] font-sans antialiased selection:bg-[#B58A4B]/20 selection:text-[#111111] overflow-x-hidden relative">
      {/* Structural Swiss Gridlines (Global Page Backdrops) */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      {/* Global Navigation Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Sections */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero 
          onExploreClick={() => handleNavigate('services')} 
          onContactClick={() => handleNavigate('contact')} 
        />

        {/* 2. About Narrative */}
        <About />

        {/* 3. Capabilities & Deliverables */}
        <Services />

        {/* 4. Products & Open Source */}
        <FeaturedProducts />

        {/* 5. Development Timeline */}
        <Process />

        {/* 6. Why Quilonix Cards */}
        <WhyQuilonix />

        {/* 7. Engineering Stack */}
        <TechStack />

        {/* 8. Portfolio Case Studies */}
        <CaseStudies />

        {/* 9. Executive Testimonials */}
        <Testimonials />

        {/* 10. Frequently Asked Questions */}
        <FAQ />

        {/* 11. Minimal Contact Form */}
        <Contact />
      </main>

      {/* Footer & Global Social Links */}
      <Footer />
    </div>
  );
}
