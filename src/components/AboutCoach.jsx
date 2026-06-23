import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  HeartPulse,
  Activity
} from "lucide-react";

// Yahan apni Cloudinary dashboard se secure URLs daal dena (.webp extension use karna for performance)
const galleryImages = [
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125533/IMG_1704_txo2os.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125514/IMG_1709_gcj2pc.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125498/IMG_1673_lb2prb.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125534/IMG_2076_xgtzye.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125505/IMG_1592_lh0hej.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782125477/IMG_1594_gblhso.jpg",
  "https://res.cloudinary.com/datklzcrj/image/upload/v1782204909/chaudharysachin961_20260623_141523_100_hdoau7.jpg"
]; 

const expertise = [
  "Clinical Nutritionist",
  "Transformation Coach",
  "Rehab Specialist",
  "Strength & Conditioning Expert",
];

export default function AboutCoach() {
  return (
    <section id="about" className="relative py-20 lg:py-28 overflow-hidden bg-darkBg">
      {/* Background Glow */} 
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neonLime/5 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          
          {/* 1. RIGHT CONTENT (First on Mobile/Tabs, Second on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="text-neonLime uppercase tracking-[4px] text-xs font-bold font-mono">
              About Coach
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mt-4 leading-[1.05] uppercase">
              More Than A Coach. <br />
              <span className="text-neonLime italic font-normal tracking-wide block mt-1">
                Your Transformation Partner.
              </span>
            </h2>

            <p className="mt-6 text-gray-400 text-base sm:text-lg leading-relaxed font-light">
              With over 12 years of experience in fitness, nutrition and body transformation, I help people build stronger bodies, healthier lifestyles and long-term sustainable results.
            </p>

            <p className="mt-4 text-gray-400 text-base sm:text-lg leading-relaxed font-light">
              My coaching approach combines science-backed training, personalized nutrition and daily accountability to ensure every client gets measurable progress without extreme diets.
            </p>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-cardBg/40 border border-cardBorder">
                <ShieldCheck className="text-neonLime shrink-0" size={20} />
                <span className="text-sm font-medium tracking-wide uppercase font-heading">{expertise[0]}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-cardBg/40 border border-cardBorder">
                <Award className="text-neonLime shrink-0" size={20} />
                <span className="text-sm font-medium tracking-wide uppercase font-heading">{expertise[1]}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-cardBg/40 border border-cardBorder">
                <HeartPulse className="text-neonLime shrink-0" size={20} />
                <span className="text-sm font-medium tracking-wide uppercase font-heading">{expertise[2]}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-cardBg/40 border border-cardBorder">
                <Activity className="text-neonLime shrink-0" size={20} />
                <span className="text-sm font-medium tracking-wide uppercase font-heading">{expertise[3]}</span>
              </div>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-3 gap-4 mt-10 border-t border-cardBorder pt-8">
              <div>
                <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-neonLime">12+</h3>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-mono mt-1">Years Expert</p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-neonLime">1000+</h3>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-mono mt-1">Transformed</p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-neonLime">24/7</h3>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-mono mt-1">Accountable</p>
              </div>
            </div>
          </motion.div>

          {/* 2. LEFT IMAGE AREA (Second on Mobile/Tabs, First on Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-1 w-full overflow-hidden"
          >
            {/* Infinite Horizontal Carousel Wrapper */}
            <div className="relative overflow-hidden rounded-3xl bg-cardBg/20 border border-cardBorder p-4">
              <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-darkBg to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-darkBg to-transparent z-10 pointer-events-none" />
              
              <motion.div
                animate={{
                  x: ["0%", "-50%"],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex gap-4 w-max"
              >
                {/* Doubling images array to make infinite loop seamless */}
                {[...galleryImages, ...galleryImages].map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="Transformation Stage"
                    className="w-[200px] h-[280px] sm:w-[240px] sm:h-[340px] md:w-[260px] md:h-[360px] lg:w-[240px] lg:h-[350px] object-cover rounded-2xl shrink-0 border border-white/5 shadow-2xl"
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}