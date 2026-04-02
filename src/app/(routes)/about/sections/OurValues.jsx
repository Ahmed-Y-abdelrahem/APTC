'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger, scaleIn } from '../../../../../lib/data/home/animations.js';
import {
  ShieldCheck,
  Star,
  Lightbulb,
  Shield,
  Users,
  CheckCircle,
} from 'lucide-react';

const VALUES = [
  {
    title: 'Integrity',
    desc: 'We operate with honesty and transparency.',
    icon: ShieldCheck,
  },
  {
    title: 'Excellence',
    desc: 'We deliver top-quality engineering.',
    icon: Star,
  },
  {
    title: 'Innovation',
    desc: 'We embrace modern solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Safety First',
    desc: 'Safety is our priority.',
    icon: Shield,
  },
  {
    title: 'Collaboration',
    desc: 'We work closely with clients.',
    icon: Users,
  },
  {
    title: 'Reliability',
    desc: 'We deliver consistent results.',
    icon: CheckCircle,
  },
];

const OurValues = () => {
  return (
    <section className="py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto text-center ">

        {/* Title */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          className="text-4xl md:text-5xl font-bold mb-16 text-gray-900 dark:text-white"
        >
          Our Values
        </motion.h2>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {VALUES.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                variants={scaleIn}
                className="group relative p-6 rounded-2xl bg-white dark:bg-darkTheme/80 border border-gray-200 dark:border-white/10 overflow-hidden hover:scale-105 transition duration-300"
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-2 group-hover:opacity-100 transition duration-300" />

                <div className="relative z-10">

                  {/* Icon */}
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold mb-2 text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-sm text-gray-600 dark:text-white/70">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default OurValues;