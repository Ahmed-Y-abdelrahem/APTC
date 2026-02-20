'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, Phone } from 'lucide-react';
import { assets } from '../../lib/data/imgs/constants.js';
import Button from '../ui/Button';
import useScroll from '../../hooks/useScroll.js';
import useToggle from '../../hooks/useToggle.js';

const MENU = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Why APTC', path: '/projects' },
  { name: 'Careers', path: '/careers' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const scrolled = useScroll(80);
  const mobile = useToggle(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []); // لتجنب Hydration Error

  const isDark = mounted && theme === 'dark';


  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav
        className={clsx(
          'fixed top-0 left-0 w-full z-50 transition-all duration-300 mb-10',
          scrolled
            ? 'bg-white/90 dark:bg-darkTheme/90 shadow-lg backdrop-blur'
            : 'bg-white/70 dark:bg-darkTheme/70 backdrop-blur',
          'border-b border-black/5 dark:border-white/10'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center">
          {/* LOGO */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src={assets.aptc_logo}
              alt="APTC Logo"
              width={90}
              height={40}
              className="w-[70px] h-auto"
              priority
            />
          </Link>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex flex-1 justify-center items-center gap-8">
            {MENU.map(item => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={clsx(
                    'relative font-medium transition-colors px-2 py-1',
                    pathname === item.path
                      ? 'text-primary'
                      : 'text-gray-800 dark:text-gray-200 hover:text-accent'
                  )}
                >
                  {item.name}
                  {pathname === item.path && (
                    <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* ACTIONS */}
          <div className="flex items-center gap-3 ml-auto">
            {/* CONTACT */}
            <div className="hidden lg:block">
              <Link href="/contact">
                <Button variant="primary" size="sm" className="gap-2">
                  Contact
                </Button>
              </Link>
            </div>

            {/* THEME TOGGLE */}
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="p-2 rounded-full bg-black/5 dark:bg-white/10 hover:scale-110 transition"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            {/* MOBILE MENU BTN */}
            <button
              onClick={mobile.openOn}
              className="lg:hidden p-2"
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* ===== MOBILE MENU ===== */}
      <div
        className={clsx(
          'fixed top-0 right-0 h-screen w-[75%] max-w-sm z-50 lg:hidden',
          'bg-white dark:bg-darkTheme shadow-2xl transition-transform duration-300',
          mobile.open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="p-6 flex justify-between items-center border-b border-black/10 dark:border-white/10">
          <span className="font-semibold text-lg">Menu</span>
          <button onClick={mobile.close} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <ul className="flex flex-col gap-4 px-6 mt-8">
          {MENU.map(item => (
            <li key={item.path}>
              <Link
                href={item.path}
                onClick={mobile.close}
                className={clsx(
                  'block py-3 text-lg transition-colors',
                  pathname === item.path
                    ? 'text-primary font-semibold'
                    : 'text-gray-700 dark:text-gray-300 hover:text-accent'
                )}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="px-6 mt-10">
          <Link href="/contact" onClick={mobile.close}>
            <Button variant="primary" size="md" className="w-full gap-2">
              <Phone className="w-4 h-4" />
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
