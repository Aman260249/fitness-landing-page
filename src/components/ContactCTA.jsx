import React from "react";
import { motion } from "framer-motion";
import { Send, Phone, ArrowRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function ContactCTA() {
return ( <section
   id="contact"
   className="relative py-32 overflow-hidden"
 >
{/* Background Glow */} <div className="absolute inset-0"> <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-lime-400/10 blur-[180px]" /> </div>


  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

    {/* Small Label */}
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block text-lime-400 uppercase tracking-[6px] text-sm font-semibold"
    >
      Start Today
    </motion.span>

    {/* Heading */}
    <motion.h2
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95]"
    >
      READY TO
      <span className="block text-lime-400 italic">
        TRANSFORM?
      </span>
    </motion.h2>

    {/* Description */}
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="max-w-2xl mx-auto mt-8 text-gray-400 text-lg md:text-xl"
    >
      Stop waiting for the perfect time.
      Start building the strongest, healthiest
      and most confident version of yourself today.
    </motion.p>

    {/* CTA Buttons */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
    >

      <a
        href="https://wa.me/919205123539?text=TRANSFORM"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-lime-400 text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300"
      >
        <Send size={20} />
        Start On WhatsApp
        <ArrowRight size={18} />
      </a>

      <a
        href="https://instagram.com/chaudharysachin961"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 border border-white/15 px-8 py-4 rounded-full text-white font-semibold hover:border-lime-400 transition-all duration-300"
      >
        <FaInstagram size={20} />
        Follow On Instagram
      </a>

    </motion.div>

    {/* Phone */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-12 flex justify-center items-center gap-3 text-gray-400"
    >
      <Phone size={18} className="text-lime-400" />
      <span className="text-lg tracking-wide">
        +91 92051 23539
      </span>
    </motion.div>

  </div>
</section>


);
}
