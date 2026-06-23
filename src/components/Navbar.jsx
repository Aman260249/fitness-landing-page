import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Coach", href: "#about" },
    { name: "Programs", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  // Scroll detect to shrink layout smoothly on runtime
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-4 sm:px-6 lg:px-8 mt-4">
        <div 
          className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-500 ${
            scrolled 
              ? "border-white/10 bg-darkBg/70 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-3" 
              : "border-white/[0.06] bg-white/[0.02] backdrop-blur-xl py-4"
          } px-6 flex items-center justify-between`}
        >
          {/* Elite Clean Corporate Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-white font-heading font-black text-xl tracking-tight group"
          >
            <div className="w-8 h-8 rounded-lg bg-neonLime flex items-center justify-center text-black shadow-[0_0_20px_rgba(163,230,53,0.3)] group-hover:rotate-12 transition-transform duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 9h-4V3H9v10h4v8z" />
              </svg>
            </div>
            <span className="tracking-tighter">
              TRANSFORM<span className="text-neonLime font-bold">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links Frame */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm uppercase font-mono tracking-widest text-gray-400 hover:text-white transition-colors duration-300 font-medium py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-neonLime transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop High-End CTA Button */}
          <div className="hidden lg:block">
            <a
              href="https://wa.me/919205123539?text=TRANSFORM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-neonLime text-black px-6 py-2.5 rounded-full font-heading font-bold text-sm uppercase tracking-wider hover:shadow-[0_0_30px_rgba(163,230,53,0.35)] hover:scale-[1.03] active:scale-95 transition-all duration-300"
            >
              Join Now
              <ArrowRight size={15} strokeWidth={2.5} />
            </a>
          </div>

          {/* Mobile Hamburguer Action Controller */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white hover:text-neonLime transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* 2026 Minimalistic Immersive Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 min-h-screen bg-darkBg/98 backdrop-blur-3xl z-40 lg:hidden flex flex-col justify-between p-8 pt-32"
          >
            {/* Background Grid Lines decorative pattern for absolute realism */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

            <div className="flex flex-col gap-6 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  key={link.name}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-4xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight hover:text-neonLime transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full relative z-10 border-t border-white/10 pt-8"
            >
              <a
                href="https://wa.me/919205123539?text=TRANSFORM"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-neonLime text-black text-center py-4 rounded-xl font-heading font-bold uppercase tracking-wider text-sm shadow-[0_15px_30px_rgba(163,230,53,0.2)]"
              >
                Start Transformation
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}