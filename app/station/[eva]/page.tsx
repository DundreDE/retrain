import Board from "@/app/components/Board";
import StationSearch from "@/app/components/StationSearch";

export default async function StationPage({
  params,
}: {
  params: Promise<{ eva: string }>;
}) {
  const { eva } = await params;

  return (
    <main className="min-h-screen bg-blue-950 text-yellow-300">
      <StationSearch />
      <Board eva={eva} />
    </main>
  );
}
