// src/engine/types.ts

export const VehicleState = {
  IDLE: "IDLE",
  LOADING: "LOADING",
  DISPATCHING: "DISPATCHING",
  NAVIGATING: "NAVIGATING",
  STOPPED: "STOPPED",
  EMERGENCY_STOP: "EMERGENCY_STOP",
  UNLOADING: "UNLOADING"
} as const

export type VehicleState = typeof VehicleState[keyof typeof VehicleState]

export type RideEvent =
  | { type: "VEHICLE_BLOCK_ENTER"; vehicleId: string; blockId: string }
  | { type: "VEHICLE_BLOCK_EXIT"; vehicleId: string; blockId: string }
  | { type: "VEHICLE_ENTER_SCENE"; vehicleId: string; sceneId: string }
  | { type: "VEHICLE_STOPPED"; vehicleId: string; blockId: string; reason: string }
  | { type: "RIDE_ESTOP"; reason: string }
  | { type: "RIDE_RESUME"; reason: string }
  | { type: "RIDE_RESET"; reason: string }
  | { type: "BLOCK_FAULT"; blockId: string }
  | { type: "BLOCK_CLEAR"; blockId: string }
  | { type: "DEADLOCK_DETECTED"; reason: string }