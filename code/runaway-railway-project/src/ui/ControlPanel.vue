<script setup lang="ts">
import { ref, onMounted, watch } from "vue";

const props = defineProps<{
  rideController: any;
}>();

const isRunning = ref(true);
const stoppedVehicleCount = ref(0);

onMounted(() => {
  console.log(
    "[ControlPanel] Mounted with rideController:",
    props.rideController
  );

  // Start a watcher to update button states
  if (props.rideController) {
    setInterval(() => {
      updateRideState();
    }, 100); // Check every 100ms
  }
});

function updateRideState() {
  if (!props.rideController) return;

  let stopped = 0;
  props.rideController.vehicles.forEach((v: any) => {
    if (v.state === "STOPPED" || v.state === "EMERGENCY_STOP") {
      stopped++;
    }
  });

  stoppedVehicleCount.value = stopped;
  isRunning.value = !props.rideController.isEStopped && stopped === 0;

  console.log(
    "[ControlPanel] State update - isEStopped:",
    props.rideController.isEStopped,
    "stopped:",
    stopped,
    "isRunning:",
    isRunning.value
  );
}

function dispatchVehicles() {
  console.log("[ControlPanel] dispatchVehicles clicked");
  if (props.rideController) {
    props.rideController.dispatchAll();
    updateRideState();
    console.log("[CONTROL] Vehicles dispatched");
  }
}

function emergencyStop() {
  console.log("[ControlPanel] emergencyStop clicked");
  if (props.rideController) {
    props.rideController.emergencyStop("Manual E-Stop activated by operator");
    updateRideState();
    console.log("[CONTROL] Emergency stop activated");
  }
}

function resetRide() {
  console.log("[ControlPanel] resetRide clicked");
  if (props.rideController) {
    props.rideController.reset();
    updateRideState();
    console.log("[CONTROL] Ride reset to initial state");
  }
}

function resumeOperation() {
  console.log("[ControlPanel] resumeOperation clicked");
  if (props.rideController) {
    console.log("[ControlPanel] Calling resume...");
    props.rideController.resume();
    updateRideState();
    console.log("[CONTROL] Resume called");
  }
}
</script>

<template>
  <div
    style="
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
      Ride Operations Control
    </h2>

    <div style="display: flex; flex-direction: column; gap: 12px">
      <!-- Dispatch -->
      <button
        @click="dispatchVehicles"
        :disabled="isRunning"
        style="
          padding: 14px 20px;
          border-radius: 6px;
          border: none;
          font-family: monospace;
          font-size: 14px;
          font-weight: bold;
          transition: all 0.2s;
        "
        :style="{
          background: isRunning ? '#475569' : '#22c55e',
          color: '#ffffff',
          cursor: isRunning ? 'not-allowed' : 'pointer',
          opacity: isRunning ? 0.5 : 1,
        }"
      >
        DISPATCH TRAIN
      </button>

      <!-- Resume Operation -->
      <button
        @click="resumeOperation"
        :disabled="isRunning"
        style="
          padding: 14px 20px;
          border-radius: 6px;
          border: none;
          font-family: monospace;
          font-size: 14px;
          font-weight: bold;
          transition: all 0.2s;
        "
        :style="{
          background: isRunning ? '#475569' : '#3b82f6',
          color: '#ffffff',
          cursor: isRunning ? 'not-allowed' : 'pointer',
          opacity: isRunning ? 0.5 : 1,
        }"
      >
        RESUME OPERATION
      </button>

      <!-- Emergency Stop -->
      <button
        @click="emergencyStop"
        :disabled="!isRunning"
        style="
          padding: 14px 20px;
          border-radius: 6px;
          border: none;
          font-family: monospace;
          font-size: 14px;
          font-weight: bold;
          transition: all 0.2s;
        "
        :style="{
          background: isRunning ? '#ef4444' : '#475569',
          color: '#ffffff',
          cursor: isRunning ? 'pointer' : 'not-allowed',
          opacity: isRunning ? 1 : 0.5,
        }"
      >
        EMERGENCY STOP
      </button>

      <!-- Reset Ride -->
      <button
        @click="resetRide"
        style="
          padding: 14px 20px;
          border-radius: 6px;
          border: none;
          font-family: monospace;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          background: #f59e0b;
          color: #ffffff;
          transition: all 0.2s;
        "
      >
        RESET RIDE
      </button>
    </div>

    <!-- Status Indicator -->
    <div
      style="
        margin-top: 20px;
        padding: 12px;
        border-radius: 6px;
        background: #0f172a;
        display: flex;
        align-items: center;
        gap: 10px;
      "
    >
      <div
        style="width: 12px; height: 12px; border-radius: 50%"
        :style="{
          background: isRunning ? '#22c55e' : '#ef4444',
          boxShadow: isRunning
            ? '0 0 10px rgba(34, 197, 94, 0.5)'
            : '0 0 10px rgba(239, 68, 68, 0.5)',
        }"
      ></div>
      <div style="font-size: 14px; font-weight: bold">
        {{ isRunning ? "RIDE OPERATIONAL" : "RIDE STOPPED" }}
      </div>
    </div>

    <!-- Debug Info -->
    <div style="margin-top: 10px; font-size: 11px; color: #64748b">
      isEStopped: {{ rideController?.isEStopped }} | Stopped Vehicles:
      {{ stoppedVehicleCount }} | isRunning: {{ isRunning }}
    </div>
  </div>
</template>
