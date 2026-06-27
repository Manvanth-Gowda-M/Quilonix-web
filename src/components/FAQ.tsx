import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_DATA } from '../types';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="py-24 md:py-32 bg-[#FAFAF8] relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
            09 // KNOWLEDGE REPOSITORY
          </span>
          <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="font-sans font-light text-base text-[#5F6368] max-w-lg mx-auto mt-4">
            Answers to our most common engineering protocols, licensing inquiries, 
            and collaborative workflows.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white border border-black/5 rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:border-black/10"
              >
                {/* Question Trigger */}
                <button
                  id={`btn-faq-toggle-${idx}`}
                  onClick={() => toggleExpand(idx)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 focus:outline-none cursor-pointer group"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <HelpCircle className="w-5 h-5 text-[#B58A4B] shrink-0" />
                    <span className="font-sans font-bold text-sm md:text-base text-[#111111] group-hover:text-[#B58A4B] transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#FAFAF8] border border-black/5 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <ChevronDown 
                      className={`w-4 h-4 text-[#111111] transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`} 
                    />
                  </div>
                </button>

                {/* Animated Answer Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="border-t border-black/5 bg-[#FAFAF8]/50"
                    >
                      <div className="p-6 md:p-8 pt-0 font-sans font-light text-sm md:text-base text-[#5F6368] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
