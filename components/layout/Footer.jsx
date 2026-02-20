'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Twitter, ArrowUp } from 'lucide-react';

import { assets } from '../../lib/data/imgs/constants.js';
import useScroll from '../../hooks/useScroll';

const QUICK_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Why APTC', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

const SERVICES = [
  'Electrical Testing',
  'Commissioning',
  'Relay Testing',
  'Cable Testing',
  'Power Quality',
  'Maintenance',
];

export default function Footer() {
  return (
    <>
      {/* FOOTER */}
      <footer className="relative  bg-white/70 dark:bg-darkTheme/80 backdrop-blur-xl border-t border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="space-y-5">
            <Image
              src={assets.aptc_logo}
              alt="APTC Logo"
              width={120}
              height={60}
            />

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Leading engineering, testing, and commissioning solutions provider
              in Saudi Arabia and the GCC region.
            </p>

            <div className="flex gap-3">
              <SocialIcon href="#" icon={<Linkedin size={18} />} />
              <SocialIcon href="#" icon={<Twitter size={18} />} />
            </div>
          </div>

          {/* QUICK LINKS */}
          <FooterLinks title="Quick Links" links={QUICK_LINKS} />

          {/* SERVICES */}
          <FooterList title="Services" items={SERVICES} />

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>Dammam, Saudi Arabia</li>
              <li>+966 12 345 6789</li>
              <li>info@aptc.com.sa</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-black/5 dark:border-white/10 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center text-sm text-gray-500 dark:text-gray-400">
            <p>© {new Date().getFullYear()} APTC. All rights reserved.</p>
            <p>Engineered with precision ⚙️</p>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <BackToTop />
    </>
  );
}

/* ================= HELPERS ================= */

function SocialIcon({ href, icon }) {
  return (
    <Link
      href={href}
      className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 hover:bg-primary/20 flex items-center justify-center transition"
      aria-label="Social Link"
    >
      {icon}
    </Link>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <h4 className="font-semibold text-lg mb-5">{title}</h4>
      <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
        {items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold text-lg mb-5">{title}</h4>
      <ul className="space-y-3 text-sm">
        {links.map(link => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="text-gray-600 dark:text-gray-400 hover:text-primary transition"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ================= BACK TO TOP ================= */

function BackToTop() {
  const show = useScroll(300);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-primary/90 hover:bg-primary text-white flex items-center justify-center shadow-lg transition-all"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
