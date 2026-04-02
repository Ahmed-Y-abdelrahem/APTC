'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { INDUSTRIES } from '../../../../../lib/data/services/data.js';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';

const IndustriesSection = () => {
  const { isDarkMode } = useDarkMode();

  // ✅ استخدم الداتا من الملف الخارجي
  const industries = INDUSTRIES(isDarkMode);

  return (
    <section className="py-32 px-4 bg-primary/30 dark:bg-darkTheme/35">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {industries.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group relative h-[260px] rounded-3xl overflow-hidden cursor-pointer"
          >

            {/* ✅ Background Image */}
            <div className="absolute inset-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority={i === 0}
                className="object-cover scale-110 group-hover:scale-125 transition duration-700"
              />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition duration-500" />

            {/* Gradient */}
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br ${item.gradient}`}
            />

            {/* Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 blur-3xl" />
            </div>

            {/* Border */}
            <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-white/30 transition" />

            {/* Content */}
            <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">

              <h3 className="text-xl font-bold mb-1 tracking-wide">
                {item.title}
              </h3>

              <p className="text-sm text-white/70 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500">
                {item.description}
              </p>

              {/* Accent Line */}
              <div className="mt-4 h-[2px] w-0 bg-gradient-to-r from-primary to-accent group-hover:w-16 transition-all duration-500" />

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default IndustriesSection;