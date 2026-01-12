import type { Vehicle } from "./Vehicle";
import { VehicleState } from "./types";

export class Train {
  id: string;
  vehicles: Vehicle[];

  constructor(id: string, vehicles: Vehicle[]) {
    this.id = id;
    this.vehicles = vehicles;
  }

  dispatch() {
    this.vehicles.forEach((v) => v.dispatch());
  }

  emergencyStop() {
    this.vehicles.forEach((v) => v.emergencyStop());
  }

  reset() {
    this.vehicles.forEach((v) => v.reset());
  }

  get state(): (typeof VehicleState)[keyof typeof VehicleState] {
    if (this.vehicles.some((v) => v.state === VehicleState.EMERGENCY_STOP)) {
      return VehicleState.EMERGENCY_STOP;
    }
    if (this.vehicles.every((v) => v.state === VehicleState.IDLE)) {
      return VehicleState.IDLE;
    }
    return VehicleState.NAVIGATING;
  }
}
