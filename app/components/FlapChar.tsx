"use client";

import { useEffect, useState } from "react";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ0123456789:-.+()/";
const STEP_MS = 30;
const START_SPREAD = 1200;
const MAX_STEPS = 12;

function Half({
  char,
  half,
  className = "",
}: {
  char: string;
  half: "top" | "bottom";
  className?: string;
}) {
  const top = half === "top";
  return (
    <span
      className={`absolute inset-x-0 overflow-hidden bg-neutral-900 [backface-visibility:hidden] ${
        top
          ? "top-0 h-1/2 origin-bottom rounded-t-sm"
          : "bottom-0 h-1/2 origin-top rounded-b-sm"
      } ${className}`}
    >
      <span
        className={`absolute inset-x-0 flex h-9 items-center justify-center ${
          top ? "top-0" : "bottom-0"
        }`}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    </span>
  );
}

export default function FlapChar({ char }: { char: string }) {
  const [current, setCurrent] = useState(" ");
  const [next, setNext] = useState<string | null>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    setGo(false);
    const timer = setTimeout(() => setGo(true), Math.random() * START_SPREAD);
    return () => clearTimeout(timer);
  }, [char]);

  useEffect(() => {
    if (!go) return;

    if (next !== null) {
      const timer = setTimeout(() => {
        setCurrent(next);
        setNext(null);
      }, STEP_MS);
      return () => clearTimeout(timer);
    }

    if (current === char) return;

    if (!CHARS.includes(char)) {
      setCurrent(char);
      return;
    }

    const len = CHARS.length;
    const from = CHARS.indexOf(current);
    const target = CHARS.indexOf(char);
    const distance = (target - from + len) % len;

    if (distance > MAX_STEPS) {
      setCurrent(CHARS[(target - MAX_STEPS + len) % len]);
      return;
    }

    setNext(CHARS[(from + 1) % len]);
    // setCurrent((prev) => CHARS[(CHARS.indexOf(prev) + 1) % CHARS.length]);
  }, [go, current, next, char]);

  return (
    <span
      className="relative block h-9 w-6 font-mono text-xl text-yellow-300 [perspective:150px] after:absolute after:inset-x-0 after:top-1/2 after:z-10 after:h-px after:bg-black"
      style={{ "--step": `${STEP_MS}ms` } as React.CSSProperties}
    >
      <Half char={next ?? current} half="top" />
      <Half char={current} half="bottom" />

      {next !== null && (
        <>
          <Half
            key={`t-${current}`}
            char={current}
            half="top"
            className="flap-top"
          />
          <Half
            key={`b-${current}`}
            char={next}
            half="bottom"
            className="flap-bottom"
          />
        </>
      )}
    </span>
  );
}
