export type StopPlace = {
  evaNumber: string;
  localizedNames?: { language: string; name: string }[];
};

export type Departure = {
  departureId: string;
  journeyId: string;
  time: string;
  timeSchedule: string;
  cancelled?: boolean;
  platform?: { name: string };
  platformSchedule?: { name: string };
  transport?: {
    category?: string;
    journeyNumber?: number;
    line?: { name?: string };
    via?: { evaNumber: string; cancelled?: boolean; additional?: boolean }[];
  };
  journeyInfo?: {
    destination?: { evaNumber: string };
    differingDestination?: { evaNumber: string };
    origin?: { evaNumber: string };
  };
};

export type DeparturesResponse = {
  departures?: Departure[];
  stopPlaces?: StopPlace[];
};

export type BoardDeparture = {
  id: string;
  line: string;
  destination?: string;
  planned: string;
  actual: string;
  delayMin: number;
  platform?: string;
  platformChanged: boolean;
  cancelled: boolean;
  origin?: string;
  via: { name?: string; cancelled: boolean }[];
  plannedPlatform?: string;
};
