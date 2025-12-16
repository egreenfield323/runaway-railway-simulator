import type { BlockSystem } from "./BlockSystem";
import type { RideController } from "./RideController";

export class DeadlockDetector {
  blocks: BlockSystem;
  ride: RideController;

  constructor(blocks: BlockSystem, ride: RideController) {
    this.blocks = blocks;
    this.ride = ride;
  }

  detectDeadlock(): { deadlocked: boolean; reason?: string } {
    // check if all vehicles are stopped and all downstream blocks are full
    const stoppedVehicles: string[] = [];

    this.ride.vehicles.forEach((vehicle) => {
      if (vehicle.state === "STOPPED") {
        stoppedVehicles.push(vehicle.id);
      }
    });

    if (stoppedVehicles.length === 0) {
      return { deadlocked: false };
    }

    // if all vehicles are stopped, check if any blocks are faulted
    const faultedBlocks: string[] = [];
    this.blocks.blocks.forEach((block) => {
      if (block.faulted) {
        faultedBlocks.push(block.id);
      }
    });

    if (
      faultedBlocks.length > 0 &&
      stoppedVehicles.length === this.ride.vehicles.size
    ) {
      return {
        deadlocked: true,
        reason: `All vehicles stopped due to faulted blocks: ${faultedBlocks.join(", ")}`,
      };
    }

    return { deadlocked: false };
  }
}
