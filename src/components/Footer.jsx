import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";

export default function Footer() {
return ( <footer className="relative border-t border-white/10 overflow-hidden">


  {/* Background Glow */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-lime-400/5 blur-[150px]" />

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">

    <div className="grid md:grid-cols-3 gap-12">

      {/* Brand */}
      <div>

        <h2 className="text-3xl font-extrabold">
          TRANSFORM
          <span className="text-lime-400">.</span>
        </h2>

        <p className="mt-6 text-gray-400 leading-relaxed max-w-sm">
          Helping people build stronger bodies,
          healthier lifestyles and long-term
          sustainable transformations.
        </p>

        <blockquote className="mt-8 text-gray-500 italic border-l-2 border-lime-400 pl-4">
          "Take care of your body.
          It's the only place you have to live."
        </blockquote>

      </div>

      {/* Quick Links */}
      <div>

        <h3 className="text-lg font-bold mb-6">
          Quick Links
        </h3>

        <div className="flex flex-col gap-4 text-gray-400">

          <a href="#hero" className="hover:text-lime-400 transition">
            Home
          </a>

          <a href="#about" className="hover:text-lime-400 transition">
            About Coach
          </a>

          <a href="#services" className="hover:text-lime-400 transition">
            Programs
          </a>

          <a href="#gallery" className="hover:text-lime-400 transition">
            Gallery
          </a>

          <a href="#contact" className="hover:text-lime-400 transition">
            Contact
          </a>

        </div>

      </div>

      {/* Contact */}
      <div>

        <h3 className="text-lg font-bold mb-6">
          Contact
        </h3>

        <div className="space-y-5 text-gray-400">

          <div className="flex items-center gap-3">
            <Phone size={18} className="text-lime-400" />
            <span>+91 92051 23539</span>
          </div>

          <a
            href="https://instagram.com/chaudharysachin961"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-lime-400 transition"
          >
            <FaInstagram className="text-lime-400" />
            <span>@chaudharysachin961</span>
          </a>

          <a
            href="https://wa.me/919205123539?text=TRANSFORM"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-lime-400 transition"
          >
            <FaWhatsapp className="text-lime-400" />
            <span>WhatsApp Support</span>
          </a>

        </div>

      </div>

    </div>

    {/* Bottom Bar */}
    <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">

      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} TRANSFORM. All Rights Reserved.
      </p>

      <p className="text-gray-600 text-sm">
        Designed & Developed by Codelab
      </p>

    </div>

  </div>
</footer>


);
}
