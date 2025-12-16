// file can be used for vehicle-specific config
export type VehicleConfig = {
  id: string;
  name: string;
  color?: string;
  speed?: number;
};

export const VEHICLE_CONFIGS: VehicleConfig[] = [
  { id: "V1", name: "Engine Car 1", color: "#3b82f6", speed: 1.0 },
  { id: "V2", name: "Engine Car 2", color: "#8b5cf6", speed: 1.0 },
  { id: "V3", name: "Engine Car 3", color: "#ec4899", speed: 1.0 },
  { id: "V4", name: "Engine Car 4", color: "#f59e0b", speed: 1.0 },
];
