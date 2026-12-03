"use client";

import type { BoardDeparture } from "@/lib/openboards";
import { useEffect, useState } from "react";

const ROWS = 15;

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Board({ eva }: { eva: string }) {
  const [departures, setDepartures] = useState<BoardDeparture[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/departures/${eva}`);
        if (!res.ok) throw new Error();
        setDepartures(await res.json());
        setError(false);
      } catch {
        setError(true);
      }
    }

    load();
    const timer = setInterval(load, 30_000);
    return () => clearInterval(timer);
  }, [eva]);

  return (
    <div className="mx-auto max-w-3xl p-4 font-mono">
      {error && <p className="text-red-400">No connection to the DB</p>}
      <ul>
        {departures.slice(0, ROWS).map((d) => (
          <li
            key={d.id}
            className="grid grid-cols-[4rem_6rem_1fr_6rem_4rem] gap-4"
          >
            <span>{formatTime(d.actual)}</span>
            <span>{d.line}</span>
            <span className="text-left">{d.destination}</span>
            <span>Pl. {d.platform}</span>
            <span className="text-right">
              {d.cancelled
                ? "train is canceled"
                : d.delayMin > 0
                  ? `+${d.delayMin}`
                  : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
