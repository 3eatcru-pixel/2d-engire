import type { ComponentType, EntityId } from "./entity.js";

export type System = (world: World, deltaSeconds: number) => void;

export class World {
  private nextEntityId = 1;
  private readonly components = new Map<ComponentType<unknown>, Map<EntityId, unknown>>();
  private readonly systems: System[] = [];

  createEntity(): EntityId {
    const entityId = this.nextEntityId;
    this.nextEntityId += 1;
    return entityId;
  }

  addComponent<T>(entityId: EntityId, type: ComponentType<T>, component: T): void {
    this.bucket(type).set(entityId, component);
  }

  getComponent<T>(entityId: EntityId, type: ComponentType<T>): T | undefined {
    return this.bucket(type).get(entityId) as T | undefined;
  }

  removeComponent<T>(entityId: EntityId, type: ComponentType<T>): void {
    this.bucket(type).delete(entityId);
  }

  addSystem(system: System): void {
    this.systems.push(system);
  }

  update(deltaSeconds: number): void {
    for (const system of this.systems) {
      system(this, deltaSeconds);
    }
  }

  query<T>(type: ComponentType<T>): Array<{ entityId: EntityId; component: T }> {
    return [...this.bucket(type).entries()].map(([entityId, component]) => ({
      entityId,
      component: component as T
    }));
  }

  private bucket<T>(type: ComponentType<T>): Map<EntityId, unknown> {
    let bucket = this.components.get(type as ComponentType<unknown>);
    if (!bucket) {
      bucket = new Map<EntityId, unknown>();
      this.components.set(type as ComponentType<unknown>, bucket);
    }

    return bucket;
  }
}
