import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA, ServiceItem } from '../types';
import { Cpu, Code2, Cloud, Globe, Smartphone, Palette, Settings, Terminal, ArrowRight, X, Shield, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Cpu,
  Code2,
  Cloud,
  Globe,
  Smartphone,
  Palette,
  Settings,
  Terminal
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section 
      id="services" 
      className="py-24 md:py-32 bg-white relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              02 // CAPABILITIES
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Our Services
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              We engineer specialized subsystems, beautiful user portals, and deployment lines. 
              Select a service below to investigate explicit deliverables and systems architecture.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Code2;
            return (
              <motion.button
                key={service.id}
                id={`btn-service-card-${service.id}`}
                whileHover={{ y: -4, borderColor: 'rgba(181, 138, 75, 0.3)' }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedService(service)}
                className="p-8 bg-[#FAFAF8] rounded-3xl border border-black/5 text-left flex flex-col justify-between min-h-[280px] cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#B58A4B]/20"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex items-center justify-center mb-6 group-hover:bg-[#B58A4B] group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-5.5 h-5.5 text-[#111111] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-sans font-bold text-base md:text-lg text-[#111111] mb-3 group-hover:text-[#B58A4B] transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans font-light text-xs md:text-sm text-[#5F6368] line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center gap-1 text-[11px] font-mono text-[#B58A4B] font-semibold tracking-wider uppercase group-hover:gap-2 transition-all">
                  <span>Explore Deliverables</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Slide-in Details Drawer */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              id="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Slide-out Panel */}
            <motion.div
              id="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-[#FAFAF8] shadow-2xl z-50 p-8 md:p-12 overflow-y-auto border-l border-black/10 flex flex-col justify-between"
            >
              <div>
                {/* Close Button */}
                <div className="flex justify-between items-center mb-12">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B58A4B] animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#5F6368]">
                      CAPABILITY_SPECIFICATION // 0{SERVICES_DATA.findIndex(s => s.id === selectedService.id) + 1}
                    </span>
                  </div>
                  <button
                    id="btn-close-drawer"
                    onClick={() => setSelectedService(null)}
                    className="p-2 rounded-full hover:bg-black/5 text-[#111111] transition-colors focus:outline-none"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Hero Title & Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center">
                    {React.createElement(iconMap[selectedService.iconName] || Code2, {
                      className: "w-6 h-6 text-[#B58A4B]"
                    })}
                  </div>
                  <h3 className="font-sans font-bold text-xl md:text-2xl text-[#111111]">
                    {selectedService.title}
                  </h3>
                </div>

                {/* Detailed Description */}
                <p className="font-sans font-light text-[#5F6368] text-sm md:text-base leading-relaxed mb-8">
                  {selectedService.detailedDescription}
                </p>

                {/* Deliverables List */}
                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111] mb-4">
                    ENGINEERING_DELIVERABLES
                  </h4>
                  <ul className="space-y-3">
                    {selectedService.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#111111]">
                        <CheckCircle2 className="w-4 h-4 text-[#B58A4B] shrink-0 mt-0.5" />
                        <span className="font-sans font-medium">{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="mt-12 pt-6 border-t border-black/5 flex items-center justify-between">
                <div>
                  <span className="block font-mono text-[9px] text-[#5F6368]">QUALITY GUARANTEE</span>
                  <span className="block font-sans text-xs font-semibold text-[#111111]">100% SECURE & AUDITED</span>
                </div>
                <button
                  id="btn-drawer-initiate"
                  onClick={() => {
                    setSelectedService(null);
                    // Smooth scroll to contact
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="clay-btn text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full text-[#111111]"
                >
                  Request System Audit
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
