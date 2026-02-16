
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'App Development', href: '#services' },
      { name: 'Web Development', href: '#services' },
      { name: 'UI/UX Design', href: '#services' },
      { name: 'Cloud & DevOps', href: '#services' },
      { name: 'Backend Solutions', href: '#services' },
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Portfolio', href: '#portfolio' },
      { name: 'Contact Us', href: '#contact' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
    socials: [
      { 
        name: 'Facebook', 
        href: '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
          </svg>
        )
      },
      { 
        name: 'Twitter', 
        href: '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        )
      },
      { 
        name: 'LinkedIn', 
        href: '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        )
      },
      { 
        name: 'Instagram', 
        href: '#',
        icon: (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.31.975.975 1.247 2.242 1.31 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.31 3.608-.975.975-2.242 1.247-3.608 1.31-1.266.058-1.646.07-4.85.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        )
      },
    ]
  };

  const bounceTransition = {
    type: "spring" as const,
    stiffness: 400,
    damping: 10
  };

  return (
    <footer className="relative bg-white dark:bg-[#050505] pt-24 pb-12 overflow-hidden transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[50rem] h-[50rem] bg-rose-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-rose-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Pre-Footer CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-rose-600 to-rose-700 rounded-2xl p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-rose-900/20"
        >
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">
              Ready to build something amazing?
            </h3>
            <p className="text-rose-100 text-base font-medium opacity-90">
              Let's turn your unique vision into a digital reality today.
            </p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={bounceTransition}
            className="bg-white text-rose-600 px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-xl transition-all whitespace-nowrap"
          >
            Start a Project
          </motion.a>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          
          {/* Brand Identity Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-rose-600 rounded-xl flex items-center justify-center font-black text-2xl text-white shadow-lg shadow-rose-600/20">Z</div>
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Zeeno <span className="text-rose-600">Global</span>
              </span>
            </div>
            <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm max-w-sm font-medium">
              A leading global software house committed to delivering high-performance digital solutions through expert engineering and creative design.
            </p>
            <div className="flex gap-4">
              {footerLinks.socials.map((social) => (
                <motion.a 
                  key={social.name} 
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -6 }}
                  transition={bounceTransition}
                  className="w-11 h-11 bg-slate-100 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-xl flex items-center justify-center text-slate-400 dark:text-gray-400 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-600 dark:hover:text-white hover:border-rose-600 transition-all duration-300 shadow-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns - Refined Typography */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-600 mb-6">Our Services</h4>
            <ul className="space-y-3.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <motion.a 
                    href={link.href} 
                    whileHover={{ x: 6, color: "#e11d48" }}
                    className="text-slate-500 dark:text-gray-400 transition-colors text-[13px] font-bold uppercase tracking-widest block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-600 mb-6">Quick Links</h4>
            <ul className="space-y-3.5">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <motion.a 
                    href={link.href} 
                    whileHover={{ x: 6, color: "#e11d48" }}
                    className="text-slate-500 dark:text-gray-400 transition-colors text-[13px] font-bold uppercase tracking-widest block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column - Refined Typography */}
          <div className="lg:col-span-4 bg-slate-100 dark:bg-white/5 border border-black/5 dark:border-white/10 p-8 rounded-2xl">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-600 mb-7">Contact Info</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-rose-600/10 flex items-center justify-center text-rose-600 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-1">Email Us</p>
                  <a href="mailto:info@zeenoglobal.com" className="text-slate-900 dark:text-white text-base font-bold hover:text-rose-600 transition-colors">info@zeenoglobal.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-rose-600/10 flex items-center justify-center text-rose-600 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-1">Our Location</p>
                  <p className="text-slate-900 dark:text-white text-base font-bold">123 Tech Street, Silicon Valley, CA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-[0.2em]">
            &copy; {currentYear} <span className="text-slate-900 dark:text-white">Zeeno Global Solution</span>. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-black text-slate-400 dark:text-gray-500 hover:text-rose-600 uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-[10px] font-black text-slate-400 dark:text-gray-500 hover:text-rose-600 uppercase tracking-widest transition-colors">Terms</a>
            <a href="#" className="text-[10px] font-black text-slate-400 dark:text-gray-500 hover:text-rose-600 uppercase tracking-widest transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
