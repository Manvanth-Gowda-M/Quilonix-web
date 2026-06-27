import React from 'react';
import { motion } from 'motion/react';
import { ABOUT_DATA } from '../types';
import { Compass, Eye, ShieldCheck, Cpu, Code2 } from 'lucide-react';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 md:py-32 bg-[#FAFAF8] relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              01 // THE ARCHITECTURE
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              About Quilonix
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col justify-end">
            <p className="font-sans font-normal text-xl md:text-2xl text-[#111111] leading-relaxed">
              {ABOUT_DATA.narrative}
            </p>
          </div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 md:mb-24">
          {/* Mission */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="p-8 md:p-12 bg-white rounded-3xl border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.01)] flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center mb-8 transition-colors group-hover:bg-[#B58A4B]/10">
                <Compass className="w-6 h-6 text-[#111111] transition-colors group-hover:text-[#B58A4B]" />
              </div>
              <h3 className="font-sans font-bold text-lg md:text-xl text-[#111111] mb-4">
                Our Mission
              </h3>
              <p className="font-sans font-light text-[#5F6368] leading-relaxed text-sm md:text-base">
                {ABOUT_DATA.mission}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-black/5 font-mono text-[10px] text-[#5F6368] tracking-widest uppercase">
              STRATEGIC_BEACON // INHERENT_QUALITY
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="p-8 md:p-12 bg-white rounded-3xl border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.01)] flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center mb-8 transition-colors group-hover:bg-[#B58A4B]/10">
                <Eye className="w-6 h-6 text-[#111111] transition-colors group-hover:text-[#B58A4B]" />
              </div>
              <h3 className="font-sans font-bold text-lg md:text-xl text-[#111111] mb-4">
                Our Vision
              </h3>
              <p className="font-sans font-light text-[#5F6368] leading-relaxed text-sm md:text-base">
                {ABOUT_DATA.vision}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-black/5 font-mono text-[10px] text-[#5F6368] tracking-widest uppercase">
              HORIZON_EXPANSION // SWISS_MINIMALISM
            </div>
          </motion.div>
        </div>

        {/* Brand Values with subtle claymorphism card elements */}
        <div>
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5F6368] block mb-2">
              CORE PRINCIPLES
            </span>
            <h3 className="font-sans font-bold text-xl md:text-2xl text-[#111111]">
              Engineered Values
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_DATA.values.map((val, index) => (
              <div 
                key={index}
                className="clay-card p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_16px_32px_rgba(181,138,75,0.05)] border-black/5 hover:-translate-y-1"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/5 text-[9px] font-mono text-[#5F6368] uppercase tracking-wider font-semibold mb-6">
                    <span className="w-1 h-1 rounded-full bg-[#B58A4B]" />
                    {val.badge}
                  </div>
                  <h4 className="font-sans font-bold text-lg text-[#111111] mb-3">
                    {val.title}
                  </h4>
                  <p className="font-sans font-light text-sm text-[#5F6368] leading-relaxed">
                    {val.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-black/5 font-mono text-[9px] text-[#B58A4B] font-semibold tracking-wider uppercase">
                  VERIFIED_PRINCIPLE_0{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
