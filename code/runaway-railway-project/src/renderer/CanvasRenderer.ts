import type { RideController } from "../engine/RideController";
import type { BlockSystem } from "../engine/BlockSystem";
import { BLOCK_LAYOUTS } from "../data/blocks";

export class CanvasRenderer {
  ctx: CanvasRenderingContext2D;
  ride: RideController;
  blocks: BlockSystem;
  backgroundImage: HTMLImageElement | null;
  imageLoaded: boolean;

  constructor(
    ctx: CanvasRenderingContext2D,
    ride: RideController,
    blocks: BlockSystem
  ) {
    this.ctx = ctx;
    this.ride = ride;
    this.blocks = blocks;
    this.backgroundImage = null;
    this.imageLoaded = false;

    this.loadBackgroundImage();
  }

  private loadBackgroundImage() {
    this.backgroundImage = new Image();
    this.backgroundImage.onload = () => {
      this.imageLoaded = true;
    };
    this.backgroundImage.src = "/runaway-railway-layout.png";
  }

  draw() {
    const canvas = this.ctx.canvas;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background image scaled to fill canvas completely
    if (this.imageLoaded && this.backgroundImage) {
      // Image is 1400x795, canvas is 1400x700
      // Scale to fit canvas dimensions exactly
      this.ctx.drawImage(
        this.backgroundImage,
        0,
        0,
        canvas.width,
        canvas.height
      );
    }

    this.drawBlockOverlays();
    this.drawVehicles();
  }

  private drawBlockOverlays() {
    BLOCK_LAYOUTS.forEach((layout) => {
      const block = this.blocks.blocks.get(layout.id);
      if (!block) return;

      // Semi-transparent overlay showing block status
      this.ctx.fillStyle = this.getBlockOverlayColor(block);
      this.ctx.fillRect(layout.x, layout.y, layout.width, layout.height);

      // Border
      this.ctx.strokeStyle = this.getBlockBorderColor(block);
      this.ctx.lineWidth = 3;
      this.ctx.strokeRect(layout.x, layout.y, layout.width, layout.height);

      // Label (only show when occupied or faulted)
      if (block.vehicles.size > 0 || block.faulted) {
        this.ctx.fillStyle = "#ffffff";
        this.ctx.font = "bold 12px monospace";
        this.ctx.textAlign = "left";
        this.ctx.fillText(
          `${block.vehicles.size}/${block.capacity}`,
          layout.x + 5,
          layout.y + 20
        );
      }
    });
  }

  private getBlockOverlayColor(block: any): string {
    if (block.faulted) return "rgba(239, 68, 68, 0.3)";
    if (block.vehicles.size >= block.capacity) return "rgba(245, 158, 11, 0.3)";
    if (block.vehicles.size > 0) return "rgba(59, 130, 246, 0.3)";
    return "rgba(34, 197, 94, 0.1)";
  }

  private getBlockBorderColor(block: any): string {
    if (block.faulted) return "#ef4444";
    if (block.vehicles.size >= block.capacity) return "#f59e0b";
    if (block.vehicles.size > 0) return "#3b82f6";
    return "rgba(34, 197, 94, 0.3)";
  }

  private drawVehicles() {
    this.ride.trains.forEach((train) => {
      train.vehicles.forEach((vehicle) => {
        if (!vehicle.currentBlock) return;

        const layout = BLOCK_LAYOUTS.find((l) => l.id === vehicle.currentBlock);
        if (!layout) return;

        // position vehicle within its current block
        const centerX = layout.x + layout.width / 2;
        const centerY = layout.y + layout.height / 2;

        // draw vehicle circle
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 15, 0, Math.PI * 2);
        this.ctx.fillStyle = this.getVehicleColor(vehicle.state);
        this.ctx.fill();

        this.ctx.strokeStyle = "#ffffff";
        this.ctx.lineWidth = 3;
        this.ctx.stroke();

        // draw vehicle ID
        this.ctx.fillStyle = "#ffffff";
        this.ctx.font = "bold 12px monospace";
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(vehicle.id, centerX, centerY);
      });
    });
  }

  private getVehicleColor(state: string): string {
    switch (state) {
      case "EMERGENCY_STOP":
        return "#ef4444";
      case "NAVIGATING":
        return "#3b82f6";
      case "STOPPED":
        return "#f59e0b";
      case "LOADING":
        return "#8b5cf6";
      case "UNLOADING":
        return "#06b6d4";
      default:
        return "#6b7280";
    }
  }
}
