'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../../components/sections/home/hero.animations.js';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CTASection = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 bg-primary/30 dark:bg-darkTheme/35">
      <div className="relative z-10 container-custom max-w-4xl text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
        >
          <motion.h2 
            variants={fadeUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
          >
            Ready to <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Transform
            </span> Your <br />
            Engineering Projects?
          </motion.h2>

          <motion.p 
            variants={fadeUp}
            className="text-lg md:text-xl max-w-2xl mx-auto mb-12 text-gray-700 dark:text-white/80"
          >
            Partner with APTC for precision engineering solutions that deliver 
            measurable results and operational excellence across all your projects.
          </motion.p>

          <motion.div 
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
          >

            {/* ===== START PROJECT ===== */}
            <Link href="/contact">
              <button
                className="group px-10 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center justify-center gap-3">
                  Start a Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </button>
            </Link>

            {/* ===== CONSULTATION ===== */}
            <Link href="/contact">
              <button
                className="group px-10 py-6 rounded-full border-2 font-semibold text-lg backdrop-blur-sm transition-all duration-300 border-gray-300 text-gray-800 hover:bg-black/5 hover:border-primary hover:text-primary dark:border-white/30 dark:text-white dark:hover:bg-white/10 dark:hover:border-accent dark:hover:text-accent"
              >
                <span className="flex items-center justify-center gap-3">
                  Schedule Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </button>
            </Link>

          </motion.div>

          <motion.div 
            variants={fadeUp}
            className="inline-flex items-center gap-4 px-6 py-4 rounded-full bg-black/5 border border-black/10 dark:bg-white/5 dark:border-white/10"
          >
            <div className="w-3 h-3 rounded-full animate-pulse bg-green-600 dark:bg-green-500" />
            <p className="text-sm text-gray-600 dark:text-white/60">
              Typically respond within 2 hours during business days
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;