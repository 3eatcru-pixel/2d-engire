export type PluginCapability =
  | "asset-pack"
  | "audio"
  | "build-target"
  | "editor-panel"
  | "exporter"
  | "input"
  | "marketplace"
  | "networking"
  | "physics"
  | "renderer"
  | "scripting"
  | "template"
  | "tool";

export interface PluginDependency {
  readonly pluginId: string;
  readonly versionRange: string;
}

export interface PluginManifest {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly author: string;
  readonly description: string;
  readonly capabilities: readonly PluginCapability[];
  readonly dependencies?: readonly PluginDependency[];
  readonly entry?: string;
}
