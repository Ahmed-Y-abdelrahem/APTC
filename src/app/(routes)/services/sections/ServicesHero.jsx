'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../../lib/data/home/animations.js';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';

const ServicesHero = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <section className="relative py-32 px-4 overflow-hidden bg-white dark:bg-black">

      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>

          <motion.div variants={fadeUp} className="mb-6">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border ${
              isDarkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
            }`}>
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-800 dark:text-white/80">
                Our Services
              </span>
            </div>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="block text-gray-900 dark:text-white">
              Engineering Solutions
            </span>

            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Built for Performance
            </span>

            <span className="block text-gray-900 dark:text-white">
              & Reliability
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl max-w-3xl mx-auto mb-12 text-gray-700 dark:text-white/80"
          >
            Delivering high-performance testing, commissioning, and maintenance
            solutions across Saudi Arabia and the GCC.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center">

            <Link href="#services">
              <button className="group px-10 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-2xl hover:scale-105 transition">
                <span className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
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

export default ServicesHero;