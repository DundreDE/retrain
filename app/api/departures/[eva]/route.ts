import type { DeparturesResponse } from "@/lib/openboards";

const URL =
  "https://apis.deutschebahn.com/db-api-marketplace/apis/open-boards/v1/departures";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ eva: string }> },
) {
  const { eva } = await params;
  const now = new Date();

  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "DB-Client-ID": process.env.DB_CLIENT_ID!,
      "DB-Api-Key": process.env.DB_API_KEY!,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      stopPlaceOrStation: { evaNumbers: [eva] },
      timeWindow: {
        timeStart: now.toISOString(),
        timeEnd: new Date(now.getTime() + 2 * 60 * 60_000).toISOString(),
      },
      languages: ["deu"],
      maxViaStops: 30,
      sortBy: "TIME",
    }),
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    return Response.json(
      { error: `DB ${res.status}`, body: await res.text() },
      { status: 502 },
    );
  }

  const data: DeparturesResponse = await res.json();

  const names = new Map<string, string | undefined>(
    (data.stopPlaces ?? []).map((s) => [
      s.evaNumber,
      s.localizedNames?.[0]?.name,
    ]),
  );

  const departures = (data.departures ?? []).map((d) => {
    const planned = new Date(d.timeSchedule);
    const actual = new Date(d.time);
    const destEva =
      d.journeyInfo?.differingDestination?.evaNumber ??
      d.journeyInfo?.destination?.evaNumber;
    const nameOf = (e?: string) => (e ? (names.get(e) ?? e) : undefined);

    return {
      id: `${d.journeyId}-${d.timeSchedule}`,
      line:
        d.transport?.line?.name ??
        `${d.transport?.category} ${d.transport?.journeyNumber}`,
      destination: (destEva && names.get(destEva)) ?? destEva,
      planned: d.timeSchedule,
      actual: d.time,
      delayMin: Math.round((actual.getTime() - planned.getTime()) / 60_000),
      platform: d.platform?.name,
      platformChanged: d.platform?.name !== d.platformSchedule?.name,
      cancelled: d.cancelled ?? false,
      origin: nameOf(d.journeyInfo?.origin?.evaNumber),
      via: (d.transport?.via ?? []).map((v) => ({
        name: nameOf(v.evaNumber),
        cancelled: v.cancelled ?? false,
      })),
      plannedPlatform: d.platformSchedule?.name,
    };
  });

  return Response.json(departures);
}
