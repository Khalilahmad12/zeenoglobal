
import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      title: 'Expert Engineering',
      description: 'Our team comprises senior developers with deep expertise in full-stack architecture and high-performance computing.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Agile Delivery',
      description: 'We follow a rapid prototyping and iterative development model, ensuring transparency and speed to market.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Scalable Architecture',
      description: 'Every solution we build is architected to handle growth, from initial launch to millions of daily active users.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: 'Client-Centric UX',
      description: 'We prioritize the end-user, creating intuitive and engaging experiences that drive conversion and loyalty.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 relative">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full bg-rose-600/10 border border-rose-600/20 text-rose-600 text-xs font-black uppercase tracking-[0.2em] mb-4"
        >
          Our Competitive Edge
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight mb-4"
        >
          Why Leading Brands Choose <span className="text-rose-600">Zeeno Global</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
        >
          We combine cutting-edge technology with strategic thinking to deliver digital solutions that aren't just functional, but transformative for your business operations and customer reach.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 gap-6 lg:gap-8"
      >
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="group relative bg-white dark:bg-[#111] p-8 lg:p-10 rounded-[8px] border border-black/5 dark:border-white/5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] dark:shadow-none hover:shadow-[0_20px_40px_-10px_rgba(225,29,72,0.1)] hover:border-rose-600/30 transition-all duration-500"
          >
            <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
              <div className="shrink-0">
                <div className="w-14 h-14 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-rose-600 group-hover:text-white transition-all duration-700 shadow-sm group-hover:shadow-[0_10px_20px_rgba(225,29,72,0.3)] group-hover:rotate-[360deg]">
                  {reason.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-rose-600 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">
                  {reason.description}
                </p>
              </div>
            </div>
            
            <div className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-rose-600 transition-colors duration-300">
              <span>Read more</span>
              <svg className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default WhyChooseUs;
