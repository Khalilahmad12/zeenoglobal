
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const features = [
    'Innovative Solutions',
    'Expert Team',
    '24/7 Support',
    'Global Clients',
    'Modern Technology',
    'Result Oriented',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        
        {/* Left Column: Image with Floating Card */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.1)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
              alt="Zeeno Global Headquarters Architecture" 
              className="w-full h-[580px] object-cover scale-105 hover:scale-100 transition-transform duration-1000"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </div>

          {/* Floating Excellence Card - Spring Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
            className="absolute -bottom-4 -right-2 md:-right-6 bg-white dark:bg-[#111] p-5 md:p-7 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.2)] border border-slate-100 dark:border-white/10 z-20"
          >
            <div className="text-4xl md:text-5xl font-black text-rose-600 leading-none">10+</div>
            <div className="text-[10px] md:text-[11px] font-extrabold text-slate-500 dark:text-gray-400 uppercase tracking-[0.2em] mt-1 leading-tight">
              Years of <br /> Excellence
            </div>
          </motion.div>
          
          {/* Decorative Background Element */}
          <div className="absolute -z-10 -top-8 -left-8 w-48 h-48 bg-rose-600/5 rounded-full blur-3xl animate-pulse" />
        </motion.div>

        {/* Right Column: Content */}
        <div className="lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.15] mb-4"
          >
            About Zeeno Global <br />
            <span className="text-rose-600">Software House</span>
          </motion.h2>
          
          {/* Red Accent Line */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1 bg-rose-600 mb-6 rounded-full" 
          />

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 text-slate-600 dark:text-gray-300"
          >
            <p className="text-base md:text-lg leading-relaxed font-medium">
              Zeeno Global is a premier software house dedicated to delivering exceptional digital solutions. We focus on bridging the gap between complex business challenges and elegant, high-performance technology.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              Our team of expert developers and designers work collaboratively to ensure every project exceeds expectations. We don't just build websites; we build scalable digital growth engines for our clients worldwide.
            </p>
          </motion.div>

          {/* Feature Grid with Staggered Animation */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 mt-8"
          >
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="flex items-center gap-3 group cursor-default"
              >
                <div className="w-5 h-5 rounded-full border border-rose-600/40 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 group-hover:rotate-[360deg] transition-all duration-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-bold text-sm md:text-base text-slate-700 dark:text-gray-200 group-hover:text-rose-600 transition-colors">
                  {feature}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default About;
