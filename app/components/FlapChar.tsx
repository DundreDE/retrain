"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ0123456789:-.+()/";

export default function FlapChar({ char }: { char: string }) {
  const [current, setCurrent] = useState(" ");
  const moving = useRef(false);

  useEffect(() => {
    if (current === char) {
      moving.current = false;
      return;
    }

    if (!CHARS.includes(char)) {
      setCurrent(char);
      return;
    }

    const delay = moving.current ? 40 : Math.random() * 800;

    const timer = setTimeout(() => {
      moving.current = true;
      setCurrent((prev) => CHARS[(CHARS.indexOf(prev) + 1) % CHARS.length]);
    }, delay);
    return () => clearTimeout(timer);
  }, [current, char]);

  return (
    <span className="relative flex h-9 w-6 items-center justify-center rounded-sm bg-neutral-900 font-mono text-xl text-yellow-300 after:inset-x-0 after:top-1/2 after:h-px after:bg-black">
      {current === " " ? "\u00a0" : current}
    </span>
  );
}
