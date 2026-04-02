'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import { SERVICES } from '../../../../../lib/data/services/data.js';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';

const ServicesOverview = () => {
  const { isDarkMode } = useDarkMode();
  const services = SERVICES(isDarkMode);

  return (
    <section className="py-32 px-4 bg-primary/15 dark:bg-primary/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        {services.map((item, i) => {
          const Icon = item.icon;

          // 3D Motion Values
          const x = useMotionValue(0);
          const y = useMotionValue(0);

          const rotateX = useTransform(y, [-100, 100], [12, -12]);
          const rotateY = useTransform(x, [-100, 100], [-12, 12]);

          const handleMouseMove = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const posX = e.clientX - rect.left;
            const posY = e.clientY - rect.top;

            const midX = rect.width / 2;
            const midY = rect.height / 2;

            x.set(posX - midX);
            y.set(posY - midY);
          };

          const handleMouseLeave = () => {
            x.set(0);
            y.set(0);
          };

          return (
            <motion.div
              key={i}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="group relative h-[320px] rounded-3xl overflow-hidden cursor-pointer [transform-style:preserve-3d]"
            >

              {/* Background Image */}
              <motion.div
                style={{
                  transform: 'translateZ(-20px)',
                }}
                className="absolute inset-0"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover scale-110 group-hover:scale-125 transition duration-700"
                />
              </motion.div>

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-500" />

              {/* Gradient Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br ${item.gradient}`} />

              {/* Light Reflection */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 via-transparent to-transparent" />
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-white/30 transition" />

              {/* Content */}
              <motion.div
                style={{ transform: 'translateZ(40px)' }}
                className="relative z-10 p-6 h-full flex flex-col justify-end text-white"
              >

                {/* Icon */}
                <div className={`mb-4 w-14 h-14 flex items-center justify-center rounded-2xl backdrop-blur-md border border-white/10 
                  ${item.iconBg} group-hover:scale-110 group-hover:rotate-6 transition`}>
                  <Icon className={`w-6 h-6 ${item.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-xl mb-1 tracking-wide">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/70 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500">
                  {item.description}
                </p>

                {/* Accent Line */}
                <div className="mt-4 h-[2px] w-0 bg-gradient-to-r from-primary to-accent group-hover:w-20 transition-all duration-500" />

              </motion.div>

              {/* Floating Glow */}
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/10 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />

            </motion.div>
          );
        })}

      </div>
    </section>
  );
};

export default ServicesOverview;