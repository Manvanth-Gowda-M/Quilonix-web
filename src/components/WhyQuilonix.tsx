import React from 'react';
import { motion } from 'motion/react';
import { WHY_DATA } from '../types';
import { Shield, Sparkles, Zap, Medal } from 'lucide-react';

const icons = [Shield, Sparkles, Zap];

export default function WhyQuilonix() {
  return (
    <section 
      id="why" 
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
              05 // STRATEGIC VALUE
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Why Quilonix
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              We replace standard template assumptions with raw engineering excellence, 
              guaranteeing software that compiles instantaneously and behaves deterministically.
            </p>
          </div>
        </div>

        {/* Bento Grid layout with clay-card classes and premium soft glass highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_DATA.map((item, index) => {
            const IconComponent = icons[index] || Shield;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -6, shadow: '0 25px 50px -12px rgba(181,138,75,0.08)' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="clay-card p-8 md:p-10 flex flex-col justify-between min-h-[340px] hover:border-[#B58A4B]/20 transition-all border-black/5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAFAF8] shadow-sm flex items-center justify-center transition-all group-hover:bg-[#B58A4B]/10">
                      <IconComponent className="w-5.5 h-5.5 text-[#111111] group-hover:text-[#B58A4B] transition-colors" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#5F6368] font-bold">
                      VERIFIABLE_ADVANTAGE_0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-lg md:text-xl text-[#111111] mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans font-light text-sm text-[#5F6368] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-5">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#B58A4B] tracking-wider">
                    {item.highlight}
                  </span>
                  <Medal className="w-4 h-4 text-black/10 group-hover:text-[#B58A4B]/40 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
