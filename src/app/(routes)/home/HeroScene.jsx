'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useHeroLogic } from '../../../../hooks/useHeroLogic.js';
import { assets } from '../../../../lib/data/imgs/constants.js';

const HeroScene = ({ children }) => {
  const {
    mounted,
    isDarkMode,
    containerRef,
    y1,
    opacity,
  } = useHeroLogic();

  if (!mounted) return null;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden "
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">
        {/* Image */}
        <div className="absolute inset-0">
        <Image
        src={assets.home_aptc}
        alt="APTC Background"
        fill
        priority
        className="object-cover object-center"
        />
         </div>

        {/* Overlay */}
        <div
          className={`absolute inset-0 ${
            isDarkMode
              ? 'bg-gradient-to-br from-aptc-dark/30 via-aptc-dark/50 to-aptc-dark/20'
              : 'bg-gradient-to-br from-white/30 via-white/50 to-white/20'
          }`}
        />

        {/* Radial */}
        <div
          className={`absolute inset-0 ${
            isDarkMode
              ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-aptc-dark/50 to-aptc-dark'
              : 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-white/60 to-white'
          }`}
        />
      </div>

      {/* ================= PARALLAX GRID ================= */}
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <div
          className={`absolute inset-0 bg-[url('/grid.svg')] ${
            isDarkMode ? 'opacity-[0.02]' : 'opacity-[0.015]'
          }`}
        />
      </motion.div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 w-full container-custom px-4 md:px-6 lg:px-8">
        {children}
      </div>

      {/* ================= SCROLL INDICATOR ================= */}
      <motion.div
        style={{ opacity }}
        className="absolute   bottom-4 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className={`flex flex-col items-center  gap-2 ${
            isDarkMode ? 'text-white/60' : 'text-gray-600'
          }`}
        >
          <span className="text-sm font-medium ">Scroll</span>
          <ChevronDown className="w-8 h-8" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroScene;
