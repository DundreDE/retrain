import type { BoardDeparture } from "@/lib/openboards";

export default function DepartureDetail({
  d,
  onClose,
}: {
  d: BoardDeparture;
  onClose: () => void;
}) {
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
          <ul className="mt-2">
            {d.via.map((v, i) => (
              <li key={i} className={v.cancelled ? "line-through" : ""}>
                {v.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
