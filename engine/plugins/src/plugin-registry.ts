import type { PluginCapability, PluginManifest } from "./plugin-manifest.js";

export interface PluginInstallPlan {
  readonly installOrder: readonly PluginManifest[];
  readonly missingDependencies: readonly string[];
}

export class PluginRegistry {
  private readonly plugins = new Map<string, PluginManifest>();

  register(plugin: PluginManifest): void {
    if (this.plugins.has(plugin.id)) {
      throw new Error(`Plugin "${plugin.id}" is already registered.`);
    }

    this.plugins.set(plugin.id, plugin);
  }

  get(pluginId: string): PluginManifest | undefined {
    return this.plugins.get(pluginId);
  }

  list(): PluginManifest[] {
    return [...this.plugins.values()].sort((left, right) => left.id.localeCompare(right.id));
  }

  findByCapability(capability: PluginCapability): PluginManifest[] {
    return this.list().filter((plugin) => plugin.capabilities.includes(capability));
  }

  createInstallPlan(pluginIds: readonly string[]): PluginInstallPlan {
    const installOrder: PluginManifest[] = [];
    const missingDependencies = new Set<string>();
    const visited = new Set<string>();

    const visit = (pluginId: string): void => {
      if (visited.has(pluginId)) return;
      visited.add(pluginId);

      const plugin = this.plugins.get(pluginId);
      if (!plugin) {
        missingDependencies.add(pluginId);
        return;
      }

      for (const dependency of plugin.dependencies ?? []) {
        visit(dependency.pluginId);
      }

      installOrder.push(plugin);
    };

    for (const pluginId of pluginIds) {
      visit(pluginId);
    }

    return {
      installOrder,
      missingDependencies: [...missingDependencies].sort()
    };
  }
}
