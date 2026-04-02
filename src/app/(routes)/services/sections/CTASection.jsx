'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../../lib/data/home/animations.js';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-32 px-4 bg-primary/30 dark:bg-darkTheme/35 backdrop-blur-sm text-center">

      <div className="max-w-4xl mx-auto">

        <motion.div initial="hidden" whileInView="visible" variants={stagger}>

          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
            Let’s Build Something
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Exceptional Together
            </span>
          </motion.h2>

          <motion.p variants={fadeUp} className="text-lg text-gray-700 dark:text-white/80 mb-12">
            Partner with APTC for precision-driven engineering solutions.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link href="/contact">
              <button className="group px-10 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-2xl hover:scale-105 transition">
                <span className="flex items-center gap-2">
                  Contact Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                </span>
              </button>
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;