import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDIES_DATA, CaseStudy } from '../types';
import { ArrowUpRight, TrendingUp, Cpu, Network, CheckCircle2 } from 'lucide-react';

export default function CaseStudies() {
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES_DATA[0].id);

  const activeCase = CASE_STUDIES_DATA.find(c => c.id === activeId) || CASE_STUDIES_DATA[0];

  return (
    <section 
      id="cases" 
      className="py-24 md:py-32 bg-[#FAFAF8] relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              07 // INTEGRATION PROFILES
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Case Studies
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              We deliver concrete performance metrics. Review our engineered solutions 
              to understand how we solve intricate, enterprise-scale challenges.
            </p>
          </div>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Menu Selection */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#5F6368] font-bold block mb-2 px-2">
              SELECT_CASE_FILE
            </span>
            {CASE_STUDIES_DATA.map((study, idx) => {
              const isActive = activeId === study.id;
              return (
                <button
                  key={study.id}
                  id={`btn-case-select-${study.id}`}
                  onClick={() => setActiveId(study.id)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 focus:outline-none cursor-pointer flex flex-col gap-2 ${
                    isActive 
                      ? 'bg-white border-[#B58A4B]/30 shadow-md translate-x-2' 
                      : 'bg-transparent border-transparent hover:bg-black/5'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#B58A4B] font-semibold">
                    PROJECT_0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-sm md:text-base text-[#111111]">
                    {study.title}
                  </h3>
                  <span className="text-[11px] text-[#5F6368] font-mono">
                    {study.clientSector}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Case Editorial Presentation */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-black/5 shadow-[0_20px_40px_rgba(0,0,0,0.01)] p-8 md:p-12 min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Case Header Info */}
                  <div className="flex flex-wrap items-center justify-between border-b border-black/5 pb-6 mb-8 gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase font-bold text-[#B58A4B] block mb-1">
                        {activeCase.clientSector}
                      </span>
                      <h3 className="font-sans font-extrabold text-xl md:text-2xl text-[#111111]">
                        {activeCase.title}
                      </h3>
                    </div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2">
                      {activeCase.tags.map((tag, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-2.5 py-1 rounded-md bg-[#FAFAF8] border border-black/5 text-[10px] font-mono text-[#5F6368]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <span className="font-mono text-[9px] uppercase font-bold text-[#5F6368] tracking-widest block mb-2.5">
                        THE_SYSTEM_CHALLENGE
                      </span>
                      <p className="font-sans font-light text-sm text-[#5F6368] leading-relaxed">
                        {activeCase.challenge}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[9px] uppercase font-bold text-[#B58A4B] tracking-widest block mb-2.5">
                        THE_ENGINEERED_SOLUTION
                      </span>
                      <p className="font-sans font-normal text-sm text-[#111111] leading-relaxed">
                        {activeCase.solution}
                      </p>
                    </div>
                  </div>

                  {/* Outcome Paragraph */}
                  <div className="p-6 rounded-2xl bg-[#FAFAF8] border border-black/5 mb-10">
                    <span className="font-mono text-[9px] uppercase font-bold text-emerald-600 tracking-widest block mb-2.5">
                      ✓ AUDITED_PERFORMANCE_OUTCOME
                    </span>
                    <p className="font-sans font-medium text-sm text-[#111111] leading-relaxed">
                      {activeCase.outcome}
                    </p>
                  </div>
                </div>

                {/* Case Statistics Footer Grid */}
                <div className="border-t border-black/5 pt-8">
                  <span className="font-mono text-[9px] uppercase font-bold text-[#5F6368] tracking-widest block mb-5">
                    VERIFIED_PERFORMANCE_METRICS
                  </span>
                  <div className="grid grid-cols-3 gap-4">
                    {activeCase.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="text-center md:text-left">
                        <span className="block font-sans font-extrabold text-xl md:text-3xl text-[#111111] tracking-tight mb-1">
                          {stat.value}
                        </span>
                        <span className="block font-mono text-[10px] text-[#5F6368] uppercase tracking-wide">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
