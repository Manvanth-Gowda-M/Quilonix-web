import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Cpu, ArrowUpRight, Terminal } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export default function Hero({ onExploreClick, onContactClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  // Handle window resizing
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;
    
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({ width, height });
        
        // Update canvas resolution
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = width * window.devicePixelRatio;
          canvas.height = height * window.devicePixelRatio;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
        }
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Node connection simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Scale context based on device pixel ratio
    const dpr = window.devicePixelRatio || 1;
    ctx.scale(dpr, dpr);

    const nodes: Node[] = [];
    const nodeCount = Math.min(45, Math.floor((dimensions.width * dimensions.height) / 18000));
    
    // Initialize nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.5,
      });
    }

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      // Draw Swiss inspired design accent background elements
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.lineWidth = 1;
      // Draw dynamic subtle horizontal divisions
      for (let y = 100; y < dimensions.height; y += 200) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(dimensions.width, y);
        ctx.stroke();
      }
      for (let x = 100; x < dimensions.width; x += 200) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, dimensions.height);
        ctx.stroke();
      }

      // Draw and move nodes
      nodes.forEach((node) => {
        // Move
        node.x += node.vx;
        node.y += node.vy;

        // Bounce boundaries
        if (node.x < 0 || node.x > dimensions.width) node.vx *= -1;
        if (node.y < 0 || node.y > dimensions.height) node.vy *= -1;

        // Clamp inside if bounds changed
        node.x = Math.max(0, Math.min(dimensions.width, node.x));
        node.y = Math.max(0, Math.min(dimensions.height, node.y));

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(181, 138, 75, 0.65)'; // Brand accent color
        ctx.fill();
      });

      // Draw connection lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 140;
          if (distance < maxDist) {
            const alpha = (1 - distance / maxDist) * 0.12;
            ctx.strokeStyle = `rgba(181, 138, 75, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Interact with mouse position
      if (mousePos.x > 0 && mousePos.y > 0) {
        nodes.forEach((node) => {
          const dx = mousePos.x - node.x;
          const dy = mousePos.y - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const mouseInfluence = 180;
          if (distance < mouseInfluence) {
            const alpha = (1 - distance / mouseInfluence) * 0.18;
            ctx.strokeStyle = `rgba(17, 17, 17, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mousePos.x, mousePos.y);
            ctx.stroke();

            // Soft pull effect
            node.x += dx * 0.008;
            node.y += dy * 0.008;
          }
        });
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [dimensions, mousePos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: -1000, y: -1000 });
  };

  return (
    <section 
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full bg-[#FAFAF8] overflow-hidden flex flex-col justify-center px-6 md:px-12 pt-28 pb-16"
    >
      {/* Dynamic Background Network Simulation Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Decorative Brand Grid Headers */}
      <div className="absolute top-28 left-6 md:left-12 hidden md:flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#B58A4B] uppercase font-semibold z-10">
        <Cpu className="w-3.5 h-3.5 text-[#B58A4B] animate-pulse" />
        <span>SYS_STATUS: DEPLOYED_PROD_2026</span>
      </div>

      <div className="absolute top-28 right-6 md:right-12 hidden md:block text-[10px] font-mono tracking-widest text-[#5F6368] z-10">
        <span>COORDINATES: 47.3769° N, 8.5417° E</span>
      </div>

      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col items-start justify-center flex-grow">
        {/* Decorative Badge with Claymorphism */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-black/5 text-[11px] font-mono text-[#111111] font-semibold"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#B58A4B] animate-ping" />
          <span>BUILDING THE FUTURE IN DIGITAL SYSTEMS</span>
        </motion.div>

        {/* Massive Editorial Headline */}
        <div className="relative max-w-5xl">
          <h1 className="font-sans font-extrabold text-[44px] sm:text-[64px] md:text-[88px] lg:text-[104px] text-[#111111] leading-[0.95] tracking-tight text-left">
            <motion.span
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
              className="block"
            >
              Intelligent Software
            </motion.span>
            <motion.span
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-[#111111] via-[#655d54] to-[#B58A4B] py-2"
            >
              Engineered for Scale.
            </motion.span>
          </h1>
        </div>

        {/* Brand Narrative / Editorial Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-base sm:text-lg md:text-xl text-[#5F6368] font-sans font-light max-w-2xl leading-relaxed text-left"
        >
          We design and develop premium digital architectures, high-integrity AI models, 
          and modern cloud infrastructures. Guided by Swiss simplicity and strict, 
          verifiable engineering, we write the systems that carry modern enterprises.
        </motion.p>

        {/* Premium Claymorphic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-4 items-center justify-start w-full"
        >
          <button
            id="btn-hero-cta-explore"
            onClick={onExploreClick}
            className="px-8 py-4 rounded-full bg-[#111111] text-white font-sans text-sm font-semibold uppercase tracking-wider hover:bg-[#B58A4B] hover:shadow-lg hover:shadow-brand-accent/20 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            Explore Services
            <ArrowDown className="w-4 h-4" />
          </button>
          
          <button
            id="btn-hero-cta-contact"
            onClick={onContactClick}
            className="clay-btn px-8 py-4 rounded-full text-[#111111] font-sans text-sm font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            Initiate Project
            <ArrowUpRight className="w-4 h-4 text-[#B58A4B]" />
          </button>
        </motion.div>
      </div>

      {/* Grid Bottom Bar */}
      <div className="max-w-7xl mx-auto w-full z-10 mt-auto flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-black/5 pt-8 text-[11px] font-mono text-[#5F6368] gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>SWISS GRAPHIC GRID: CALIBRATED</span>
          </div>
          <div>
            <span>LIGHTHOUSE TARGET: 100% CLEAN</span>
          </div>
          <div>
            <span>INTEGRITY STATUS: VERIFIABLE ONLY</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#111111] font-medium">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#B58A4B]" />
        </div>
      </div>
    </section>
  );
}
