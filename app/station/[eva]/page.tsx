import Board from "@/app/components/Board";
import FavoriteBar from "@/app/components/FavoriteBar";
import StationSearch from "@/app/components/StationSearch";
import stations from "@/lib/stations.json";

export default async function StationPage({
  params,
}: {
  params: Promise<{ eva: string }>;
}) {
  const { eva } = await params;
  const name =
    (stations as { id: string; name: string }[]).find((s) => s.id === eva)
      ?.name ?? eva;

  return (
    <main className="min-h-screen bg-blue-950 text-yellow-300">
      <div className="mx-auto max-w-5xl px-4">
        <StationSearch />
        <FavoriteBar eva={eva} name={name} />
        <Board eva={eva} />
      </div>
    </main>
  );
}
