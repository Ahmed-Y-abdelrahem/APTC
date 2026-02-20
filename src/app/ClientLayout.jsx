'use client';

import { useTheme } from 'next-themes';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import CustomCursor from '../../components/ui/CustomCursor';

export default function ClientLayout({ children }) {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <AnimatedBackground />
      <CustomCursor />

      {/* NAVBAR */}
      <Navbar
        isDarkMode={theme === 'dark'}
        setDarkMode={() =>
          setTheme(theme === 'dark' ? 'light' : 'dark')
        }
      />

      {/* PAGE CONTENT */}
      <main className="min-h-screen relative z-10">{children}</main>
      <Footer />
    </>
  );
}
