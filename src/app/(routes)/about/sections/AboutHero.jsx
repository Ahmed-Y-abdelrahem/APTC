'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../../lib/data/home/animations.js';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';

const AboutHero = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <section className="relative py-32 px-4 overflow-hidden bg-white dark:bg-black">
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>

          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border ${
              isDarkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
            }`}>
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-800 dark:text-white/80">
                About APTC
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            
            <span className="block text-gray-900 dark:text-white">
              Built on Trust
            </span>

            <span className=" bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Engineering Precision
            </span>

            <span className="block text-gray-900 dark:text-white">
              Across GCC
            </span>

          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl max-w-3xl mx-auto mb-12 text-gray-700 dark:text-white/80"
          >
            Delivering world-class testing & commissioning solutions with precision,
            reliability, and deep regional expertise.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center">

            <Link href="/services">
              <button className="group px-10 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-2xl shadow-primary/30 hover:scale-105 transition-all duration-300">
                <span className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </span>
              </button>
            </Link>

            <Link href="/contact">
              <button className="px-10 py-6 rounded-full border-2 border-gray-300 dark:border-white/30 text-gray-800 dark:text-white hover:border-primary hover:text-primary dark:hover:border-accent dark:hover:text-accent transition">
                Contact Us
              </button>
            </Link>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;