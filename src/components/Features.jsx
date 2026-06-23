// src/components/Features.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Apple,
  Dumbbell,
  MessageSquare,
  TrendingUp,
  HeartPulse,
  Target,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "100% Online Coaching",
    desc: "Train from anywhere with complete flexibility and guidance.",
  },
  {
    icon: Apple,
    title: "Personalized Diet Plans",
    desc: "Nutrition tailored to your goals, lifestyle and food preferences.",
  },
  {
    icon: Dumbbell,
    title: "Custom Workout Programs",
    desc: "Structured workouts designed specifically for your body type.",
  },
  {
    icon: MessageSquare,
    title: "Daily WhatsApp Support",
    desc: "Direct communication whenever you need help or motivation.",
  },
  {
    icon: TrendingUp,
    title: "Weekly Progress Reviews",
    desc: "Track improvements and make adjustments for faster results.",
  },
  {
    icon: HeartPulse,
    title: "Lifestyle Optimization",
    desc: "Sleep, recovery, stress management and healthy habits guidance.",
  },
  {
    icon: Target,
    title: "Goal Focused Strategy",
    desc: "Every step is planned around your transformation goals.",
  },
  {
    icon: ShieldCheck,
    title: "Sustainable Results",
    desc: "No crash diets. No shortcuts. Results that actually last.",
  },
];

export default function Features() {
  return (
    <section className="relative py-28 overflow-hidden bg-darkBg">
      
      {/* 1. CLOUDINARY BACKGROUND IMAGE CONTAINER - Increased visibility */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed opacity-[0.35] pointer-events-none mix-blend-luminosity"
        style={{ 
          backgroundImage: `url('https://res.cloudinary.com/datklzcrj/image/upload/v1782125532/IMG_2075_myeyda.jpg')` 
        }}
      />

      {/* 2. REBALANCED GRADIENT LAYER FOR VISIBILITY + READABILITY */}
      <div className="absolute inset-0 bg-gradient-to-b from-darkBg via-darkBg/60 to-darkBg pointer-events-none" />

      {/* Subtle Neon Radial Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neonLime/5 blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-neonLime uppercase tracking-[4px] text-xs font-bold font-mono">
            Why Choose Me
          </span>

          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold mt-4 mb-6 uppercase leading-tight">
            Everything You Need <br />
            <span className="text-neonLime italic font-normal tracking-wide block mt-1">
              For Real Transformation
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg font-light max-w-xl mx-auto leading-relaxed">
            More than just workouts and diets. Get complete guidance, accountability and support to achieve long-term results.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">

          {/* Center Timeline Axis Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative flex flex-col lg:flex-row items-center mb-16 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Cards */}
                <div className="w-full lg:w-1/2 px-4 sm:px-6">
                  <div className="border border-cardBorder rounded-3xl p-8 bg-cardBg/40 backdrop-blur-md hover:border-neonLime/30 transition-all duration-300 group">
                    
                    <div className="flex items-center gap-4 mb-4">
                      {/* Smooth Glowing Icon Wrapper */}
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-neonLime group-hover:bg-neonLime group-hover:text-black transition-all duration-300">
                        <Icon size={24} />
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-wide uppercase text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Timeline Intersection Node Center Dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-darkBg border-4 border-neonLime shadow-[0_0_15px_rgba(163,230,53,0.6)] z-20" />

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}