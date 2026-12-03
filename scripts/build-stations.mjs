import { readStations } from "db-stations";
import { mkdirSync, writeFileSync } from "node:fs";

const stations = [];
for await (const s of readStations()) {
  stations.push({ id: s.id, name: s.name, weight: s.weight ?? 0 });
}
stations.sort((a, b) => b.weight - a.weight);

mkdirSync("lib", { recursive: true });
writeFileSync("lib/stations.json", JSON.stringify(stations));
console.log(`${stations.length} Trainstations written`);
