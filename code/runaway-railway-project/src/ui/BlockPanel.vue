<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{ blocks: any[] }>();

// Group Over the Falls zones together
const groupedBlocks = computed(() => {
  const overTheFallsBlocks = props.blocks.filter((b) =>
    b.id.startsWith("OVER_THE_FALLS_")
  );
  const otherBlocks = props.blocks.filter(
    (b) => !b.id.startsWith("OVER_THE_FALLS_")
  );

  return {
    regular: otherBlocks,
    overTheFalls: overTheFallsBlocks,
  };
});

function toggleOverTheFallsFault() {
  const allFaulted = groupedBlocks.value.overTheFalls.every((b) => b.faulted);
  groupedBlocks.value.overTheFalls.forEach((b) => {
    b.faulted = !allFaulted;
  });
}

const overTheFallsAllFaulted = computed(() => {
  return (
    groupedBlocks.value.overTheFalls.length > 0 &&
    groupedBlocks.value.overTheFalls.every((b) => b.faulted)
  );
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
      Block Status
    </h3>
    <div style="max-height: 500px; overflow-y: auto">
      <!-- Regular Blocks -->
      <div
        v-for="b in groupedBlocks.regular"
        :key="b.id"
        style="
          background: #0f172a;
          border-radius: 4px;
          padding: 10px;
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <div style="flex: 1">
          <div style="font-weight: bold; color: #3b82f6; font-size: 13px">
            {{ b.id }}
          </div>
          <div style="color: #94a3b8; font-size: 11px; margin-top: 4px">
            {{ b.vehicles.size }}/{{ b.capacity }}
          </div>
        </div>
        <button
          @click="b.faulted = !b.faulted"
          style="
            padding: 6px 12px;
            border-radius: 4px;
            border: none;
            font-family: monospace;
            font-size: 11px;
            cursor: pointer;
            font-weight: bold;
          "
          :style="{
            background: b.faulted ? '#22c55e' : '#ef4444',
            color: '#ffffff',
          }"
        >
          {{ b.faulted ? "Clear" : "Fault" }}
        </button>
      </div>

      <!-- Over the Falls Group -->
      <div
        v-if="groupedBlocks.overTheFalls.length > 0"
        style="
          background: #0f172a;
          border: 2px solid #3b82f6;
          border-radius: 6px;
          padding: 12px;
          margin-bottom: 8px;
        "
      >
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
          "
        >
          <div>
            <div style="font-weight: bold; color: #3b82f6; font-size: 13px">
              OVER THE FALLS (Tropics & Undersea)
            </div>
            <div style="color: #94a3b8; font-size: 11px; margin-top: 4px">
              {{ groupedBlocks.overTheFalls.length }} zones
            </div>
          </div>
          <button
            @click="toggleOverTheFallsFault"
            style="
              padding: 6px 12px;
              border-radius: 4px;
              border: none;
              font-family: monospace;
              font-size: 11px;
              cursor: pointer;
              font-weight: bold;
            "
            :style="{
              background: overTheFallsAllFaulted ? '#22c55e' : '#ef4444',
              color: '#ffffff',
            }"
          >
            {{ overTheFallsAllFaulted ? "Clear All" : "Fault All" }}
          </button>
        </div>

        <!-- Individual Over the Falls blocks -->
        <div style="padding-left: 10px; border-left: 2px solid #334155">
          <div
            v-for="b in groupedBlocks.overTheFalls"
            :key="b.id"
            style="
              background: #1e293b;
              border-radius: 4px;
              padding: 8px;
              margin-bottom: 6px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <div style="flex: 1">
              <div style="font-weight: bold; color: #60a5fa; font-size: 12px">
                {{ b.id.replace("OVER_THE_FALLS_", "") }}
              </div>
              <div style="color: #94a3b8; font-size: 10px; margin-top: 2px">
                {{ b.vehicles.size }}/{{ b.capacity }}
              </div>
            </div>
            <button
              @click="b.faulted = !b.faulted"
              style="
                padding: 4px 8px;
                border-radius: 3px;
                border: none;
                font-family: monospace;
                font-size: 10px;
                cursor: pointer;
                font-weight: bold;
              "
              :style="{
                background: b.faulted ? '#22c55e' : '#ef4444',
                color: '#ffffff',
              }"
            >
              {{ b.faulted ? "Clear" : "Fault" }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
