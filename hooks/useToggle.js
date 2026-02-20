'use client';
import { useState } from 'react';

export default function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);

  return {
    open,
    toggle: () => setOpen(v => !v),
    openOn: () => setOpen(true),
    close: () => setOpen(false),
  };
}
