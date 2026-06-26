export interface Vector2 {
  readonly x: number;
  readonly y: number;
}

export interface Aabb {
  readonly min: Vector2;
  readonly max: Vector2;
}

export const intersectsAabb = (left: Aabb, right: Aabb): boolean =>
  left.min.x < right.max.x &&
  left.max.x > right.min.x &&
  left.min.y < right.max.y &&
  left.max.y > right.min.y;
