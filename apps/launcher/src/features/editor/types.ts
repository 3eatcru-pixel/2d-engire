import type { ReactNode } from "react";

export type EditorModuleId =
  | "scene"
  | "tilemap"
  | "assets"
  | "sprite"
  | "animation"
  | "physics"
  | "audio"
  | "ai"
  | "dialogue"
  | "quest"
  | "inventory"
  | "profiler";

export interface EditorModule {
  readonly id: EditorModuleId;
  readonly label: string;
  readonly group: "Core" | "Content" | "Systems" | "Debug";
  readonly description: string;
  readonly icon: ReactNode;
}

export interface EditorEntity {
  readonly id: string;
  readonly name: string;
  readonly type: "player" | "camera" | "tilemap" | "enemy" | "trigger" | "light";
  readonly layer: string;
  readonly x: number;
  readonly y: number;
}

export interface ConsoleMessage {
  readonly level: "info" | "warning" | "error";
  readonly source: string;
  readonly message: string;
}

export type TileCollisionRule = "none" | "solid" | "slope" | "water" | "death" | "ladder" | "trigger";

export type TileTool = "paint" | "erase" | "fill";

export interface TileDefinition {
  readonly id: number;
  readonly name: string;
  readonly color: string;
  readonly collision: TileCollisionRule;
}

export interface PaintedTile {
  readonly tileId: number;
  readonly collision: TileCollisionRule;
}
