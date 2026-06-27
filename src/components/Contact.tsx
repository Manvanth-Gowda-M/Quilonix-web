import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Landmark, Send, CheckCircle, HelpCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SOCIAL_LINKS } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Corporate email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email structure';
    }
    if (!formData.message.trim()) tempErrors.message = 'System requirements are required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate high-fidelity network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', org: '', message: '' });
    }, 1800);
  };

  return (
    <section 
      id="contact" 
      className="py-24 md:py-32 bg-white relative border-b border-black/5"
    >
      {/* Structural Swiss Gridlines */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 swiss-grid-line-v z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-6 md:right-12 swiss-grid-line-v z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Block: Communication Details */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58A4B] font-semibold block mb-2">
              10 // DIRECT COMMS
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-5xl text-[#111111] tracking-tight mb-8">
              Initiate Project
            </h2>
            <p className="font-sans font-light text-base text-[#5F6368] leading-relaxed mb-12">
              Connect with our principal engineering team. We review all incoming system briefs 
              within 24 hours to prepare a complete, technical feasibility proposal.
            </p>

            <div className="space-y-6">
              {/* Secure Email */}
              <div className="flex items-start gap-4 p-5 bg-[#FAFAF8] rounded-2xl border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center shadow-sm">
                  <Mail className="w-4 h-4 text-[#B58A4B]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-[#5F6368] uppercase font-bold tracking-wide">
                    SECURE_DIRECT_EMAIL
                  </span>
                  <a 
                    id="link-contact-email"
                    href="mailto:contact@quilonix.ai" 
                    className="font-sans font-bold text-sm text-[#111111] hover:text-[#B58A4B] transition-colors"
                  >
                    contact@quilonix.ai
                  </a>
                </div>
              </div>

              {/* Physical Coordinates */}
              <div className="flex items-start gap-4 p-5 bg-[#FAFAF8] rounded-2xl border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center shadow-sm">
                  <Landmark className="w-4 h-4 text-[#B58A4B]" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-[#5F6368] uppercase font-bold tracking-wide">
                    GLOBAL_SYSTEMS_LOC
                  </span>
                  <span className="block font-sans font-medium text-sm text-[#111111]">
                    Quilonix Global, Zürich, Switzerland
                  </span>
                </div>
              </div>
            </div>

            {/* Cryptographic Compliance Notice */}
            <div className="mt-12 p-5 border border-dashed border-black/10 rounded-2xl flex gap-3.5 items-start text-[#5F6368]">
              <ShieldCheck className="w-5 h-5 text-[#B58A4B] shrink-0 mt-0.5" />
              <div>
                <span className="block font-sans font-semibold text-xs text-[#111111]">Privacy & Encryption AA+</span>
                <span className="block font-sans font-light text-xs mt-1">
                  All requests processed via TLS-encrypted tunnels. Your architecture parameters 
                  are stored inside partitioned, access-controlled offline databases.
                </span>
              </div>
            </div>
          </div>

          {/* Right Block: Minimal Form */}
          <div className="lg:col-span-7 bg-[#FAFAF8] rounded-3xl border border-black/5 shadow-[0_15px_30px_rgba(0,0,0,0.01)] p-8 md:p-12">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Row: Name and Org */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name-input" className="block font-mono text-[9px] font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white border font-sans text-sm text-[#111111] focus:outline-none focus:ring-1 ${
                          errors.name 
                            ? 'border-red-400 focus:ring-red-400' 
                            : 'border-black/5 focus:border-[#B58A4B] focus:ring-[#B58A4B]'
                        }`}
                        placeholder="e.g. Marc Jenkins"
                      />
                      {errors.name && (
                        <span className="block text-[10px] text-red-500 font-sans mt-1.5">{errors.name}</span>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="org-input" className="block font-mono text-[9px] font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Organization / Company
                      </label>
                      <input
                        id="org-input"
                        type="text"
                        name="org"
                        value={formData.org}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-black/5 font-sans text-sm text-[#111111] focus:outline-none focus:ring-1 focus:border-[#B58A4B] focus:ring-[#B58A4B]"
                        placeholder="e.g. Synthesia Systems"
                      />
                    </div>
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label htmlFor="email-input" className="block font-mono text-[9px] font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Corporate Email *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white border font-sans text-sm text-[#111111] focus:outline-none focus:ring-1 ${
                        errors.email 
                          ? 'border-red-400 focus:ring-red-400' 
                          : 'border-black/5 focus:border-[#B58A4B] focus:ring-[#B58A4B]'
                      }`}
                      placeholder="e.g. m.jenkins@synthesia.org"
                    />
                    {errors.email && (
                      <span className="block text-[10px] text-red-500 font-sans mt-1.5">{errors.email}</span>
                    )}
                  </div>

                  {/* Requirements Message */}
                  <div>
                    <label htmlFor="message-input" className="block font-mono text-[9px] font-bold text-[#111111] uppercase tracking-wider mb-2">
                      System Requirements Brief *
                    </label>
                    <textarea
                      id="message-input"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white border font-sans text-sm text-[#111111] focus:outline-none focus:ring-1 ${
                        errors.message 
                          ? 'border-red-400 focus:ring-red-400' 
                          : 'border-black/5 focus:border-[#B58A4B] focus:ring-[#B58A4B]'
                      }`}
                      placeholder="Detail your technology requirements, expected deployment scale, and latency targets..."
                    />
                    {errors.message && (
                      <span className="block text-[10px] text-red-500 font-sans mt-1.5">{errors.message}</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    id="btn-submit-contact"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full clay-btn py-4 rounded-xl text-xs font-bold uppercase tracking-widest text-[#111111] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#111111]/20 border-t-[#B58A4B] rounded-full animate-spin" />
                        <span>VERIFYING SYSTEM KEY...</span>
                      </>
                    ) : (
                      <>
                        <span>DEPOSIT SPECIFICATION BRIEF</span>
                        <Send className="w-3.5 h-3.5 text-[#B58A4B]" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-6 shadow-sm">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-600 font-bold block mb-2">
                    ✓ BRIEF_COMMITTED_SUCCESSFULLY
                  </span>
                  <h3 className="font-sans font-bold text-xl md:text-2xl text-[#111111] mb-3">
                    System Parameter Locked
                  </h3>
                  <p className="font-sans font-light text-sm text-[#5F6368] max-w-sm leading-relaxed mb-8">
                    Your architecture brief has been encrypted and saved. A senior engineer will 
                    review the specifications and initiate contact within 24 hours.
                  </p>
                  <button
                    id="btn-reset-form"
                    onClick={() => setSubmitted(false)}
                    className="clay-btn text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full text-[#111111]"
                  >
                    Submit Another Brief
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
