import { fit } from "@/lib/flap";
import FlapChar from "./FlapChar";

export default function FlapText({
  text,
  length,
  className = "",
}: {
  text?: string;
  length: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`}>
      {fit(text, length)
        .split("")
        .map((char, i) => (
          <FlapChar key={i} char={char} />
        ))}
    </span>
  );
}
