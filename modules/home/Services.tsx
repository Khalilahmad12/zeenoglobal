
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'App Development',
      desc: 'Native and cross-platform mobile applications for iOS and Android using Flutter, React Native, and Swift.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
      tags: ['Flutter', 'React Native', 'Swift']
    },
    {
      title: 'Web Development',
      desc: 'Modern, responsive web applications built with cutting-edge frameworks and high-performance technologies.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>,
      tags: ['Next.js', 'React', 'TypeScript']
    },
    {
      title: 'UI/UX Design',
      desc: 'Beautiful, intuitive user interfaces and seamless user experiences that prioritize user engagement and conversion.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>,
      tags: ['Figma', 'Prototyping', 'User Flow']
    },
    {
      title: 'Backend & API Development',
      desc: 'Robust, secure, and scalable backend systems and RESTful/GraphQL APIs that form the backbone of your digital infrastructure.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" /></svg>,
      tags: ['Node.js', 'PostgreSQL', 'Python']
    },
    {
      title: 'Cloud & DevOps',
      desc: 'Automated infrastructure, containerization, and cloud deployment strategies to ensure high availability and continuous delivery.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>,
      tags: ['AWS', 'Docker', 'Kubernetes']
    },
    {
      title: 'Database Solutions',
      desc: 'Efficient database modeling, optimization, and management to ensure data integrity and lightning-fast query performance.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>,
      tags: ['NoSQL', 'RDBMS', 'Big Data']
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full bg-rose-600/10 border border-rose-600/20 text-rose-600 text-xs font-black uppercase tracking-[0.2em] mb-4"
        >
          What We Do
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-black mb-4 text-slate-900 dark:text-white"
        >
          Our <span className="text-rose-600">Services</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed"
        >
          We offer a full spectrum of digital services to help your business thrive in the modern technological landscape, focusing on quality, performance, and user satisfaction.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((s, idx) => (
          <motion.div 
            key={idx} 
            variants={itemVariants}
            whileHover={{ 
              y: -10, 
              scale: 1.02,
              boxShadow: "0 25px 50px -12px rgba(225, 29, 72, 0.1)" 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 p-8 rounded-[8px] hover:border-rose-600/30 transition-colors group cursor-default shadow-[0_5px_15px_rgba(0,0,0,0.02)] dark:shadow-none relative overflow-hidden h-full"
          >
            {/* Side Accent */}
            <div className="absolute top-0 left-0 w-1.5 h-0 bg-rose-600 transition-all duration-500 group-hover:h-full" />
            
            <div className="mb-6 w-16 h-16 rounded-xl bg-rose-600/5 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700 shadow-sm">
              {s.icon}
            </div>

            <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">
              {s.title}
            </h3>
            
            <p className="text-sm text-slate-500 dark:text-gray-400 mb-8 leading-relaxed">
              {s.desc}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {s.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-bold bg-slate-100 dark:bg-white/5 border border-black/5 dark:border-white/10 px-2 py-1 rounded text-slate-500 dark:text-gray-400 uppercase tracking-tighter">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
