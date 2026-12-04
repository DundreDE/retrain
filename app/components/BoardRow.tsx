import type { BoardDeparture } from "@/lib/openboards";
import FlapText from "./FlapText";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function BoardRow({
  d,
  onClick,
}: {
  d: BoardDeparture;
  onClick: () => void;
}) {
  const info = d.cancelled ? "OFF" : d.delayMin > 0 ? `+${d.delayMin}` : "";

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full cursor-pointer gap-4 text-left hover: bg-white/10"
    >
      <FlapText text={formatTime(d.actual)} length={5} />
      <FlapText text={d.line} length={8} />
      <FlapText text={d.destination} length={18} />
      <FlapText text={info} length={5} />
    </button>
  );
}
