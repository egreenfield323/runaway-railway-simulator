export class SimulationLoop {
  last: number;
  updateFn: (dt: number) => void;

  constructor(updateFn: (dt: number) => void) {
    this.updateFn = updateFn;
    this.last = performance.now();
  }

  start() {
    const tick = () => {
      const now = performance.now();
      const dt = now - this.last;
      this.last = now;
      this.updateFn(dt);
      requestAnimationFrame(tick);
    };
    tick();
  }
}
