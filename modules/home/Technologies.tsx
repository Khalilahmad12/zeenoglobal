
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Technologies: React.FC = () => {
  const stacks = [
    { 
      title: 'Frontend', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'] 
    },
    { 
      title: 'Mobile', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      items: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Ionic'] 
    },
    { 
      title: 'Backend', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      items: ['Node.js', 'Laravel', 'Python', 'Django', 'Express.js', 'NestJS'] 
    },
    { 
      title: 'Database', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Redis', 'DynamoDB'] 
    },
    { 
      title: 'Cloud & DevOps', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD'] 
    },
    { 
      title: 'Tools & Others', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      items: ['Git', 'Jira', 'Figma', 'GraphQL', 'REST API', 'Microservices'] 
    },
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
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full bg-rose-600/10 border border-rose-600/20 text-rose-600 text-xs font-black uppercase tracking-[0.2em] mb-4"
        >
          Technology Stack
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-black mb-4 text-slate-900 dark:text-white"
        >
          Technologies <span className="text-rose-600">We Master</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed"
        >
          Our technical excellence is driven by a carefully selected stack of modern frameworks and tools, ensuring your products are high-performing, scalable, and future-proof.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {stacks.map((stack, idx) => (
          <motion.div 
            key={idx} 
            variants={itemVariants}
            whileHover={{ 
              y: -8,
              scale: 1.01,
              boxShadow: "0 25px 50px -12px rgba(225, 29, 72, 0.08)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 p-8 rounded-[8px] group hover:border-rose-600/30 transition-all duration-300 shadow-sm dark:shadow-none relative h-full flex flex-col"
          >
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-rose-600/5 rounded-bl-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-rose-600 group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700 shadow-sm">
                {stack.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors uppercase tracking-widest">{stack.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {stack.items.map((item) => (
                <span key={item} className="text-[11px] font-bold bg-slate-100 dark:bg-white/5 border border-black/5 dark:border-white/10 px-3 py-1.5 rounded-md text-slate-500 dark:text-gray-400 hover:bg-rose-600/10 hover:text-rose-600 hover:border-rose-600/20 transition-all cursor-default">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Technologies;
