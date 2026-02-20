'use client';

import { useEffect, useState, useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import { useTheme } from 'next-themes';

export const useHeroLogic = () => {
  const [mounted, setMounted] = useState(false);

  const { theme, resolvedTheme } = useTheme();
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const currentTheme = resolvedTheme || theme;
  const isDarkMode = currentTheme === 'dark';

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    mounted,
    isDarkMode,
    containerRef,
    y1,
    opacity,
  };
};
