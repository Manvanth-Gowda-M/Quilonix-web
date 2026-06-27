import React from 'react';
import { SOCIAL_LINKS } from '../types';
import { Github, Smartphone, Youtube, Instagram, Linkedin, Cpu, ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="main-footer"
      className="bg-[#111111] text-[#FAFAF8] py-20 relative overflow-hidden"
    >
      {/* Dynamic graphic ambient circle */}
      <div className="absolute -bottom-48 -left-48 w-[400px] h-[400px] rounded-full bg-[#B58A4B]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top footer row: Logo + Scroll Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/5 pb-12 mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#111111]">
                <span className="font-mono font-bold text-sm">Q</span>
              </div>
              <div>
                <span className="font-sans font-extrabold text-xl tracking-tight block leading-none">QUILONIX</span>
                <span className="font-mono text-[9px] text-[#B58A4B] uppercase tracking-widest block mt-0.5 font-medium">GLOBAL SYSTEMS ENGINEERING</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#5F6368] font-sans font-light max-w-sm leading-relaxed">
              Timeless software architectures designed with architectural precision and verified 
              by elite computational baselines.
            </p>
          </div>

          <button
            id="btn-scroll-top-footer"
            onClick={scrollToTop}
            className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2.5 cursor-pointer text-xs uppercase tracking-wider font-semibold focus:outline-none"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#B58A4B] animate-bounce" />
          </button>
        </div>

        {/* Middle row: Grid columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Verification Ecosystem */}
          <div>
            <h4 className="font-mono text-[10px] font-bold text-[#B58A4B] tracking-widest uppercase mb-6">
              SYSTEM_COORDINATES
            </h4>
            <div className="space-y-3.5 text-xs text-[#5F6368] font-mono leading-loose">
              <div>
                <span className="block text-white/40 font-semibold mb-0.5">HEADQUARTERS</span>
                <span>Zürich, Switzerland</span>
              </div>
              <div>
                <span className="block text-white/40 font-semibold mb-0.5">CURRENT_UTC</span>
                <span>{new Date().toISOString().substring(11, 19)} UTC</span>
              </div>
              <div>
                <span className="block text-white/40 font-semibold mb-0.5">BUILD_VERSION</span>
                <span>v2026.6.27-RELEASE</span>
              </div>
            </div>
          </div>

          {/* Column 2: Products and Sandboxes */}
          <div>
            <h4 className="font-mono text-[10px] font-bold text-[#B58A4B] tracking-widest uppercase mb-6">
              PRODUCT_SANDBOXES
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <a 
                  id="link-footer-product-core"
                  href={SOCIAL_LINKS.huggingFace} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#5F6368] hover:text-[#FAFAF8] transition-colors flex items-center gap-1"
                >
                  <span>Quilonix Core (Hugging Face)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-40" />
                </a>
              </li>
              <li>
                <a 
                  id="link-footer-product-devkit"
                  href={SOCIAL_LINKS.gitHub} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#5F6368] hover:text-[#FAFAF8] transition-colors flex items-center gap-1"
                >
                  <span>Quilonix DevKit (GitHub)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-40" />
                </a>
              </li>
              <li>
                <a 
                  id="link-footer-product-forge"
                  href={SOCIAL_LINKS.playStore} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[#5F6368] hover:text-[#FAFAF8] transition-colors flex items-center gap-1"
                >
                  <span>Quilonix Forge (Google Play)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-40" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div>
            <h4 className="font-mono text-[10px] font-bold text-[#B58A4B] tracking-widest uppercase mb-6">
              SYSTEM_NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs text-[#5F6368]">
              <a href="#about" className="hover:text-[#FAFAF8] transition-colors">About</a>
              <a href="#services" className="hover:text-[#FAFAF8] transition-colors">Services</a>
              <a href="#products" className="hover:text-[#FAFAF8] transition-colors">Products</a>
              <a href="#process" className="hover:text-[#FAFAF8] transition-colors">Process</a>
              <a href="#why" className="hover:text-[#FAFAF8] transition-colors">Why Quilonix</a>
              <a href="#tech" className="hover:text-[#FAFAF8] transition-colors">Tech Stack</a>
              <a href="#cases" className="hover:text-[#FAFAF8] transition-colors">Case Studies</a>
              <a href="#faq" className="hover:text-[#FAFAF8] transition-colors">FAQs</a>
            </div>
          </div>

          {/* Column 4: Social Channels */}
          <div>
            <h4 className="font-mono text-[10px] font-bold text-[#B58A4B] tracking-widest uppercase mb-6">
              SOCIAL_COORDINATES
            </h4>
            <div className="flex flex-wrap gap-3">
              <a
                id="btn-social-github"
                href={SOCIAL_LINKS.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="GitHub"
              >
                <Github className="w-4 h-4 text-white" />
              </a>
              <a
                id="btn-social-huggingface"
                href={SOCIAL_LINKS.huggingFace}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="Hugging Face"
              >
                <Cpu className="w-4 h-4 text-[#B58A4B]" />
              </a>
              <a
                id="btn-social-playstore"
                href={SOCIAL_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="Google Play"
              >
                <Smartphone className="w-4 h-4 text-white" />
              </a>
              <a
                id="btn-social-linkedin"
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a
                id="btn-social-instagram"
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                id="btn-social-youtube"
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
                title="YouTube"
              >
                <Youtube className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#5F6368] gap-4">
          <div>
            <span>© {new Date().getFullYear()} Quilonix Global Systems AG. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <span className="font-mono text-[9px] uppercase tracking-wider">SWISS_ENGINEERING_STANDARDS // CLASS_A</span>
            <span className="font-mono text-[9px] uppercase tracking-wider">WCAG_2.2_AA_COMPLIANT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
