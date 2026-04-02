'use client';

import { motion } from 'framer-motion';
import { fadeUp } from '../../../../../lib/data/home/animations.js';
import { Target, Eye } from 'lucide-react';

const data = [
  {
    title: 'Our Mission',
    desc: 'Deliver high-quality testing and commissioning solutions ensuring performance and reliability.',
    icon: Target,
  },
  {
    title: 'Our Vision',
    desc: 'To be the most trusted engineering partner in the GCC.',
    icon: Eye,
  },
];

const MissionVision = () => {
  return (
    <section className="py-32 px-4 bg-primary/30 dark:bg-darkTheme/35">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {data.map((item, i) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              className="group relative p-10 rounded-3xl 
              bg-gradient-to-br from-primary/5 via-white dark:via-darkTheme/80 to-accent/5
              bg-white dark:bg-darkTheme/80
              border border-gray-200 dark:border-white/10 
              shadow-xl transition-all duration-500
              hover:scale-[1.03] hover:shadow-2xl"
            >

              {/* 🔥 Glow Effect */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-xl" />

              {/* 🔥 Top Border Accent */}
             

              <div className="relative z-10">

                {/* Header (Icon + Title) */}
                <div className="flex items-center gap-4 mb-6">

                  {/* Icon */}
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl 
                  bg-primary/10 text-primary 
                  group-hover:scale-110 group-hover:rotate-3 
                  transition duration-300 shadow-md">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                </div>

                {/* Divider subtle */}
                <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-accent mb-4 opacity-70 group-hover:w-20 transition-all duration-300" />

                {/* Description */}
                <p className="text-gray-700 dark:text-white/70 leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
};

export default MissionVision;