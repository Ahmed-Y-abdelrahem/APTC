'use client';
import { motion } from 'framer-motion';
import { fadeUp, stagger, scaleIn } from '../../../../../components/sections/home/hero.animations.js';
import { useDarkMode } from '../../../../../hooks/useDarkMode.js';
import { ADVANTAGES } from '../../../../../lib/data/home/hero.data.js';

const WhyChooseUsSection = () => {
  const { isDarkMode } = useDarkMode();
  const advantages = ADVANTAGES;

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 bg-accent/10 dark:bg-accent/5 backdrop-blur-sm">
      <div className="relative z-10 container-custom max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center"
        >
          <motion.div variants={fadeUp} className="inline-block mb-6">
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/30">
              <span className="text-sm font-semibold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Why APTC
              </span>
            </div>
          </motion.div>

          <motion.h2 
            variants={fadeUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900 dark:text-white"
          >
            The <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              APTC Advantage
            </span>
          </motion.h2>

          <motion.p 
            variants={fadeUp}
            className="text-lg md:text-xl max-w-3xl mx-auto mb-16 text-gray-700 dark:text-white/80"
          >
            Our commitment to excellence and industry-leading expertise sets us apart 
            in delivering superior engineering solutions that drive success.
          </motion.p>

          {/* Advantage Cards */}
          <motion.div 
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            {advantages.map((item, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="group"
              >
                <div className={`
                  relative h-full p-8 rounded-3xl
                  backdrop-blur-sm border
                  transition-all duration-500
                  hover:scale-105
                  bg-white border-gray-200 shadow-lg hover:shadow-xl hover:border-primary/20
                  dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 dark:hover:border-white/20
                `}>
                  <div className="text-5xl mb-6">{item.icon}</div>
                  <h3 className={`text-2xl font-bold mb-4 text-gray-900 dark:text-white`}>
                    {item.title}
                  </h3>
                  <p className={`leading-relaxed mb-6 text-gray-600 dark:text-white/70`}>
                    {item.description}
                  </p>
                  
                  {/* Points */}
                  <div className="space-y-3">
                    {item.points.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full bg-primary`} />
                        <span className={`text-sm text-gray-700 dark:text-white/80`}>
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            variants={fadeUp}
            className="pt-12 border-t border-white/10"
          >
            <p className={`text-sm mb-8 text-gray-600 dark:text-white/60`}>
              Trusted by leading organizations across GCC
            </p>
            <div className={`flex flex-wrap justify-center gap-8 md:gap-12 opacity-80`}>
              {[
                { icon: '⚡', label: 'Energy' },
                { icon: '🏭', label: 'Industrial' },
                { icon: '🔧', label: 'Maintenance' },
                { icon: '⚙️', label: 'Manufacturing' },
                { icon: '🏗️', label: 'Construction' },
                { icon: '🌐', label: 'Infrastructure' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="group flex flex-col items-center"
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <span className={`text-xs font-medium text-gray-600 dark:text-white/60`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;