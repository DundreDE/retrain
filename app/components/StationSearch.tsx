"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Result = { id: string; name: string };

export default function StationSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/stations?q=${encodeURIComponent(query)}`);
      if (res.ok) setResults(await res.json());
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="mx-auto  max-w-3xl p-4 font-mono">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search stations..."
        className="w-full border border-yellow-300 bg-transparent p-2 text-yellow-300 outline-none placeholder:text-yellow-300/50"
      />
      <ul>
        {results.map((s) => (
          <li key={s.id}>
            <button
              onClick={() => {
                setQuery("");
                setResults([]);
                router.push(`/station/${s.id}`);
              }}
              className="w-full p-2 text-left hover:bg-yellow-300 hover:text-blue-950"
            >
              {s.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
