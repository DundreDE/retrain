"use client";

import type { BoardDeparture } from "@/lib/openboards";
import { useEffect, useState } from "react";
import BoardRow from "./BoardRow";
import DepartureDetail from "./DepartureDetail";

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
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = departures.find((d) => d.id === selectedId);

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
    <>
      <div className="font-mono text-[min(1.25rem,calc((100vw-2rem)/26))] md:text-[min(1.25rem,calc((100vw-rem)/50))]">
        {error && <p className="text-red-400">No connection to the DB</p>}
        <div>
          {[...departures]
            .sort((a, b) => a.actual.localeCompare(b.actual))
            .slice(0, ROWS)
            .map((d, i) => (
              <BoardRow key={i} d={d} onClick={() => setSelectedId(d.id)} />
            ))}
        </div>
      </div>

      {selected && (
        <DepartureDetail d={selected} onClose={() => setSelectedId(null)} />
      )}
    </>
  );
}
