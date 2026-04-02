'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';

const ServiceCard = ({ item }) => {
  const Icon = item.icon;

  // ✅ لازم يكونوا فوق بدون أي شرط
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  // ✅ functions عادي
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // ✅ مفيش return بدري هنا
  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      className="group relative h-[320px] rounded-3xl overflow-hidden"
    >

      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">

        <div className={`mb-4 w-12 h-12 flex items-center justify-center rounded-xl ${item.iconBg}`}>
          <Icon className={`w-5 h-5 ${item.iconColor}`} />
        </div>

        <h3 className="font-bold text-lg">{item.title}</h3>

        <p className="text-sm opacity-0 group-hover:opacity-100 transition">
          {item.description}
        </p>

      </div>
    </motion.div>
  );
};

export default ServiceCard;