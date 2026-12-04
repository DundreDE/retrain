import type { BoardDeparture } from "@/lib/openboards";
import FlapText from "./FlapText";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function BoardRow({ d }: { d: BoardDeparture }) {
  const info = d.cancelled ? "OFF" : d.delayMin > 0 ? `+${d.delayMin}` : "";

  return (
    <div className="flex gap-4">
      <FlapText text={formatTime(d.actual)} length={5} />
      <FlapText text={d.line} length={8} />
      <FlapText text={d.destination} length={18} />
      <FlapText text={info} length={5} />
    </div>
  );
}
