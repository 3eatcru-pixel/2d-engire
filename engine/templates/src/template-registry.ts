import type { GameTemplate, GameTemplateGenre } from "./game-template.js";

export class TemplateRegistry {
  private readonly templates = new Map<string, GameTemplate>();

  register(template: GameTemplate): void {
    if (this.templates.has(template.id)) {
      throw new Error(`Template "${template.id}" is already registered.`);
    }

    this.templates.set(template.id, template);
  }

  get(templateId: string): GameTemplate | undefined {
    return this.templates.get(templateId);
  }

  list(): GameTemplate[] {
    return [...this.templates.values()].sort((left, right) => left.id.localeCompare(right.id));
  }

  findByGenre(genre: GameTemplateGenre): GameTemplate[] {
    return this.list().filter((template) => template.genre === genre);
  }
}
