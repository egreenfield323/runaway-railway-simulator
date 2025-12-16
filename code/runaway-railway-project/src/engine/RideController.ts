import { Vehicle } from "./Vehicle";
import type { BlockSystem } from "./BlockSystem";
import type { EventBus } from "./EventBus";
import { DeadlockDetector } from "./DeadlockDetector";

export class RideController {
  blocks: BlockSystem;
  bus: EventBus;
  vehicles: Map<string, Vehicle>;
  deadlockDetector: DeadlockDetector;

  constructor(blocks: BlockSystem, bus: EventBus) {
    this.blocks = blocks;
    this.bus = bus;
    this.vehicles = new Map();
    this.deadlockDetector = new DeadlockDetector(blocks, this);
  }

  addVehicle(vehicle: Vehicle) {
    this.vehicles.set(vehicle.id, vehicle);
  }

  dispatchAll() {
    this.vehicles.forEach((v) => v.dispatch());
  }

  emergencyStop(reason: string) {
    this.bus.emit({ type: "RIDE_ESTOP", reason });
    this.vehicles.forEach((v) => v.emergencyStop());
  }

  update(dt: number) {
    this.vehicles.forEach((v) => v.update(dt, this.blocks, this.bus));

    // check for deadlock
    const deadlockStatus = this.deadlockDetector.detectDeadlock();
    if (deadlockStatus.deadlocked) {
      console.warn("DEADLOCK DETECTED:", deadlockStatus.reason);
      this.emergencyStop(deadlockStatus.reason || "Deadlock detected");
    }
  }
}
