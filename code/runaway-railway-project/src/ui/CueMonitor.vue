<script setup lang="ts">
import { ref, onMounted } from "vue";

const cues = ref<any[]>([]);

onMounted(() => {
  const bus = (window as any).bus;
  if (!bus) {
    console.error("[CueMonitor] Event bus not found on window");
    return;
  }

  bus.on("VEHICLE_BLOCK_ENTER", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "BLOCK_ENTER",
      details: `${e.vehicleId} → ${e.blockId}`,
    });
  });

  bus.on("VEHICLE_BLOCK_EXIT", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "BLOCK_EXIT",
      details: `${e.vehicleId} ← ${e.blockId}`,
    });
  });

  bus.on("VEHICLE_STOPPED", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "STOPPED",
      details: `${e.vehicleId} waiting for ${e.blockId}`,
    });
  });

  bus.on("RIDE_ESTOP", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "E_STOP",
      details: e.reason,
    });
  });

  bus.on("RIDE_RESUME", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "RESUME",
      details: e.reason,
    });
  });

  bus.on("RIDE_RESET", (e: any) => {
    cues.value.unshift({
      time: new Date().toLocaleTimeString(),
      type: "RESET",
      details: e.reason,
    });
  });

  console.log("[CueMonitor] Initialized and listening to events");
});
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
    <h3
      style="
        color: #3b82f6;
        margin-top: 0;
        font-size: 18px;
        margin-bottom: 15px;
      "
    >
      Event Monitor
    </h3>
    <div style="max-height: 600px; overflow-y: auto">
      <div
        v-for="(c, idx) in cues.slice(0, 30)"
        :key="idx"
        style="
          background: #0f172a;
          border-radius: 4px;
          padding: 10px;
          margin-bottom: 8px;
          font-size: 12px;
        "
      >
        <div style="color: #94a3b8; margin-bottom: 4px">
          {{ c.time }}
        </div>
        <div
          style="font-weight: bold"
          :style="{
            color:
              c.type === 'E_STOP'
                ? '#ef4444'
                : c.type === 'STOPPED'
                  ? '#f59e0b'
                  : c.type === 'RESUME'
                    ? '#22c55e'
                    : c.type === 'RESET'
                      ? '#f59e0b'
                      : '#3b82f6',
          }"
        >
          {{ c.type }}
        </div>
        <div style="color: #e2e8f0; margin-top: 4px">
          {{ c.details }}
        </div>
      </div>
      <div
        v-if="cues.length === 0"
        style="color: #64748b; text-align: center; padding: 20px"
      >
        No events yet
      </div>
    </div>
  </div>
</template>
