'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { fadeUp, stagger } from '../../../../../lib/data/home/animations.js';

const stats = [
  { number: 15, suffix: '+', label: 'Years Experience' },
  { number: 200, suffix: '+', label: 'Projects Completed' },
  { number: 50, suffix: '+', label: 'Engineers' },
];

// 🔥 Counter Component
const Counter = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 4000 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest);
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
};

const AboutIntro = () => {
  return (
    <section className="relative py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* TEXT */}
        <motion.div initial="hidden" whileInView="visible" variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Who We Are
          </motion.h2>

          <motion.p variants={fadeUp} className="text-lg text-gray-700 dark:text-white/80 mb-6">
            APTC is a leading engineering company specializing in testing and commissioning services across Saudi Arabia and the GCC.
          </motion.p>

          <motion.p variants={fadeUp} className="text-gray-600 dark:text-white/70">
            We combine technical expertise with innovation to deliver high-performance engineering outcomes.
          </motion.p>
        </motion.div>

        {/* STATS CARDS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative p-6 rounded-2xl backdrop-blur-xl 
              bg-white dark:bg-darkTheme/80 border border-white/20 shadow-xl
              overflow-hidden text-center transition duration-300 hover:scale-105"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0  bg-gradient-to-br from-primary/10 to-accent/10 opacity-20 group-hover:opacity-40 transition" />

              <div className="relative z-10 ">

                {/* Number Counter */}
                <h3 className="text-3xl md:text-4xl font-bold  bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  <Counter value={item.number} />
                  {item.suffix}
                </h3>

                {/* Label */}
                <p className="mt-2 text-gray-700 dark:text-white/70 text-sm">
                  {item.label}
                </p>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default AboutIntro;