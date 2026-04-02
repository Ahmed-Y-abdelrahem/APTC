'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../../components/sections/home/hero.animations.js';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';
import { SERVICES } from '../../../../../lib/data/home/hero.data.js';
import { Icons } from '../../../../../lib/data/home/icons.js';
import { ArrowRight } from 'lucide-react';

const ServicesSection = () => {
  const { isDarkMode } = useDarkMode();
  const services = SERVICES(isDarkMode);

  return (
    <section className="relative py-20 md:py-32 px-4 bg-primary/30 dark:bg-darkTheme/35">
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div variants={fadeUp} className="inline-block mb-6">
               <div className="px-6 py-3 rounded-full backdrop-blur-md dark:bg-darkTheme/100 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  ِOur Expertise
                </span>
              </div>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
            >
              Comprehensive{' '}
              <span className="bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
                Engineering
              </span>
              <br />
              Services
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl max-w-3xl mx-auto text-gray-700 dark:text-white/80"
            >
              Delivering precision-engineered solutions tailored to industrial
              and infrastructure projects across multiple sectors.
            </motion.p>
          </div>

          {/* Services Grid */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => {
              const Icon = Icons[service.icon];

              return (
                <motion.div key={index} variants={fadeUp} className="group relative">
  <div
    className={`
      relative h-full p-8 rounded-3xl overflow-hidden
      backdrop-blur-sm border transition-all duration-500
      before:absolute before:inset-0
      before:bg-gradient-to-br ${service.gradient}
      before:opacity-0 group-hover:before:opacity-100
      bg-white dark:bg-darkTheme/80 border-gray-200 shadow-lg
      group-hover:border-primary/30 group-hover:shadow-2xl
      dark:border-white/10 dark:group-hover:border-white/20
      transform group-hover:-translate-y-2
    `}
  >

    {/* 🔥 Glow Effect */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
    bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-xl" />

    {/* ✨ Light Sweep Effect */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
      <div className="absolute -inset-[100%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent 
      group-hover:translate-x-full transition duration-1000" />
    </div>

    <div className="relative z-10">

      {/* Icon */}
      <div
        className={`
          relative mb-8 p-5 rounded-2xl w-20 h-20 mx-auto
          ${service.iconBg} ${service.iconColor}
          border border-gray-200 dark:border-white/20
          flex items-center justify-center
          transition-all duration-300
          group-hover:scale-110 group-hover:-translate-y-1 group-hover:rotate-3
          shadow-md group-hover:shadow-lg
        `}
      >
        <Icon className="w-8 h-8" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white">
        {service.title}
      </h3>

      <p className="text-sm leading-relaxed text-center text-gray-600 dark:text-white/70">
        {service.description}
      </p>

    </div>
  </div>
</motion.div>
              );
            })}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp} className="text-center mt-20">
            
            <Link href="/services">
  <button className="group px-10 py-6 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:scale-105">
    <span className="flex items-center justify-center gap-3">
      View All Services
      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
    </span>
  </button>
</Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
