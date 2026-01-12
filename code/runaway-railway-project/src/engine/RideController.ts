// src/engine/RideController.ts
import { Vehicle } from "./Vehicle";
import { Train } from "./Train";
import type { BlockSystem } from "./BlockSystem";
import type { EventBus } from "./EventBus";
import { DeadlockDetector } from "./DeadlockDetector";
import { VehicleState } from "./types";

export class RideController {
  blocks: BlockSystem;
  bus: EventBus;
  vehicles: Map<string, Vehicle>;
  trains: Map<string, Train>;
  deadlockDetector: DeadlockDetector;
  isEStopped: boolean;

  constructor(blocks: BlockSystem, bus: EventBus) {
    this.blocks = blocks;
    this.bus = bus;
    this.vehicles = new Map();
    this.trains = new Map();
    this.deadlockDetector = new DeadlockDetector(blocks, this);
    this.isEStopped = false;

    // Listen for vehicles stopping due to faults
    this.bus.on("VEHICLE_STOPPED", (e) => {
      console.log(`[RIDE] ${e.vehicleId} stopped waiting for ${e.blockId}`);
      // Mark ride as stopped so resume button becomes available
      this.isEStopped = true;
    });
  }

  addVehicle(vehicle: Vehicle) {
    this.vehicles.set(vehicle.id, vehicle);
  }

  addTrain(train: Train) {
    this.trains.set(train.id, train);
    train.vehicles.forEach((v) => this.addVehicle(v));
  }

  dispatchAll() {
    this.isEStopped = false;
    this.trains.forEach((t) => t.dispatch());
    this.vehicles.forEach((v) => {
      const isInTrain = Array.from(this.trains.values()).some((train) =>
        train.vehicles.includes(v)
      );
      if (!isInTrain) {
        v.dispatch();
      }
    });
  }

  emergencyStop(reason: string) {
    if (this.isEStopped) return;

    this.isEStopped = true;
    this.bus.emit({ type: "RIDE_ESTOP", reason });
    this.trains.forEach((t) => t.emergencyStop());
    this.vehicles.forEach((v) => v.emergencyStop());
  }

  resume() {
    console.log("=== RESUME OPERATION CALLED ===");
    console.log("Current isEStopped:", this.isEStopped);

    let anyResumed = false;

    // Log all vehicle states before attempting resume
    this.vehicles.forEach((v) => {
      console.log(`Vehicle ${v.id}:`, {
        state: v.state,
        currentBlock: v.currentBlock,
        position: v.position,
        targetBlock: v.path[Math.floor(v.position)],
      });
    });

    // Try to resume all stopped vehicles
    this.vehicles.forEach((v) => {
      if (
        v.state === VehicleState.EMERGENCY_STOP ||
        v.state === VehicleState.STOPPED
      ) {
        const targetBlock = v.path[Math.floor(v.position)];

        console.log(`\n[RIDE] Processing ${v.id}:`);
        console.log(`  - Current state: ${v.state}`);
        console.log(`  - Current block: ${v.currentBlock}`);
        console.log(`  - Target block: ${targetBlock}`);
        console.log(`  - Position: ${v.position}`);

        if (targetBlock && targetBlock !== v.currentBlock) {
          const block = this.blocks.blocks.get(targetBlock);

          if (block) {
            console.log(`  - Block exists: YES`);
            console.log(`  - Block faulted: ${block.faulted}`);
            console.log(
              `  - Block vehicles: ${block.vehicles.size}/${block.capacity}`
            );
            console.log(`  - Block canEnter: ${block.canEnter()}`);
          } else {
            console.log(`  - Block exists: NO`);
          }

          if (block && block.canEnter()) {
            try {
              this.blocks.enter(v.id, targetBlock);
              v.currentBlock = targetBlock;
              v.setState(VehicleState.NAVIGATING);

              this.bus.emit({
                type: "VEHICLE_BLOCK_ENTER",
                vehicleId: v.id,
                blockId: targetBlock,
              });

              console.log(
                `  ✓ SUCCESS: ${v.id} entered ${targetBlock} and resumed`
              );
              anyResumed = true;
            } catch (error) {
              console.error(
                `  ✗ FAILED: ${v.id} could not enter ${targetBlock}:`,
                error
              );
            }
          } else {
            console.warn(`  ✗ BLOCKED: ${targetBlock} is not available`);
          }
        } else if (v.currentBlock) {
          v.setState(VehicleState.NAVIGATING);
          console.log(
            `  ✓ SUCCESS: ${v.id} resumed in current block ${v.currentBlock}`
          );
          anyResumed = true;
        } else {
          console.warn(`  ✗ ERROR: ${v.id} has no current or target block`);
        }
      }
    });

    console.log(`\n=== RESUME RESULT ===`);
    console.log(`Any vehicles resumed: ${anyResumed}`);

    if (anyResumed) {
      this.isEStopped = false;
      this.bus.emit({
        type: "RIDE_RESUME",
        reason: "Operator resumed operation",
      });
      console.log("✓ Resume successful - ride operational");
    } else {
      console.warn(
        "✗ No vehicles could resume - blocks may still be unavailable"
      );
    }
  }

  reset() {
    console.log("[RIDE] Resetting ride to initial state...");

    this.isEStopped = true;

    // Reset all trains
    this.trains.forEach((t) => t.reset());

    // Reset all vehicles
    this.vehicles.forEach((v) => v.reset());

    // Clear all blocks
    this.blocks.blocks.forEach((block) => {
      block.vehicles.clear();
      block.faulted = false;
    });

    this.bus.emit({ type: "RIDE_RESET", reason: "Operator reset ride" });
  }

  update(dt: number) {
    this.vehicles.forEach((v) => v.update(dt, this.blocks, this.bus));

    // Check for deadlock only if not already stopped
    if (!this.isEStopped) {
      const deadlockStatus = this.deadlockDetector.detectDeadlock();
      if (deadlockStatus.deadlocked) {
        console.warn("[DEADLOCK] DETECTED:", deadlockStatus.reason);
        this.emergencyStop(deadlockStatus.reason || "Deadlock detected");
      }
    }
  }
}
