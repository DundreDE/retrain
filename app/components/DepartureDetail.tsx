import type { BoardDeparture } from "@/lib/openboards";

export default function DepartureDetail({
  d,
  onClose,
}: {
  d: BoardDeparture;
  onClose: () => void;
}) {
  const MAX_VIA = 20;
  const hidden = d.via.length - MAX_VIA;
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded border border-yellow-300 bg-blue-950 p-4 font-mono text-yellow-300"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl">
          {d.line} to {d.destination}
        </h2>
        {d.origin && <p>From: {d.origin}</p>}
        <p>
          Departure:{" "}
          {new Date(d.planned).toLocaleTimeString("de-DE", {
            hour: "2-digit",
            minute: "2-digit",
          })}
          {d.delayMin > 0 && (
            <span className="text-red-400"> (+{d.delayMin})</span>
          )}
        </p>
        <p>
          Platform: {d.platform}
          {d.platformChanged && (
            <span className="text-red-400">
              {" "}
              (planned: {d.plannedPlatform})
            </span>
          )}
        </p>
        {d.cancelled && <p className="text-red-400">Cancelled</p>}
        {d.via.length > 0 && (
          <ol className="mt-4 border-l-2 border-yellow-300 pl-5">
            <li className="relative pb-3 font-bold">
              <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-yellow-300" />
              Here
            </li>
            {d.via.slice(0, MAX_VIA).map((v, i) => (
              <li
                key={i}
                className={`relative pb-3 ${v.cancelled ? "line-through opacity-60" : ""}`}
              >
                <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-yellow-300 bg-blue-950" />

                {v.name}
              </li>
            ))}
            {hidden > 0 && (
              <li className="relative font-bold">
                <span className="absolute -left-[1.6rem] top-1.5 h-2.5 rounded-full border-2 border-yellow-300 bg-blue-950" />
                ... {hidden} more stops
              </li>
            )}
            <li className="relative font-bold">
              <span className="absolute -left-[1.6rem] top-1.5 h-2.5 rounded-full bg-yellow-300" />
              {d.destination}
            </li>
          </ol>
        )}
      </div>
    </div>
  );
}
