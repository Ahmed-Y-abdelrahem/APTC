'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export const useDarkMode = () => {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Check if theme is system
    if (theme === 'system') {
      setIsDarkMode(systemTheme === 'dark');
    } else {
      setIsDarkMode(theme === 'dark');
    }
  }, [theme, systemTheme, mounted]);

  return {
    mounted,
    isDarkMode,
    theme,
    systemTheme,
  };
};

export default useDarkMode;