// src/engine/Vehicle.ts
import { VehicleState } from "./types";
import type { BlockSystem } from "./BlockSystem";
import type { EventBus } from "./EventBus";
import { StateTransitionGuard } from "./StateTransitions";

export class Vehicle {
  id: string;
  path: string[];
  state: (typeof VehicleState)[keyof typeof VehicleState];
  position: number;
  currentBlock?: string;
  transitionGuard: StateTransitionGuard;
  dispatchDelay: number;

  constructor(id: string, path: string[], dispatchDelay: number = 0) {
    this.id = id;
    this.path = path;
    this.state = VehicleState.IDLE;
    this.position = 0;
    this.transitionGuard = new StateTransitionGuard();
    this.dispatchDelay = dispatchDelay;
  }

  setState(newState: (typeof VehicleState)[keyof typeof VehicleState]) {
    this.transitionGuard.assertTransition(this.state, newState);
    this.state = newState;
  }

  dispatch() {
    if (this.state === VehicleState.IDLE) {
      if (this.dispatchDelay > 0) {
        setTimeout(() => {
          this.setState(VehicleState.NAVIGATING);
        }, this.dispatchDelay);
      } else {
        this.setState(VehicleState.NAVIGATING);
      }
    }
  }

  emergencyStop() {
    if (this.state !== VehicleState.EMERGENCY_STOP) {
      this.setState(VehicleState.EMERGENCY_STOP);
    }
  }

  reset() {
    if (this.state !== VehicleState.IDLE) {
      this.setState(VehicleState.IDLE);
    }
    this.position = 0;
    this.currentBlock = undefined;
  }

  update(dt: number, blocks: BlockSystem, bus: EventBus) {
    if (this.state !== VehicleState.NAVIGATING) return;

    this.position += dt * 0.002;
    const nextBlock = this.path[Math.floor(this.position)];
    if (!nextBlock || nextBlock === this.currentBlock) return;

    if (this.currentBlock) {
      blocks.exit(this.id, this.currentBlock);
      bus.emit({
        type: "VEHICLE_BLOCK_EXIT",
        vehicleId: this.id,
        blockId: this.currentBlock,
      });
    }

    try {
      blocks.enter(this.id, nextBlock);
      this.currentBlock = nextBlock;

      bus.emit({
        type: "VEHICLE_BLOCK_ENTER",
        vehicleId: this.id,
        blockId: nextBlock,
      });
    } catch (error) {
      // Block full or faulted - vehicle stops and notifies
      this.setState(VehicleState.STOPPED);
      bus.emit({
        type: "VEHICLE_STOPPED",
        vehicleId: this.id,
        blockId: nextBlock,
        reason: "Block unavailable",
      });
    }
  }
}
