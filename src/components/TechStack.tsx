import React from 'react';
import { TECH_DATA } from '../types';
import { Cpu, Code2, Cloud, Globe, Smartphone, Palette, Settings, Terminal, Shield, Workflow, Layers, Compass, FileText } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Cpu,
  Code2,
  Cloud,
  Globe,
  Smartphone,
  Palette,
  Settings,
  Terminal,
  Shield,
  Workflow,
  Layers,
  Compass,
  FileText
};

export default function TechStack() {
  return (
    <section 
      id="tech" 
      className="py-24 md:py-32 bg-white relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              06 // ENGINEERING STACK
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Technologies We Master
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              Our stack is chosen for maximum compilation speed, predictable runtime memory overhead, 
              and global infrastructure compatibility. We compile cleanly and optimize constantly.
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TECH_DATA.map((cat, idx) => (
            <div 
              key={idx}
              className="bg-[#FAFAF8] rounded-3xl border border-black/5 p-8 flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.01)] min-h-[360px]"
            >
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#B58A4B] font-semibold block mb-6">
                  CATEGORY // 0{idx + 1}
                </span>
                <h3 className="font-sans font-bold text-base md:text-lg text-[#111111] mb-6">
                  {cat.category}
                </h3>
                
                {/* Tech chips listing */}
                <div className="space-y-3.5">
                  {cat.items.map((item, itemIdx) => {
                    const IconComponent = iconMap[item.iconName] || Code2;
                    return (
                      <div 
                        key={itemIdx}
                        className="flex items-center justify-between p-3 rounded-xl bg-white border border-black/5 hover:border-[#B58A4B]/20 transition-all shadow-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6.5 h-6.5 rounded-md bg-[#FAFAF8] flex items-center justify-center border border-black/5">
                            <IconComponent className="w-3.5 h-3.5 text-[#111111]" />
                          </div>
                          <span className="font-sans font-medium text-xs md:text-sm text-[#111111]">
                            {item.name}
                          </span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-[9px] font-mono text-[#5F6368]">
                <span>TYPESAFE // DIRECT</span>
                <span className="font-semibold text-[#111111]">ACTIVE_USE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
