export type GameTemplateGenre =
  | "platformer"
  | "metroidvania"
  | "rpg"
  | "shoot-em-up"
  | "tower-defense"
  | "visual-novel"
  | "top-down"
  | "puzzle"
  | "blank";

export interface GameTemplate {
  readonly id: string;
  readonly name: string;
  readonly genre: GameTemplateGenre;
  readonly description: string;
  readonly requiredAssetCategories: readonly string[];
  readonly requiredPlugins: readonly string[];
  readonly starterScenes: readonly string[];
}
