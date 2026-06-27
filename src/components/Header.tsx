import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../types';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Products', id: 'products' },
    { label: 'Process', id: 'process' },
    { label: 'Why Quilonix', id: 'why' },
    { label: 'Tech Stack', id: 'tech' },
    { label: 'Case Studies', id: 'cases' },
    { label: 'FAQs', id: 'faq' }
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glass-nav py-3 shadow-sm' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          id="btn-logo-nav"
          onClick={() => handleNavClick('hero')} 
          className="flex items-center gap-2.5 text-[#111111] hover:opacity-80 transition-opacity focus:outline-none group text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-[#111111] flex items-center justify-center text-white transition-all duration-300 group-hover:rotate-6">
            <span className="font-mono font-bold text-sm tracking-wider">Q</span>
          </div>
          <div>
            <span className="font-sans font-bold text-lg tracking-tight block leading-none">QUILONIX</span>
            <span className="font-mono text-[9px] text-[#B58A4B] uppercase tracking-widest block mt-0.5 font-medium">GLOBAL ENGINEERING</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`btn-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-sm font-medium transition-all duration-300 relative py-1 focus:outline-none ${
                  isActive ? 'text-[#111111]' : 'text-[#5F6368] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B58A4B]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Call To Action */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            id="btn-header-github"
            href={SOCIAL_LINKS.gitHub}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#5F6368] hover:text-[#111111] transition-colors hover:scale-105"
            title="GitHub Repository"
          >
            <span className="sr-only">GitHub</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
          </a>
          <button
            id="btn-header-cta"
            onClick={() => handleNavClick('contact')}
            className="clay-btn text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full text-[#111111] flex items-center gap-1.5 cursor-pointer"
          >
            Initiate Project
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B58A4B]" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="btn-mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#111111] focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-[#FAFAF8] border-b border-rgba(0,0,0,0.06) absolute top-full left-0 right-0 overflow-hidden shadow-lg z-40"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`btn-mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`font-sans text-left text-lg font-medium py-1 transition-colors ${
                      isActive ? 'text-[#B58A4B] pl-2 border-l-2 border-[#B58A4B]' : 'text-[#5F6368]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="h-[1px] bg-black/5 my-2" />
              <div className="flex items-center justify-between">
                <a
                  id="btn-mobile-nav-github"
                  href={SOCIAL_LINKS.gitHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#5F6368] hover:text-[#111111]"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  Repository
                </a>
                <button
                  id="btn-mobile-nav-cta"
                  onClick={() => handleNavClick('contact')}
                  className="clay-btn text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full text-[#111111] flex items-center gap-1 cursor-pointer"
                >
                  Initiate Project
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B58A4B]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
