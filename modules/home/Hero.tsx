
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax calculation for background shift
  const bgShiftY = scrollY * 0.3;

  return (
    <div className="relative pt-32 pb-24 lg:pt-56 lg:pb-48 overflow-hidden min-h-screen flex items-center">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000" 
          alt="Professional workspace background" 
          className="w-full h-full object-cover"
          style={{ transform: `translateY(${bgShiftY}px)` }}
        />
        {/* Overlay for readability - Adjusted for both light and dark modes */}
        <div className="absolute inset-0 bg-white/70 dark:bg-black/80 transition-colors duration-500" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-[#0a0a0a]" />
      </div>

      {/* Decorative Orbs */}
      <div 
        className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-rose-600/10 blur-[120px] rounded-full pointer-events-none z-1" 
      />
      <div 
        className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-rose-600/5 blur-[100px] rounded-full pointer-events-none z-1" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-rose-600/10 border border-rose-500/20 px-4 py-1.5 rounded-full mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-rose-600 animate-pulse" />
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">Innovative Software Solutions</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.05] text-slate-900 dark:text-white"
        >
          Transform Your Vision Into<br />
          <span className="text-rose-600 relative inline-block">
            Digital Reality
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-rose-600/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
            </svg>
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-3xl mx-auto text-base md:text-xl text-slate-600 dark:text-gray-300 mb-12 leading-relaxed"
        >
          Zeeno Global delivers cutting-edge software development solutions. From mobile apps to enterprise systems, we turn your ideas into powerful, scalable applications that drive business growth.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6, type: "spring", stiffness: 100 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
        >
          <a 
            href="#contact" 
            className="w-full sm:w-auto bg-rose-600 hover:bg-rose-500 text-white px-12 py-5 rounded-2xl font-extrabold text-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1.5 active:scale-95 shadow-[0_20px_50px_rgba(225,29,72,0.3)] hover:shadow-[0_25px_60px_rgba(225,29,72,0.5)] flex items-center justify-center gap-3 group"
          >
            Start Your Project
            <svg className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a 
            href="#portfolio" 
            className="w-full sm:w-auto bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10 border-2 border-slate-300/50 dark:border-white/10 backdrop-blur-xl px-12 py-5 rounded-2xl font-extrabold text-xl transition-all duration-500 text-slate-900 dark:text-white hover:scale-105 hover:-translate-y-1.5 active:scale-95 flex items-center justify-center shadow-lg hover:shadow-2xl"
          >
            View Our Work
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex -space-x-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <img 
                key={i} 
                src={`https://i.pravatar.cc/150?u=${i + 20}`} 
                className="w-12 h-12 rounded-full border-4 border-white dark:border-[#0a0a0a] object-cover" 
                alt="Client avatar" 
              />
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-white dark:border-[#0a0a0a] bg-rose-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">200+</div>
          </div>
          <p className="text-sm font-bold text-slate-500 dark:text-gray-400 uppercase tracking-widest">
            Trusted by <span className="text-slate-900 dark:text-white">200+</span> companies worldwide
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;