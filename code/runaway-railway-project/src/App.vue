<script setup lang="ts">
import { onMounted, ref } from "vue";
import { EventBus } from "./engine/EventBus";
import { BlockSystem } from "./engine/BlockSystem";
import { RideController } from "./engine/RideController";
import { ShowController } from "./engine/ShowController";
import { Vehicle } from "./engine/Vehicle";
import { SimulationLoop } from "./engine/SimulationLoop";
import { CanvasRenderer } from "./renderer/CanvasRenderer";
import { createRunawayRailwayBlocks, VEHICLE_PATHS } from "./data/blocks";

const canvasRef = ref<HTMLCanvasElement | null>(null);
const rideRef = ref<RideController | null>(null);
const vehicleStats = ref<
  Array<{
    id: string;
    state: string;
    currentBlock: string;
    position: number;
  }>
>([]);

onMounted(() => {
  const bus = new EventBus();
  const blocks = new BlockSystem();

  createRunawayRailwayBlocks().forEach((block) => blocks.addBlock(block));

  const ride = new RideController(blocks, bus);
  rideRef.value = ride;
  new ShowController(bus);

  // Validate paths exist
  if (VEHICLE_PATHS.length < 4) {
    console.error("[ERROR] Not enough vehicle paths defined");
    return;
  }

  const path1 = VEHICLE_PATHS[0];
  const path2 = VEHICLE_PATHS[1];
  const path3 = VEHICLE_PATHS[2];
  const path4 = VEHICLE_PATHS[3];

  if (!path1 || !path2 || !path3 || !path4) {
    console.error("[ERROR] Vehicle paths are undefined");
    return;
  }

  // Create a 4-vehicle train with NO delays - they move together
  ride.addVehicle(new Vehicle("V1", path1, 0));
  ride.addVehicle(new Vehicle("V2", path2, 0));
  ride.addVehicle(new Vehicle("V3", path3, 0));
  ride.addVehicle(new Vehicle("V4", path4, 0));

  ride.dispatchAll();

  const ctx = canvasRef.value!.getContext("2d")!;
  const renderer = new CanvasRenderer(ctx, ride, blocks);

  new SimulationLoop((dt) => {
    ride.update(dt);
    renderer.draw();

    // Update vehicle stats
    updateVehicleStats();
  }).start();
});

function updateVehicleStats() {
  if (!rideRef.value) return;

  const stats: Array<{
    id: string;
    state: string;
    currentBlock: string;
    position: number;
  }> = [];

  rideRef.value.vehicles.forEach((vehicle) => {
    stats.push({
      id: vehicle.id,
      state: vehicle.state,
      currentBlock: vehicle.currentBlock || "N/A",
      position: Math.round(vehicle.position * 100) / 100,
    });
  });

  vehicleStats.value = stats;
}

function getVehicleBorderColor(state: string): string {
  if (state === "EMERGENCY_STOP") return "#ef4444";
  if (state === "NAVIGATING") return "#3b82f6";
  if (state === "STOPPED") return "#f59e0b";
  return "#6b7280";
}

function getVehicleStateColor(state: string): string {
  if (state === "EMERGENCY_STOP") return "#ef4444";
  if (state === "NAVIGATING") return "#3b82f6";
  if (state === "STOPPED") return "#f59e0b";
  return "#6b7280";
}
</script>

<template>
  <div style="background: #0f172a; min-height: 100vh; padding: 20px">
    <h1
      style="
        color: #3b82f6;
        font-family: monospace;
        margin-bottom: 20px;
        font-size: 28px;
      "
    >
      Mickey & Minnie's Runaway Railway - Ride Control Simulator
    </h1>

    <div style="display: flex; gap: 20px">
      <!-- Canvas -->
      <div style="flex: 1">
        <canvas
          ref="canvasRef"
          width="1400"
          height="700"
          style="
            border: 2px solid #334155;
            border-radius: 8px;
            background: #1e293b;
            box-sizing: border-box;
            display: block;
            max-width: 100%;
          "
        />
      </div>

      <!-- Vehicle Stats Panel -->
      <div
        style="
          width: 300px;
          background: #1e293b;
          border: 2px solid #334155;
          border-radius: 8px;
          padding: 20px;
          font-family: monospace;
          color: #e2e8f0;
        "
      >
        <h2
          style="
            color: #3b82f6;
            margin-top: 0;
            font-size: 18px;
            margin-bottom: 20px;
          "
        >
          Vehicle Status
        </h2>

        <div
          v-for="vehicle in vehicleStats"
          :key="vehicle.id"
          style="
            background: #0f172a;
            border-radius: 6px;
            padding: 15px;
            margin-bottom: 15px;
          "
          :style="{
            borderLeft: `4px solid ${getVehicleBorderColor(vehicle.state)}`,
          }"
        >
          <div
            style="
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 10px;
              color: #3b82f6;
            "
          >
            {{ vehicle.id }}
          </div>

          <div style="margin-bottom: 8px">
            <span style="color: #94a3b8">State:</span>
            <span
              style="font-weight: bold; margin-left: 8px"
              :style="{ color: getVehicleStateColor(vehicle.state) }"
            >
              {{ vehicle.state }}
            </span>
          </div>

          <div style="margin-bottom: 8px">
            <span style="color: #94a3b8">Block:</span>
            <span style="color: #e2e8f0; margin-left: 8px; font-size: 12px">
              {{ vehicle.currentBlock }}
            </span>
          </div>

          <div>
            <span style="color: #94a3b8">Position:</span>
            <span style="color: #e2e8f0; margin-left: 8px">
              {{ vehicle.position }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
