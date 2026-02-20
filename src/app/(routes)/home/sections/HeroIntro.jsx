'use client';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { fadeUp, stagger } from '../../../../../components/sections/home/hero.animations.js';
import { useHeroLogic } from '../../../../../hooks/useHeroLogic.js';
import Link from 'next/link';

const HeroIntro = () => {
  const { mounted, isDarkMode, y1, opacity } = useHeroLogic();

  if (!mounted) return null;

  return (
    <>
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0"
      />
      
      {/* Main Content */}
      <div className="relative z-10 container-custom px-4 md:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="text-center max-w-6xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border mb-8 ${
              isDarkMode 
                ? 'bg-white/5 border-white/10' 
                : 'bg-black/5 border-black/10'
            }`}>
              <Sparkles className={`w-4 h-4 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
              <span className={`text-sm font-medium ${
                isDarkMode ? 'text-white/80' : 'text-gray-700'
              }`}>
                Engineering Excellence Since 2008
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 md:mb-8 leading-tight"
          >
            <span className={`block ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-ovo`}>
              Engineering
            </span>
            <span className="block my-2 md:my-4">
              <span className={`${
                isDarkMode 
                  ? 'bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-400' 
                  : 'bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600'
              } bg-clip-text text-transparent`}>
                Precision
              </span>
              <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>.</span>
            </span>
            <span className={`block ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-ovo`}>
              Commissioning Success
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={fadeUp}
            className={`text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 md:mb-12 px-4 leading-relaxed ${
              isDarkMode ? 'text-white/80' : 'text-gray-700'
            }`}
          >
            Delivering world-class engineering, testing, and commissioning
            services across Saudi Arabia and the GCC region. Your trusted partner
            for industrial excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
  variants={fadeUp}
  className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-16"
>
  {/* ===== SERVICES BUTTON ===== */}
  <Link
    href="/services"
    className="group relative px-8 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg overflow-hidden shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
  >
    <span className="relative z-10 flex items-center gap-2">
      Explore Services
      <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
    </span>
    <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </Link>

  {/* ===== CONTACT BUTTON ===== */}
  <Link
    href="/contact"
    className={`group px-8 py-6 rounded-full border-2 font-semibold text-lg backdrop-blur-sm transition-all duration-300 ${
      isDarkMode 
        ? 'border-white/30 text-white hover:bg-white/10 hover:border-accent hover:text-accent' 
        : 'border-gray-300 text-gray-800 hover:bg-black/5 hover:border-primary hover:text-primary'
    }`}
  >
    <span className="flex items-center gap-2">
      Contact Us
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </span>
  </Link>
</motion.div>

        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className={`inline-flex flex-col items-center gap-2 transition-colors ${
            isDarkMode ? 'text-white/60 hover:text-white' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span className="text-sm font-medium">Scroll</span>
          <ChevronDown className="w-8 h-8" />
        </motion.a>
      </motion.div>
    </>
  );
};

export default HeroIntro;