import { VehicleState } from "./types"

type StateTransition = {
  from: typeof VehicleState[keyof typeof VehicleState]
  to: typeof VehicleState[keyof typeof VehicleState]
  allowed: boolean
}

const LEGAL_TRANSITIONS: StateTransition[] = [
  // Normal flow
  { from: VehicleState.IDLE, to: VehicleState.LOADING, allowed: true },
  { from: VehicleState.IDLE, to: VehicleState.NAVIGATING, allowed: true },
  { from: VehicleState.LOADING, to: VehicleState.DISPATCHING, allowed: true },
  { from: VehicleState.DISPATCHING, to: VehicleState.NAVIGATING, allowed: true },
  { from: VehicleState.NAVIGATING, to: VehicleState.STOPPED, allowed: true },
  { from: VehicleState.NAVIGATING, to: VehicleState.UNLOADING, allowed: true },
  { from: VehicleState.STOPPED, to: VehicleState.NAVIGATING, allowed: true },
  { from: VehicleState.STOPPED, to: VehicleState.IDLE, allowed: true }, // Reset from stopped
  { from: VehicleState.UNLOADING, to: VehicleState.IDLE, allowed: true },
  
  // Allow staying in same state (for reset safety)
  { from: VehicleState.IDLE, to: VehicleState.IDLE, allowed: true },
  
  // E-stop can happen from ANY state
  { from: VehicleState.IDLE, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.LOADING, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.DISPATCHING, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.NAVIGATING, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.STOPPED, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.UNLOADING, to: VehicleState.EMERGENCY_STOP, allowed: true },
  { from: VehicleState.EMERGENCY_STOP, to: VehicleState.EMERGENCY_STOP, allowed: true },
  
  // Resume from E-stop
  { from: VehicleState.EMERGENCY_STOP, to: VehicleState.NAVIGATING, allowed: true },
  { from: VehicleState.EMERGENCY_STOP, to: VehicleState.IDLE, allowed: true },
]

export class StateTransitionGuard {
  transitionMap: Map<string, Set<string>>

  constructor() {
    this.transitionMap = new Map()
    
    LEGAL_TRANSITIONS.forEach(t => {
      if (!this.transitionMap.has(t.from)) {
        this.transitionMap.set(t.from, new Set())
      }
      this.transitionMap.get(t.from)!.add(t.to)
    })
  }

  canTransition(
    from: typeof VehicleState[keyof typeof VehicleState],
    to: typeof VehicleState[keyof typeof VehicleState]
  ): boolean {
    const allowed = this.transitionMap.get(from)
    return allowed ? allowed.has(to) : false
  }

  assertTransition(
    from: typeof VehicleState[keyof typeof VehicleState],
    to: typeof VehicleState[keyof typeof VehicleState]
  ): void {
    if (!this.canTransition(from, to)) {
      throw new Error(
        `Illegal state transition: ${from} → ${to}`
      )
    }
  }
}