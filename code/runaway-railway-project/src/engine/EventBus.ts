import type { RideEvent } from "./types";

type Handler<T> = (event: T) => void;

export class EventBus {
  handlers: Map<string, Handler<any>[]> = new Map();

  on<T extends RideEvent["type"]>(
    type: T,
    handler: Handler<Extract<RideEvent, { type: T }>>
  ) {
    const list = this.handlers.get(type) ?? [];
    list.push(handler);
    this.handlers.set(type, list);
  }

  emit(event: RideEvent) {
    this.handlers.get(event.type)?.forEach((h) => h(event));
  }
}
