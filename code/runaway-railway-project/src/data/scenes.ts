export type ShowCue = {
  type: "audio" | "lighting" | "animation" | "effect";
  id: string;
  delay?: number;
};

export type Scene = {
  id: string;
  name: string;
  blockId: string;
  cues: ShowCue[];
};

export const SCENES: Scene[] = [
  {
    id: "lobby_scene",
    name: "Lobby",
    blockId: "LOBBY",
    cues: [
      { type: "audio", id: "lobby_ambience" },
      { type: "lighting", id: "lobby_lights" },
    ],
  },
  {
    id: "premiere_theater_scene",
    name: "Premiere Theater",
    blockId: "PREMIERE_THEATER_1",
    cues: [
      { type: "audio", id: "mickey_short_audio" },
      { type: "animation", id: "screen_projection" },
      { type: "lighting", id: "theater_lights_dim" },
    ],
  },
  {
    id: "tunnel_scene",
    name: "Tunnel Entry",
    blockId: "TUNNEL",
    cues: [
      { type: "audio", id: "tunnel_whoosh" },
      { type: "lighting", id: "tunnel_dim" },
      { type: "effect", id: "steam_burst", delay: 500 },
    ],
  },
  {
    id: "runnamuck_park_scene",
    name: "Runnamuck Park",
    blockId: "RUNNAMUCK_PARK",
    cues: [
      { type: "audio", id: "park_music" },
      { type: "animation", id: "goofy_animatronic" },
      { type: "lighting", id: "park_lights" },
    ],
  },
  {
    id: "carnival_scene",
    name: "Carnival Chaos",
    blockId: "CARNIVAL_CHAOS",
    cues: [
      { type: "audio", id: "carnival_music" },
      { type: "animation", id: "donald_animatronic" },
      { type: "lighting", id: "carnival_strobe" },
      { type: "effect", id: "confetti_cannon", delay: 1000 },
    ],
  },
  {
    id: "stampede_scene",
    name: "Stampede",
    blockId: "STAMPEDE",
    cues: [
      { type: "audio", id: "stampede_sounds" },
      { type: "effect", id: "rumble_platform" },
      { type: "lighting", id: "stampede_flash" },
    ],
  },
  {
    id: "factory_scene",
    name: "Folding Factory",
    blockId: "FOLDING_FACTORY",
    cues: [
      { type: "audio", id: "factory_machinery" },
      { type: "animation", id: "factory_gears" },
      { type: "lighting", id: "factory_industrial" },
    ],
  },
  {
    id: "tornado_scene",
    name: "Tornado",
    blockId: "TORNADO",
    cues: [
      { type: "audio", id: "tornado_wind" },
      { type: "effect", id: "wind_fans" },
      { type: "lighting", id: "lightning_flash" },
      { type: "animation", id: "spinning_debris" },
    ],
  },
  {
    id: "picnic_scene",
    name: "Perfect Picnic",
    blockId: "PERFECT_PICNIC",
    cues: [
      { type: "audio", id: "picnic_music" },
      { type: "animation", id: "minnie_animatronic" },
      { type: "lighting", id: "sunny_day" },
    ],
  },
  {
    id: "dance_scene",
    name: "Daisy's Dance Studio",
    blockId: "DAISY_DANCE",
    cues: [
      { type: "audio", id: "dance_music" },
      { type: "animation", id: "daisy_animatronic" },
      { type: "lighting", id: "dance_floor_lights" },
    ],
  },
  {
    id: "city_scene",
    name: "Big City",
    blockId: "BIG_CITY",
    cues: [
      { type: "audio", id: "city_ambience" },
      { type: "lighting", id: "city_lights" },
      { type: "animation", id: "building_projection" },
    ],
  },
];
