
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface Project {
  title: string;
  category: string;
  desc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  tags: string[];
  demoUrl?: string;
}

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Application',
      desc: 'A comprehensive e-commerce solution with real-time inventory management.',
      longDesc: 'This enterprise-grade e-commerce platform was built to handle over 100k daily active users. It features a custom-built inventory management system, multi-currency support, advanced SEO optimization, and a seamless checkout experience integrated with Stripe and PayPal.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'Modern e-commerce interface',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      demoUrl: 'https://example.com'
    },
    {
      title: 'Healthcare Mobile App',
      category: 'Mobile Development',
      desc: 'Patient management system with appointment scheduling and telemedicine.',
      longDesc: 'Developed for a leading healthcare provider, this HIPAA-compliant mobile application allows patients to book appointments, access lab results, and conduct secure video consultations with doctors.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'Healthcare app on smartphone',
      tags: ['Flutter', 'Firebase', 'REST API'],
      demoUrl: 'https://example.com'
    },
    {
      title: 'Financial Dashboard',
      category: 'Web Application',
      desc: 'Real-time financial analytics dashboard with advanced data visualization.',
      longDesc: 'A powerful tool for hedge funds and individual investors to track market trends in real-time. The dashboard aggregates data from multiple financial APIs, providing users with live charts and predictive analytics.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'Financial analytics screen',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
      demoUrl: 'https://example.com'
    },
    {
      title: 'Food Delivery App',
      category: 'Mobile Development',
      desc: 'Multi-vendor food delivery platform with real-time tracking.',
      longDesc: 'A three-way marketplace application connecting customers, restaurants, and delivery partners. Features include real-time GPS tracking and an intelligent routing algorithm for riders.',
      image: 'https://images.unsplash.com/photo-1526367790999-015078648c0a?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'Food delivery mobile app',
      tags: ['React Native', 'Laravel', 'MySQL'],
      demoUrl: 'https://example.com'
    },
    {
      title: 'CRM System',
      category: 'Enterprise Solution',
      desc: 'Customer relationship management system with sales pipeline automation.',
      longDesc: 'This custom CRM was designed for a B2B sales organization to streamline their lead-to-cash process. It includes automated email sequencing and advanced reporting on sales team performance.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'CRM dashboard interface',
      tags: ['Vue.js', 'Django', 'PostgreSQL'],
      demoUrl: 'https://example.com'
    },
    {
      title: 'Social Media Platform',
      category: 'Web Application',
      desc: 'Community-driven social platform with real-time messaging.',
      longDesc: 'A modern social networking site focused on creator communities. It features high-fidelity video streaming, real-time chat powered by WebSockets, and a community-driven moderation system.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800&h=600',
      imageAlt: 'Professional group working',
      tags: ['React', 'GraphQL', 'MongoDB'],
      demoUrl: 'https://example.com'
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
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
          Selected Works
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-black mb-4 text-slate-900 dark:text-white"
        >
          Our <span className="text-rose-600">Portfolio</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed"
        >
          Explore our successful projects and see how we've helped businesses achieve their digital transformation goals through high-performance engineering.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
      >
        {projects.map((p, idx) => (
          <motion.div 
            key={idx} 
            variants={itemVariants}
            whileHover={{ y: -10 }}
            onClick={() => setSelectedProject(p)}
            className="group relative bg-white dark:bg-[#111] rounded-[8px] overflow-hidden cursor-pointer shadow-md dark:shadow-none border border-black/5 dark:border-white/5"
          >
            {/* Relative Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={p.image} 
                alt={p.imageAlt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-in-out" 
              />
              
              {/* Overlay Content (Relative to Image) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                  <div className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em] mb-2">{p.category}</div>
                  <h3 className="text-2xl font-black text-white mb-2 leading-tight">{p.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{p.desc}</p>
                  <div className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest">
                    <span>Explore Project</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </div>
                </motion.div>
              </div>

              {/* Static Top Tag */}
              <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest pointer-events-none group-hover:opacity-0 transition-opacity">
                {p.category}
              </div>
            </div>

            {/* Bottom Content (Always Visible) */}
            <div className="p-6 border-t border-black/5 dark:border-white/5 flex justify-between items-center bg-white dark:bg-[#111]">
               <div>
                 <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">{p.title}</h4>
                 <div className="flex gap-2 mt-1">
                   {p.tags.slice(0, 2).map(tag => (
                     <span key={tag} className="text-[10px] text-slate-400 dark:text-gray-500 font-bold tracking-tighter uppercase">{tag}</span>
                   ))}
                 </div>
               </div>
               <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center text-slate-400 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 transition-all">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
               </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-slate-600 dark:text-gray-400 mb-8 font-medium">Ready to see your project in our portfolio?</p>
        <motion.a 
          href="#contact" 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-rose-600 hover:bg-rose-700 text-white px-12 py-4 rounded-[8px] font-black transition-all shadow-xl shadow-rose-600/20 uppercase tracking-widest text-sm"
        >
          Let's Work Together
        </motion.a>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="relative w-full max-w-5xl bg-white dark:bg-[#0a0a0a] rounded-2xl overflow-hidden shadow-2xl border border-black/5 dark:border-white/10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 bg-black/10 dark:bg-white/10 hover:bg-rose-600 text-white rounded-full flex items-center justify-center transition-all group"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <div className="w-full md:w-1/2 bg-slate-100 dark:bg-[#0a0a0a] relative group">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.imageAlt} 
                  className="w-full h-full object-cover min-h-[300px] md:min-h-full"
                />
              </div>

              <div className="w-full md:w-1/2 p-8 lg:p-14 overflow-y-auto bg-white dark:bg-[#0d0d0d]">
                <div className="text-[10px] font-black text-rose-600 uppercase tracking-[0.4em] mb-4">{selectedProject.category}</div>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-[1.1]">
                  {selectedProject.title}
                </h3>
                
                <div className="space-y-6 text-slate-600 dark:text-gray-400 mb-10">
                  <p className="text-xl leading-relaxed font-bold text-slate-800 dark:text-gray-200">
                    {selectedProject.desc}
                  </p>
                  <p className="text-base leading-relaxed opacity-80">
                    {selectedProject.longDesc}
                  </p>
                </div>

                <div className="pt-8 border-t border-black/5 dark:border-white/10">
                  <div className="text-[10px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-5">Built With</div>
                  <div className="flex flex-wrap gap-2 mb-12">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-xs font-bold bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-300 px-4 py-2 rounded-lg border border-black/5 dark:border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href={selectedProject.demoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-center font-black py-4 rounded-xl transition-all shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
                    >
                      Live Preview
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-900 dark:text-white font-black py-4 rounded-xl transition-all border border-black/5 dark:border-white/10 uppercase tracking-widest text-xs"
                    >
                      Close Project
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
