export class Block {
  id: string;
  capacity: number;
  faulted: boolean;
  vehicles: Set<string>;

  constructor(id: string, capacity: number, faulted = false) {
    this.id = id;
    this.capacity = capacity;
    this.faulted = faulted;
    this.vehicles = new Set();
  }

  canEnter(): boolean {
    return !this.faulted && this.vehicles.size < this.capacity;
  }
}

export class BlockSystem {
  blocks: Map<string, Block>;

  constructor() {
    this.blocks = new Map();
  }

  addBlock(block: Block) {
    this.blocks.set(block.id, block);
  }

  enter(vehicleId: string, blockId: string) {
    const block = this.blocks.get(blockId);
    if (!block || !block.canEnter()) {
      throw new Error(`Block ${blockId} unavailable`);
    }
    block.vehicles.add(vehicleId);
  }

  exit(vehicleId: string, blockId: string) {
    this.blocks.get(blockId)?.vehicles.delete(vehicleId);
  }
}
