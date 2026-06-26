export type TileCollision =
  | "empty"
  | "solid"
  | "slope"
  | "one-way"
  | "water"
  | "lava"
  | "ice"
  | "sand"
  | "ladder"
  | "death"
  | "checkpoint";

export interface TileDefinition {
  readonly id: number;
  readonly collision: TileCollision;
  readonly animated?: boolean;
}
