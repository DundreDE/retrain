"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Fav = { id: string; name: string };

const KEY = "favorite-stations";
const MAX = 8;

export default function FavoriteBar({
  eva,
  name,
}: {
  eva: string;
  name: string;
}) {
  const [favs, setFavs] = useState<Fav[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFavs(JSON.parse(raw));
    } catch {}
  }, []);

  const isFav = favs.some((f) => f.id === eva);

  function toggle() {
    const next = isFav
      ? favs.filter((f) => f.id !== eva)
      : [...favs, { id: eva, name }].slice(-MAX);
    setFavs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }

  return (
    <div className=" pt-2 font-mono">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl tracking-wide text-yellow-300 sm:text-3xl">
          {name}
        </h1>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={isFav}
          aria-label={isFav ? "Favorite dismissed" : "Save as an Favorite"}
          className={`cursor-pointer rounded text-2xl px-2 py-1 leading-none transition hover:scale-110 hover:bg-white/10 ${
            isFav
              ? "text-yellow-300"
              : "text-yellow-300/40 hover:text-yellow-300"
          }`}
        >
          {isFav ? "★" : "☆"}
        </button>
      </div>

      {favs.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-yellow-300/50">
            Favorites:
          </span>
          {favs.map((f) => (
            <Link
              key={f.id}
              href={`/station/${f.id}`}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                f.id === eva
                  ? "border-yellow-300 bg-yellow-300 text-blue-950"
                  : "border-yellow-300/40 text-yellow-300 hover:border-yellow-300 hover:bg-yellow-300/10"
              }`}
            >
              {f.name}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-4 border-b border-yellow-300/20" />
    </div>
  );
}
