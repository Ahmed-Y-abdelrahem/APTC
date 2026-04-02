'use client';

import { motion } from 'framer-motion';
import { fadeUp } from '../../../../../lib/data/home/animations.js';
import { PROCESS } from '../../../../../lib/data/services/data.js';

const ProcessSection = () => {
  return (
    <section className="py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-6">

        {PROCESS.map((step, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            className="group relative p-6 rounded-3xl 
              bg-gradient-to-br from-primary/5 via-white dark:via-darkTheme/80 to-accent/5
              border border-gray-200 dark:border-white/10
              shadow-xl transition-all duration-500
              hover:scale-[1.03] hover:shadow-2xl text-center"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-xl" />

            <div className="relative z-10 flex flex-col items-center justify-center">

              {/* Step number circle */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full 
                bg-primary/10 text-primary font-bold text-lg 
                group-hover:scale-110 transition duration-300 shadow-md mb-4">
                {i + 1}
              </div>

              {/* Step description */}
              <p className="text-gray-700 dark:text-white/70 leading-relaxed text-sm">
                {step}
              </p>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default ProcessSection;