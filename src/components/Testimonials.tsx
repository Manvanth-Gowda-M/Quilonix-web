import React from 'react';
import { TESTIMONIALS_DATA } from '../types';
import { Quote, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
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
              08 // REPUTATION AUDIT
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
              Executive Feedback
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-sans font-light text-base md:text-lg text-[#5F6368] max-w-xl">
              Authentic partnerships built on architectural delivery. Hear from the technology 
              leaders and principal engineers who deploy our solutions in live production.
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div 
              key={idx}
              className="clay-card p-8 md:p-10 flex flex-col justify-between min-h-[360px] border-black/5 hover:shadow-[0_20px_40px_rgba(181,138,75,0.04)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Mark */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <Quote className="w-8 h-8 text-[#B58A4B]/20" />
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/5 text-[9px] font-mono text-emerald-600 uppercase tracking-wider font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>VERIFIED_PARTNER</span>
                  </div>
                </div>

                <p className="font-sans font-light text-sm md:text-base text-[#111111] leading-relaxed italic mb-8">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-black/5 pt-6 flex items-center justify-between">
                <div>
                  <span className="block font-sans font-bold text-sm text-[#111111]">
                    {t.author}
                  </span>
                  <span className="block font-mono text-[10px] text-[#5F6368] mt-0.5">
                    {t.role}
                  </span>
                </div>
                <div className="px-3 py-1 rounded-md bg-[#FAFAF8] border border-black/5 font-sans font-semibold text-xs text-[#111111]">
                  {t.org}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
