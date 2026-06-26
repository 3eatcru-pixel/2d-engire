import {
  Activity,
  Bot,
  Boxes,
  Brush,
  Clapperboard,
  FileQuestion,
  Gamepad2,
  Image,
  Layers3,
  MessageSquareText,
  Music,
  PackageOpen,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Waypoints
} from "lucide-react";
import type { ConsoleMessage, EditorEntity, EditorModule, TileDefinition } from "./types";

export const editorModules: readonly EditorModule[] = [
  {
    id: "scene",
    label: "Scene",
    group: "Core",
    description: "Hierarchy, canvas, transform tools, camera and layers.",
    icon: <Waypoints size={17} />
  },
  {
    id: "tilemap",
    label: "Tilemap",
    group: "Core",
    description: "Brushes, collision rules, layers, chunks and terrain tools.",
    icon: <Layers3 size={17} />
  },
  {
    id: "assets",
    label: "Assets",
    group: "Core",
    description: "Catalog, tags, roles, covers and installable asset packs.",
    icon: <PackageOpen size={17} />
  },
  {
    id: "sprite",
    label: "Sprite",
    group: "Content",
    description: "Atlas import, slicing, pivots, hitboxes and hurtboxes.",
    icon: <Image size={17} />
  },
  {
    id: "animation",
    label: "Animation",
    group: "Content",
    description: "Timeline, state machine, events, loop and playback settings.",
    icon: <Clapperboard size={17} />
  },
  {
    id: "physics",
    label: "Physics",
    group: "Systems",
    description: "Gravity, friction, damping, impulses, joints and collision preview.",
    icon: <Shield size={17} />
  },
  {
    id: "audio",
    label: "Audio",
    group: "Systems",
    description: "Music, effects, ambience, mixer groups and filters.",
    icon: <Music size={17} />
  },
  {
    id: "ai",
    label: "AI",
    group: "Systems",
    description: "Behavior nodes, patrols, chase logic and boss phases.",
    icon: <Bot size={17} />
  },
  {
    id: "dialogue",
    label: "Dialogue",
    group: "Content",
    description: "NPC text, choices, events and rewards.",
    icon: <MessageSquareText size={17} />
  },
  {
    id: "quest",
    label: "Quest",
    group: "Content",
    description: "Main, side, daily, repeatable and tutorial quest flows.",
    icon: <FileQuestion size={17} />
  },
  {
    id: "inventory",
    label: "Inventory",
    group: "Content",
    description: "Items, rarity, equipment, stacks, currencies and crafting.",
    icon: <Boxes size={17} />
  },
  {
    id: "profiler",
    label: "Profiler",
    group: "Debug",
    description: "FPS, draw calls, entities, CPU time and health checks.",
    icon: <Activity size={17} />
  }
];

export const sampleEntities: readonly EditorEntity[] = [
  { id: "player", name: "PlayerController", type: "player", layer: "Actors", x: 128, y: 144 },
  { id: "camera", name: "MainCamera", type: "camera", layer: "Cameras", x: 96, y: 88 },
  { id: "ground", name: "GroundTilemap", type: "tilemap", layer: "Terrain", x: 0, y: 192 },
  { id: "slime-01", name: "SlimePatrol", type: "enemy", layer: "Actors", x: 276, y: 160 },
  { id: "checkpoint", name: "CheckpointA", type: "trigger", layer: "Triggers", x: 352, y: 144 },
  { id: "torch", name: "TorchLight", type: "light", layer: "Effects", x: 224, y: 112 }
];

export const consoleMessages: readonly ConsoleMessage[] = [
  {
    level: "info",
    source: "assets",
    message: "9 asset packs synced and indexed."
  },
  {
    level: "info",
    source: "tilemap",
    message: "Chunk preview grid ready at 32 x 32 tiles."
  },
  {
    level: "warning",
    source: "renderer",
    message: "WebGL2 backend pending; using Canvas preview path."
  }
];

export const toolbarModes = [
  { id: "select", label: "Select", icon: <Gamepad2 size={15} /> },
  { id: "paint", label: "Paint", icon: <Brush size={15} /> },
  { id: "rules", label: "Rules", icon: <SlidersHorizontal size={15} /> },
  { id: "ai", label: "AI Assist", icon: <Sparkles size={15} /> }
] as const;

export const tilePalette: readonly TileDefinition[] = [
  { id: 1, name: "Grass", color: "#87a35d", collision: "solid" },
  { id: 2, name: "Dirt", color: "#9a7652", collision: "solid" },
  { id: 3, name: "Stone", color: "#8f9690", collision: "solid" },
  { id: 4, name: "Slope", color: "#b2ad72", collision: "slope" },
  { id: 5, name: "Water", color: "#5aa9d6", collision: "water" },
  { id: 6, name: "Lava", color: "#dd7048", collision: "death" },
  { id: 7, name: "Ladder", color: "#c79a55", collision: "ladder" },
  { id: 8, name: "Trigger", color: "#9b7bd4", collision: "trigger" }
];
