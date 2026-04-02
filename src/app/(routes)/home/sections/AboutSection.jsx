'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger, scaleIn } from '../../../../../lib/data/home/animations.js';
import {
  ABOUT_CARDS,
  FEATURES,
  MISSION,
  VISION,
} from '../../../../../lib/data/home/hero.data.js';
import { Icons } from '../../../../../lib/data/home/icons.js';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-20 md:py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-block mb-6">
              <div className="px-6 py-3 rounded-full backdrop-blur-md dark:bg-darkTheme/100 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  ِAbout APTC
                </span>
              </div>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
          >
            Engineering Excellence in <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600 bg-clip-text text-transparent">
              Saudi Arabia & GCC
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl max-w-4xl mx-auto mb-16 text-gray-700 dark:text-white/80"
          >
            APTC is a leading engineering firm specializing in Testing & Commissioning
            services across the GCC region with over 15 years of experience.
          </motion.p>

          {/* About Cards */}
          <motion.div
            variants={stagger}
            className="grid md:grid-cols-3 gap-8 mb-20"
          >
            {ABOUT_CARDS.map((item, i) => {
              const Icon = Icons[item.icon];
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="p-8 rounded-3xl bg-white dark:bg-darkTheme/80 border border-gray-200 dark:border-white/10 shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-2xl ${item.iconBg} ${item.iconColor}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-white/70">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Features */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20"
          >
            {FEATURES.map((feature, i) => {
              const Icon = Icons[feature.icon];
              return (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  className="group p-6 rounded-2xl bg-white dark:bg-darkTheme/80 border border-gray-200 dark:border-white/10 hover:scale-105 transition"
                >
                  <div className="mx-auto mb-4 w-fit p-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">
                    {feature.text}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-white/60">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Mission & Vision */}
          <motion.div variants={stagger} className="grid md:grid-cols-2 gap-8">
            {[MISSION, VISION].map((item, i) => {
              const Icon = Icons[item.icon];
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="p-10 rounded-3xl bg-white dark:bg-darkTheme/80 bg-gradient-to-br from-primary/5 via-white to-accent/5 dark:via-transparent border border-gray-200 dark:border-white/10 shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-full bg-primary/10 text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 dark:text-white/70">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
