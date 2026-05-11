import React from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, ArrowRight } from "lucide-react";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white flex items-center justify-center px-6">
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-120px] right-[-100px] w-[350px] h-[350px] bg-gray-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 text-center max-w-3xl"
      >
        {/* Small Label */}
        <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-2 rounded-full backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
          <span className="text-sm tracking-[3px] uppercase text-gray-300">
            Launching Soon
          </span>
        </div>

        {/* Brand Name */}
        <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-[10px] uppercase">
          GARRIB
        </h1>

        {/* Divider */}
        <div className="w-28 h-[2px] bg-white mx-auto mt-6 mb-8"></div>

        {/* Tagline */}
        <p className="text-gray-300 text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto">
          Redefining modern streetwear with bold minimalism,
          premium aesthetics, and timeless identity.
        </p>

        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="relative w-full sm:w-[360px]">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/10 border border-white/10 px-5 py-4 rounded-2xl outline-none backdrop-blur-md text-white placeholder:text-gray-400"
            />
          </div>

          <button className="group bg-white text-black px-6 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-200 transition-all">
            Notify Me
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold">2026</h2>
            <p className="text-gray-500 text-sm uppercase tracking-[2px] mt-2">
              Launch Year
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">Premium</h2>
            <p className="text-gray-500 text-sm uppercase tracking-[2px] mt-2">
              Quality
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">Global</h2>
            <p className="text-gray-500 text-sm uppercase tracking-[2px] mt-2">
              Vision
            </p>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-14 flex items-center justify-center gap-6">
          <a
            href="#"
            className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all"
          >
            <Instagram size={22} />
          </a>

          <a
            href="mailto:hello@garrib.com"
            className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all"
          >
            <Mail size={22} />
          </a>
        </div>

        {/* Footer */}
        <p className="mt-16 text-gray-600 text-sm tracking-[2px] uppercase">
          © 2026 GARRIB — All Rights Reserved
        </p>
      </motion.div>
    </div>
  );
}