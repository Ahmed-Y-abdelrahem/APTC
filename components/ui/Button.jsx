'use client';

import clsx from 'clsx';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const base =
    `
    relative inline-flex items-center justify-center
    font-outfit font-semibold
    rounded-xl
    transition-all duration-300 ease-out
    focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60
    active:translate-y-[2px]
    disabled:opacity-50 disabled:pointer-events-none
    `;

  const variants = {
    /* ===== PRIMARY (Main CTA) ===== */
    primary: `
      text-white
      bg-gradient-to-br from-primary to-accent
      shadow-[0_10px_25px_rgba(0,97,152,0.35)]
      hover:shadow-[0_18px_40px_rgba(215,35,38,0.45)]
      hover:-translate-y-[1px]
      before:absolute before:inset-0
      before:rounded-xl
      before:bg-white/20
      before:opacity-0 hover:before:opacity-100
      before:transition
    `,

    /* ===== SECONDARY ===== */
    secondary: `
      bg-white dark:bg-darkHover
      text-primary dark:text-white
      border border-primary/20 dark:border-accent/20
      shadow-[0_8px_20px_rgba(0,0,0,0.08)]
      hover:-translate-y-[1px]
      hover:shadow-[0_14px_30px_rgba(0,0,0,0.12)]
    `,

    /* ===== OUTLINE ===== */
    outline: `
      bg-transparent
      text-primary dark:text-white
      border border-primary/40
      hover:bg-primary hover:text-white
      hover:shadow-[0_10px_25px_rgba(0,97,152,0.35)]
      hover:-translate-y-[1px]
    `,

    /* ===== GHOST ===== */
    ghost: `
      bg-transparent
      text-primary dark:text-white
      hover:bg-primary/10 dark:hover:bg-white/10
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
