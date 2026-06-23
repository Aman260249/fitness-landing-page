import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 lg:pt-20 bg-darkBg"
    >
      {/* Background Ambient Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.06] pointer-events-none mix-blend-screen z-0"
        src="https://www.pexels.com/download/video/35585667/"
      />

      {/* Cinematic Dark Overlays for Clean Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-darkBg via-darkBg/90 to-darkBg z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-darkBg via-transparent to-darkBg z-10 pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full py-12">
        
        {/* Large Decorative Watermark Text */}
        <div
          className="
            hidden lg:block
            absolute
            right-10
            top-1/2
            -translate-y-1/2
            text-[12rem]
            font-black
            text-white/[0.02]
            pointer-events-none
            select-none
            tracking-tighter
          "
        >
          FITNESS
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-12 lg:gap-16 items-center">

          {/* Left Content Column */}
          <div className="text-center lg:text-left order-1">

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 border border-neonLime/20 bg-cardBg/40 backdrop-blur-md px-4 py-2 rounded-full mb-6"
            >
              <Star size={14} className="text-neonLime fill-neonLime" />
              <span className="text-neonLime text-xs font-mono font-bold uppercase tracking-wider">
                12+ Years Experience • 1000+ Transformations
              </span>
            </motion.div>

            {/* Premium Typographic Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] font-black uppercase leading-[0.95] tracking-[-0.04em] text-white"
            >
              TRANSFORM
              <br />
              <span className="text-neonLime italic font-normal tracking-normal block my-2">
                YOUR BODY
              </span>
              YOUR LIFE
            </motion.h1>

            {/* Sub-headline Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-gray-400 text-base sm:text-lg md:text-xl font-light max-w-xl mt-6 leading-relaxed mx-auto lg:mx-0"
            >
              Personalized fitness coaching, fat loss programs, muscle building plans and complete lifestyle guidance designed specifically for your biology.
            </motion.p>

            {/* Action Call to Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
              <a
                href="https://wa.me/919205123539?text=TRANSFORM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-neonLime text-black font-heading font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-full hover:scale-[1.02] active:scale-95 transition-all duration-300"
              >
                <MessageCircle size={18} className="fill-black" />
                Start Transformation
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-3 border border-white/10 bg-white/[0.02] backdrop-blur-sm text-white font-heading font-medium uppercase tracking-wider text-sm px-8 py-4 rounded-full hover:bg-white/5 border-white/20 transition-all active:scale-95"
              >
                <Play size={16} className="fill-white" />
                Learn More
              </a>
            </div>

            {/* Trust Metrics Row */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-14 border-t border-white/5 pt-8 max-w-md mx-auto lg:mx-0">
              <div>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-neonLime">1000+</h3>
                <p className="text-gray-500 text-xs font-mono uppercase tracking-wider mt-1">Success Stories</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-neonLime">12+</h3>
                <p className="text-gray-500 text-xs font-mono uppercase tracking-wider mt-1">Years Expert</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-neonLime">24/7</h3>
                <p className="text-gray-500 text-xs font-mono uppercase tracking-wider mt-1">Direct Access</p>
              </div>
            </div>

          </div>

          {/* Right Column Area (Sharp Photo Positioning) */}
          <div className="relative flex justify-center lg:justify-end items-end order-2 w-full self-end">
            
            {/* Image Wrapper Block with Sharp Edge Processing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="relative z-10 w-full flex justify-center lg:justify-end"
            >
              <img
                src="https://res.cloudinary.com/datklzcrj/image/upload/v1782125533/IMG_1704_txo2os.jpg"
                alt="Transformation Specialist"
                className="
                  w-full
                  max-w-[290px]
                  sm:max-w-[350px]
                  md:max-w-[400px]
                  lg:max-w-[460px]
                  xl:max-w-[520px]
                  h-auto
                  object-contain
                  block
                  transition-transform
                  duration-300
                "
              />
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}