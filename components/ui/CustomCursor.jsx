'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = e => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const down = () => setActive(true);
    const up = () => setActive(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);

  return (
    <div
      className={`
        custom-cursor fixed top-0 left-0 z-[9999]
        pointer-events-none
        w-5 h-5 rounded-full
        bg-primary/70
        transition-transform duration-150 ease-out
        ${active ? 'scale-150' : 'scale-100'}
      `}
      style={{
        transform: `translate(${pos.x - 10}px, ${pos.y - 10}px)`
      }}
    />
  );
}
