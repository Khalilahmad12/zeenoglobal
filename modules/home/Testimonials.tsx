
import React from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc.',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      quote: 'Zeeno Global transformed our vision into a stunning mobile app. Their expertise in Flutter and attention to detail exceeded our expectations. Highly recommended!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Founder',
      company: 'E-Shop Solutions',
      avatar: 'https://i.pravatar.cc/150?u=michael',
      quote: 'The team delivered our e-commerce platform on time and within budget. Their technical skills and communication throughout the project were exceptional.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'CTO',
      company: 'HealthCare Plus',
      avatar: 'https://i.pravatar.cc/150?u=emily',
      quote: 'Working with Zeeno Global was a game-changer for our healthcare platform. They understood our complex requirements and delivered a secure, scalable solution.',
      rating: 5
    },
    {
      name: 'David Wilson',
      role: 'Director',
      company: 'Global Logistics',
      avatar: 'https://i.pravatar.cc/150?u=david',
      quote: 'Their backend architecture is robust and handles our massive data loads without breaking a sweat. Truly professional engineering team.',
      rating: 5
    },
    {
      name: 'Jessica Lee',
      role: 'Product Manager',
      company: 'Innovate AI',
      avatar: 'https://i.pravatar.cc/150?u=jessica',
      quote: 'The UI/UX design team at Zeeno Global is world-class. They managed to make complex data look simple and intuitive for our users.',
      rating: 5
    },
    {
      name: 'Robert Miller',
      role: 'Head of Engineering',
      company: 'FinTrack Systems',
      avatar: 'https://i.pravatar.cc/150?u=robert',
      quote: 'Reliability and performance are critical for us. Zeeno Global delivered a system that is both fast and incredibly stable. They are our go-to partner for complex builds.',
      rating: 5
    }
  ];

  // Double the array for seamless infinite scrolling
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="max-w-full overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-rose-600/10 border border-rose-600/20 text-rose-600 text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            Client Success
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-black mb-6 text-slate-900 dark:text-white tracking-tighter"
          >
            Trusted by <span className="text-rose-600">Global Leaders</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-slate-600 dark:text-gray-400 text-sm md:text-lg leading-relaxed font-medium"
          >
            Our commitment to engineering excellence is reflected in the success of our clients. We build long-term partnerships through high-performance digital products.
          </motion.p>
        </div>
      </div>

      {/* Infinite Slider Wrapper */}
      <div className="relative py-12 flex">
        {/* Left & Right Shadow Fade */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-slate-50 dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-slate-50 dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        
        {/* Marquee Container */}
        <div className="flex animate-marquee gap-8 w-max px-4">
          {duplicatedTestimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="w-[380px] md:w-[480px] flex-shrink-0 bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 p-10 rounded-[8px] group transition-all duration-500 hover:border-rose-600/30 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-rose-600/5"
            >
              {/* Vertical Accent Line */}
              <div className="absolute top-0 left-0 w-1.5 h-0 bg-rose-600 transition-all duration-700 group-hover:h-full" />
              
              <div className="relative z-10">
                {/* Rating & Company Label */}
                <div className="flex justify-between items-center mb-8">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-rose-600 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-rose-600 transition-colors">Verified Client</span>
                </div>

                <p className="text-slate-600 dark:text-gray-200 font-medium leading-[1.7] text-base md:text-lg mb-10 relative">
                  <span className="text-rose-600 font-black text-4xl leading-none absolute -top-4 -left-2 opacity-20 pointer-events-none">"</span>
                  {t.quote}
                </p>
                
                {/* Quote Icon Background */}
                <div className="absolute -top-10 -right-4 text-rose-600/[0.03] group-hover:text-rose-600/[0.07] transition-colors pointer-events-none">
                  <svg className="w-32 h-32 fill-current" viewBox="0 0 24 24">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V9C12.017 7.34315 13.3601 6 15.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 17.7614 19.7784 20 17.017 20H15.017C14.4647 20 14.017 19.5523 14.017 19V21H14.017ZM3.0166 21L3.0166 18C3.0166 16.8954 3.91203 16 5.0166 16H8.0166C8.56888 16 9.0166 15.5523 9.0166 15V9C9.0166 8.44772 8.56888 8 8.0166 8H4.0166C3.46432 8 3.0166 8.44772 3.0166 9V11C3.0166 11.5523 2.56888 12 2.0166 12H1.0166V9C1.0166 7.34315 2.35975 6 4.0166 6H8.0166C9.67345 6 11.0166 7.34315 11.0166 9V15C11.0166 17.7614 8.77802 20 6.0166 20H4.0166C3.46432 20 3.0166 19.5523 3.0166 19V21H3.0166Z" />
                  </svg>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-black/5 dark:border-white/5">
                <div className="relative">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-[8px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-rose-600 rounded-full border-2 border-white dark:border-[#111] flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors uppercase tracking-[0.15em] text-xs mb-1">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 font-bold uppercase tracking-widest">{t.role} @ <span className="text-slate-800 dark:text-gray-300">{t.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
