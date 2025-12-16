// src/engine/ShowController.ts
import type { EventBus } from "./EventBus"
import { SCENES, type Scene, type ShowCue } from "../data/scenes"

export class ShowController {
  bus: EventBus
  sceneMap: Map<string, Scene>
  activeTimeouts: Map<string, number[]>

  constructor(bus: EventBus) {
    this.bus = bus
    this.sceneMap = new Map()
    this.activeTimeouts = new Map()

    SCENES.forEach(scene => {
      this.sceneMap.set(scene.blockId, scene)
    })

    bus.on("VEHICLE_BLOCK_ENTER", e => {
      this.triggerScene(e.blockId, e.vehicleId)
    })

    bus.on("RIDE_ESTOP", () => {
      this.blackout()
    })
  }

  private triggerScene(blockId: string, vehicleId: string) {
    const scene = this.sceneMap.get(blockId)
    if (!scene) return

    console.log(`[SHOW] Triggering scene: ${scene.name} for ${vehicleId}`)

    const timeouts: number[] = []

    scene.cues.forEach(cue => {
      const timeout = setTimeout(() => {
        this.executeCue(cue, vehicleId)
      }, cue.delay || 0)
      
      timeouts.push(timeout)
    })

    this.activeTimeouts.set(vehicleId, timeouts)
  }

  private executeCue(cue: ShowCue, vehicleId: string) {
    console.log(`  [CUE] ${cue.type.toUpperCase()}: ${cue.id} (${vehicleId})`)
    
    // In real system, this would trigger:
    // - Audio playback
    // - Lighting DMX commands
    // - Animatronic motion
    // - Projection mapping
  }

  private blackout() {
    console.log("[SHOW] BLACKOUT - Clearing all active cues")
    
    this.activeTimeouts.forEach(timeouts => {
      timeouts.forEach(timeout => clearTimeout(timeout))
    })
    
    this.activeTimeouts.clear()
  }
}