import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_DATA } from '../types';
import { Workflow, ClipboardList, Database, Laptop, ShieldAlert, Rocket, RefreshCw } from 'lucide-react';

const stageIcons = [
  ClipboardList, // Step 1
  Database,      // Step 2
  Laptop,        // Step 3
  ShieldAlert,   // Step 4
  Rocket,        // Step 5
  RefreshCw      // Step 6
];

export default function Process() {
  return (
    <section 
      id="process" 
      className="py-24 md:py-32 bg-white relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 md:mb-28">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              04 // INTEGRATION FRAMEWORK
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Development Process
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              We operate inside a deterministic engineering roadmap, guaranteeing that 
              every deployment is typesafe, fully audited, and optimized for infinite scale.
            </p>
          </div>
        </div>

        {/* Timeline Structure */}
        <div className="relative">
          {/* Centered Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-black/5 -translate-x-1/2 z-0 hidden md:block" />

          {/* Timeline Nodes */}
          <div className="space-y-16 md:space-y-24">
            {PROCESS_DATA.map((stage, index) => {
              const isEven = index % 2 === 0;
              const IconComponent = stageIcons[index] || Workflow;
              
              return (
                <div 
                  key={stage.step}
                  className={`flex flex-col md:flex-row items-stretch relative z-10 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Left/Right block */}
                  <div className="w-full md:w-1/2 flex items-center justify-start md:px-12">
                    <motion.div 
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.25 }}
                      className="w-full bg-[#FAFAF8] rounded-3xl border border-black/5 p-8 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.01)] flex flex-col justify-between"
                    >
                      <div>
                        {/* Title & Stage Step */}
                        <div className="flex items-center justify-between mb-6">
                          <span className="font-mono text-[11px] font-bold text-[#B58A4B] tracking-widest">
                            STAGE // {stage.step}
                          </span>
                          <div className="w-8 h-8 rounded-lg bg-white border border-black/5 flex items-center justify-center">
                            <IconComponent className="w-4 h-4 text-[#111111]" />
                          </div>
                        </div>

                        <h3 className="font-sans font-bold text-lg md:text-xl text-[#111111] mb-4">
                          {stage.title}
                        </h3>
                        <p className="font-sans font-light text-sm text-[#5F6368] leading-relaxed mb-6">
                          {stage.description}
                        </p>
                      </div>

                      {/* Technical checklist subgrid */}
                      <div className="border-t border-black/5 pt-5">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B58A4B] font-bold block mb-3">
                          VALIDATION_POINTS
                        </span>
                        <div className="space-y-2">
                          {stage.details.map((detail, dIdx) => (
                            <div key={dIdx} className="flex items-center gap-2 text-xs text-[#111111]">
                              <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                              <span className="font-sans font-medium">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Desktop Middle Connector Ball */}
                  <div className="absolute left-4 md:left-1/2 top-8 md:-translate-x-1/2 flex items-center justify-center z-20">
                    <div className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center shadow-sm">
                      <span className="font-mono text-[10px] font-bold text-[#111111]">{stage.step}</span>
                    </div>
                  </div>

                  {/* Empty Spacer side for even/odd on desktop */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
