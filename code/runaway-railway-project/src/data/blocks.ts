import { Block } from "../engine/BlockSystem";

export type BlockLayout = {
  id: string;
  name: string;
  capacity: number;
  x: number;
  y: number;
  width: number;
  height: number;
};

// Coordinates mapped from the actual layout image, scaled to fit canvas
export const BLOCK_LAYOUTS: BlockLayout[] = [
  { id: "LOAD", name: "Load", capacity: 4, x: 767, y: 200, width: 60, height: 125 },
  { id: "RUNNAMUCK_PARK", name: "Runnamuck Park", capacity: 4, x: 775, y: 80, width: 100, height: 100 },
  { id: "TUNNEL", name: "Tunnel", capacity: 4, x: 720, y: 150, width: 50, height: 120 },
  { id: "STAMPEDE", name: "Stampede", capacity: 4, x: 560, y: 200, width: 125, height: 110 },
  { id: "CARNIVAL_CHAOS", name: "Carnival Chaos", capacity: 4, x: 520, y: 80, width: 180, height: 100 },
  { id: "TORNADO", name: "Tornado", capacity: 4, x: 390, y: 80, width: 120, height: 80 },
  { id: "OVER_THE_FALLS_A", name: "Over the Falls A", capacity: 1, x: 210, y: 82, width: 100, height: 45 },
  { id: "OVER_THE_FALLS_B", name: "Over the Falls B", capacity: 1, x: 210, y: 139, width: 100, height: 45 },
  { id: "OVER_THE_FALLS_C", name: "Over the Falls C", capacity: 1, x: 210, y: 195, width: 100, height: 45 },
  { id: "OVER_THE_FALLS_D", name: "Over the Falls D", capacity: 1, x: 210, y: 250, width: 100, height: 45 },
  { id: "SEWER", name: "Sewer", capacity: 4, x: 225, y: 310, width: 100, height: 40 },
  { id: "BIG_CITY", name: "Big City", capacity: 4, x: 170, y: 350, width: 100, height: 160 },
  { id: "DAISY_DANCE", name: "Daisy's Dance Studio", capacity: 4, x: 265, y: 375, width: 100, height: 150 },
  { id: "BACK_ALLEY", name: "Back Alley", capacity: 4, x: 340, y: 315, width: 90, height: 60 },
  { id: "FOLDING_FACTORY", name: "Folding Factory", capacity: 4, x: 400, y: 180, width: 120, height: 150 },
  { id: "PERFECT_PICNIC", name: "Perfect Picnic", capacity: 4, x: 410, y: 390, width: 140, height: 120 },
  { id: "UNLOAD", name: "Unload", capacity: 4, x: 570, y: 420, width: 180, height: 90 },
  { id: "RUNNAMUCK_RAILROAD", name: "Runnamuck Railroad Train Barn", capacity: 4, x: 768, y: 340, width: 55, height: 95 }
]


export function createRunawayRailwayBlocks(): Block[] {
  return BLOCK_LAYOUTS.map((layout) => {
    const block = new Block(layout.id, layout.capacity, false);
    return block;
  });
}


// Lobby and Premiere Theater are queue/preshow experiences, not vehicle blocks
// Four vehicles travel together as a train (for the most part) through the ride
export const VEHICLE_PATHS = [
  [
    "LOAD",
    "RUNNAMUCK_PARK",
    "TUNNEL",
    "STAMPEDE",
    "CARNIVAL_CHAOS",
    "TORNADO",
    "OVER_THE_FALLS_A",
    "SEWER",
    "BIG_CITY",
    "DAISY_DANCE",
    "BACK_ALLEY",
    "FOLDING_FACTORY",
    "PERFECT_PICNIC",
    "UNLOAD",
    "RUNNAMUCK_RAILROAD"
  ],
  [
    "LOAD",
    "RUNNAMUCK_PARK",
    "TUNNEL",
    "STAMPEDE",
    "CARNIVAL_CHAOS",
    "TORNADO",
    "OVER_THE_FALLS_B",
    "SEWER",
    "BIG_CITY",
    "DAISY_DANCE",
    "BACK_ALLEY",
    "FOLDING_FACTORY",
    "PERFECT_PICNIC",
    "UNLOAD",
    "RUNNAMUCK_RAILROAD"
  ],
  [
    "LOAD",
    "RUNNAMUCK_PARK",
    "TUNNEL",
    "STAMPEDE",
    "CARNIVAL_CHAOS",
    "TORNADO",
    "OVER_THE_FALLS_C",
    "SEWER",
    "BIG_CITY",
    "DAISY_DANCE",
    "BACK_ALLEY",
    "FOLDING_FACTORY",
    "PERFECT_PICNIC",
    "UNLOAD",
    "RUNNAMUCK_RAILROAD"
  ],
  [
    "LOAD",
    "RUNNAMUCK_PARK",
    "TUNNEL",
    "STAMPEDE",
    "CARNIVAL_CHAOS",
    "TORNADO",
    "OVER_THE_FALLS_D",
    "SEWER",
    "BIG_CITY",
    "DAISY_DANCE",
    "BACK_ALLEY",
    "FOLDING_FACTORY",
    "PERFECT_PICNIC",
    "UNLOAD",
    "RUNNAMUCK_RAILROAD"
  ]
]