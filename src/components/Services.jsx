// src/components/Services.jsx
import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Dumbbell,
  Stethoscope,
  Activity,
  TrendingDown,
  HeartHandshake,
  Users,
  Briefcase,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const services = [
  { 
    title: "Weight Loss & Metabolic Optimization", 
    desc: "Targeted fat loss protocols designed to repair metabolism, stabilize thyroid levels, and sustain lean muscle composition.",
    icon: <Flame size={28} />
  },
  { 
    title: "Hypertrophy & Muscle Gain", 
    desc: "Advanced progressive overload strategies paired with strategic macronutrient planning to maximize strength.",
    icon: <Dumbbell size={28} />
  },
  { 
    title: "PCOS / PCOD Management", 
    desc: "Holistic lifestyle and nutrition interventions to reverse insulin resistance and regulate hormonal health.",
    icon: <Stethoscope size={28} />
  },
  { 
    title: "Thyroid Support & Care", 
    desc: "Science-backed nutrition frameworks tailored to optimize T3/T4 secretion and combat fatigue.",
    icon: <Activity size={28} />
  },
  { 
    title: "Diabetes & Glycemic Control", 
    desc: "Structured training and low-glycemic dietary planning engineered to lower HbA1c levels naturally.",
    icon: <TrendingDown size={28} />
  },
  { 
    title: "Post-Injury Rehabilitation", 
    desc: "Corrective exercises focusing on joint mobility, kinetic alignment, and rebuilding functional structural strength.",
    icon: <HeartHandshake size={28} />
  },
  { 
    title: "Senior Citizen Longevity Fitness", 
    desc: "Low-impact resistance protocols designed to enhance bone mineral density, balance, and independence.",
    icon: <Users size={28} />
  },
  { 
    title: "Busy Professionals Lifestyle Protocol", 
    desc: "Time-efficient, high-efficiency coaching modules curated for executive life—maximizing health in minimal time.",
    icon: <Briefcase size={28} />
  },
];

export default function Services() {
  const sliderRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  

  const scrollLeft = () => {
  setIsHovered(true);

  sliderRef.current?.scrollBy({
    left: -500,
    behavior: "smooth",
  });

  setTimeout(() => {
    setIsHovered(false);
  }, 3000);
};

const scrollRight = () => {
  setIsHovered(true);

  sliderRef.current?.scrollBy({
    left: 500,
    behavior: "smooth",
  });

  setTimeout(() => {
    setIsHovered(false);
  }, 3000);
};

  // Robust Native Auto-Scroll Mechanism with Hover Break
  
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    

    let animationId;

    const scroll = () => {
      if (!isHovered && slider) {
        slider.scrollLeft += 0.8; // Control smooth velocity speed here
        
        // Loop around smoothly
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1) {
          slider.scrollLeft = 0;
        }
        
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);
  

  return (
    <section id="services" className="relative py-24 md:py-28 bg-darkBg border-y border-cardBorder overflow-hidden">
      
      {/* Background Cloudinary Video Layer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.15] pointer-events-none mix-blend-screen"
      >
        <source
          src="https://res.cloudinary.com/datklzcrj/video/upload/v1782204838/chaudharysachin961_20260623_141341_682_jz5xpo.mp4"
          type="video/mp4"
        />
      </video>

      {/* Lighting overlay configurations */}
      <div className="absolute inset-0 bg-gradient-to-r from-darkBg via-transparent to-darkBg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-darkBg via-transparent to-darkBg pointer-events-none" />
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-neonLime/5 blur-[180px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Responsive Flex Header Layout */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-neonLime uppercase tracking-[4px] text-xs font-bold font-mono">
              Clinical & Lifestyle Specializations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase mt-3 leading-[1.1]">
              PRECISION COACHING <br />
              <span className="text-neonLime italic font-normal tracking-wide block mt-1">
                TAILORED TO YOUR BIOLOGY
              </span>
            </h2>
          </motion.div>

          {/* Premium Carousel Directional Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-3 shrink-0 self-end md:self-auto"
          >
            <button
              onClick={scrollLeft}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-neonLime hover:text-neonLime bg-cardBg/20 backdrop-blur-md transition-all active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={scrollRight}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-neonLime hover:text-neonLime bg-cardBg/20 backdrop-blur-md transition-all active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>

        {/* Nike/Apple Showcase Horizontal Slider Area */}
        <div
          ref={sliderRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex gap-8 md:gap-12 overflow-x-auto pb-10 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing"
          style={{
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  overflowY: "hidden",
}}
        >
          {/* Webkit scrollbar cleaner element */}
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {services.map((srv, index) => (
            <div
              key={index}
              className="w-[85vw] sm:w-[400px] md:w-[460px] flex-shrink-0 snap-start flex flex-col justify-between bg-cardBg/10 border border-white/5 rounded-3xl p-6 md:p-8 hover:border-neonLime/20 transition-colors duration-500"
            >
              <div>
                {/* Fixed Top Typography Counter Block */}
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <div className="text-neonLime bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                    {srv.icon}
                  </div>
                  <span className="text-4xl md:text-5xl font-heading font-black text-white/10 tracking-tight select-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Secure Bound Header Title */}
                <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-extrabold uppercase tracking-wide text-white leading-snug">
                  {srv.title}
                </h3>
              </div>

              {/* Secure Bound Description Frame */}
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light mt-5">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}