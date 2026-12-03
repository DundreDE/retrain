import stations from "@/lib/stations.json";

export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (q.length < 2) return Response.json([]);

  const results = stations
    .filter((s) => s.name.toLowerCase().includes(q))
    .slice(0, 8)
    .map(({ id, name }) => ({ id, name }));
  return Response.json(results);
}
