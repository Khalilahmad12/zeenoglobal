
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
}

const AnimatedNumber: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = "+" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-black text-rose-600">
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </span>
  );
};

const StatCard: React.FC<StatItemProps> = ({ value, label }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1 }
      }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(225, 29, 72, 0.15)"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white dark:bg-[#111] rounded-[2.5rem] my-5 p-10 flex flex-col items-center justify-center text-center shadow-[0_10px_40px_rgba(0,0,0,0.03)] dark:shadow-none border border-black/5 dark:border-white/5 group"
    >
      <div className="mb-3">
        <AnimatedNumber value={value} />
      </div>
      <div className="text-[11px] md:text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-[0.25em] leading-tight group-hover:text-rose-500 transition-colors duration-300">
        {label}
      </div>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    { value: 200, label: "Projects Completed" },
    { value: 150, label: "Happy Clients" },
    { value: 50, label: "Team Members" },
    { value: 25, label: "Awards Achievement" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
      >
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </motion.div>
    </div>
  );
};

export default Stats;
