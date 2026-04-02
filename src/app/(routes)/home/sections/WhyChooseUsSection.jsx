'use client';

import { motion } from 'framer-motion';
import {
  fadeUp,
  stagger,
  scaleIn,
} from '../../../../../components/sections/home/hero.animations.js';

import { ADVANTAGES } from '../../../../../lib/data/home/hero.data.js';
import { Icons } from '../../../../../lib/data/home/icons.js';

const WhyChooseUsSection = () => {
  const advantages = ADVANTAGES;

  return (
    <section className="relative py-20 md:py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm">
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
        >
          {/* ================= HEADER ================= */}
          <div className="text-center mb-16">
            <motion.div variants={fadeUp} className="inline-block mb-6">

              <div className="px-6 py-3 rounded-full backdrop-blur-md dark:bg-darkTheme/100 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  ِ Why Choose APTC
                </span>
              </div>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
            >
              Engineering Excellence
              <br />
              You Can Trust
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl max-w-3xl mx-auto text-gray-700 dark:text-white/80"
            >
              Delivering reliable testing and commissioning solutions backed
              by expertise, regional knowledge, and uncompromising quality.
            </motion.p>
          </div>

          {/* ================= CARDS ================= */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {advantages.map((item, index) => {
              const Icon = Icons[item.icon];

              return (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="group"
                >
                  <div
                    className="
                      relative h-full p-8 rounded-3xl
                      backdrop-blur-sm border
                      transition-all duration-500
                      
                      bg-white dark:bg-darkTheme/80 border-gray-200 shadow-lg
                      hover:shadow-xl hover:border-primary/20 hover:scale-105
                       dark:border-white/10
                      dark:hover:bg-darkTheme/60 dark:hover:border-white/20
                    "
                  >
                    {/* ICON */}
                    <div className="mb-6 flex justify-center">
                      <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white">
                      {item.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-sm leading-relaxed text-center mb-6 text-gray-600 dark:text-white/70">
                      {item.description}
                    </p>

                    {/* POINTS */}
                    <ul className="space-y-2">
                      {item.points.map((point, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-700 dark:text-white/70 flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-primary"></span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;