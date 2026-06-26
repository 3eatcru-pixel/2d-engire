import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Download,
  Grid3X3,
  LayoutDashboard,
  Play,
  Search,
  Settings,
  Sparkles
} from "lucide-react";
import { useAssetCatalog } from "../../hooks/useAssetCatalog";
import { getLauncherAssetUrl } from "../../services/assetCatalogService";
import { consoleMessages, editorModules, sampleEntities, tilePalette, toolbarModes } from "../../features/editor/data";
import type { EditorEntity, EditorModuleId, PaintedTile, TileTool } from "../../features/editor/types";
import type { AssetPackSummary } from "../../types/assets";

export function EditorWorkbenchApp() {
  const { catalog, error, loading } = useAssetCatalog();
  const [activeModule, setActiveModule] = useState<EditorModuleId>("scene");
  const [activeEntityId, setActiveEntityId] = useState("player");
  const [activeTool, setActiveTool] = useState("select");
  const [tileTool, setTileTool] = useState<TileTool>("paint");
  const [selectedTileId, setSelectedTileId] = useState(tilePalette[0]?.id ?? 1);
  const [paintedTiles, setPaintedTiles] = useState<Record<string, PaintedTile>>(() => createInitialTilemap());
  const [assetQuery, setAssetQuery] = useState("");

  const activeEntity = sampleEntities.find((entity) => entity.id === activeEntityId) ?? sampleEntities[0];
  const activeModuleMeta = editorModules.find((module) => module.id === activeModule) ?? editorModules[0];

  useEffect(() => {
    if (activeModule === "tilemap") {
      setActiveEntityId("ground");
    }
  }, [activeModule]);
  const filteredPacks = useMemo(() => {
    if (!catalog) return [];
    const normalized = assetQuery.trim().toLowerCase();
    if (!normalized) return catalog.packs;
    return catalog.packs.filter(
      (pack) =>
        pack.title.toLowerCase().includes(normalized) ||
        pack.id.toLowerCase().includes(normalized) ||
        Object.keys(pack.categories).some((category) => category.includes(normalized)) ||
        Object.keys(pack.roles).some((role) => role.includes(normalized))
    );
  }, [assetQuery, catalog]);

  if (loading) return <EditorState title="Loading BeatCru Editor" detail="Preparing workbench modules." />;
  if (error) return <EditorState title="Catalog unavailable" detail={error} />;
  if (!catalog) return <EditorState title="Missing catalog" detail="Run npm run launcher:sync-assets." />;

  return (
    <main className="editor-shell">
      <aside className="editor-nav">
        <div className="editor-brand">
          <div className="brand-mark">BC</div>
          <div>
            <strong>BeatCru Editor</strong>
            <span>Retro 2D Platform</span>
          </div>
        </div>

        <div className="module-list">
          {groupModules().map(([group, modules]) => (
            <div key={group} className="module-group">
              <span>{group}</span>
              {modules.map((module) => (
                <button
                  key={module.id}
                  className={activeModule === module.id ? "active" : ""}
                  onClick={() => setActiveModule(module.id)}
                >
                  {module.icon}
                  <strong>{module.label}</strong>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </aside>

      <section className="editor-main">
        <header className="editor-topbar">
          <div>
            <h1>{activeModuleMeta.label} Editor</h1>
            <p>{activeModuleMeta.description}</p>
          </div>
          <div className="editor-actions">
            <button>
              <Sparkles size={16} />
              AI Assist
            </button>
            <button>
              <Play size={16} />
              Preview
            </button>
            <button>
              <Download size={16} />
              Export
            </button>
          </div>
        </header>

        <div className="editor-toolbar">
          {toolbarModes.map((mode) => (
            <button
              key={mode.id}
              className={activeTool === mode.id ? "active" : ""}
              onClick={() => setActiveTool(mode.id)}
            >
              {mode.icon}
              {mode.label}
            </button>
          ))}
          <span className="toolbar-status">
            <CheckCircle2 size={15} />
            Project compilable
          </span>
        </div>

        <section className="editor-layout">
          <HierarchyPanel activeEntityId={activeEntityId} onSelect={setActiveEntityId} />
          <EditorCanvas
            activeModule={activeModule}
            activeEntity={activeEntity}
            catalog={catalog}
            paintedTiles={paintedTiles}
            selectedTileId={selectedTileId}
            tileTool={tileTool}
            onPaintTile={(x, y) =>
              setPaintedTiles((current) => applyTileEdit(current, x, y, selectedTileId, tileTool))
            }
          />
          <InspectorPanel
            activeEntity={activeEntity}
            catalog={catalog}
            activeModule={activeModule}
            paintedTiles={paintedTiles}
            selectedTileId={selectedTileId}
          />
        </section>

        <section className="editor-bottom">
          {activeModule === "tilemap" ? (
            <TilemapDock
              selectedTileId={selectedTileId}
              onSelectTile={setSelectedTileId}
              tileTool={tileTool}
              onSelectTool={setTileTool}
              paintedTiles={paintedTiles}
            />
          ) : (
            <AssetDock
              packs={filteredPacks}
              query={assetQuery}
              onQueryChange={setAssetQuery}
              totalAssets={catalog.totalAssets}
            />
          )}
          <FeaturePanel activeModule={activeModule} />
          <ConsolePanel />
        </section>
      </section>
    </main>
  );
}

function HierarchyPanel({
  activeEntityId,
  onSelect
}: {
  activeEntityId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="editor-panel hierarchy-panel">
      <PanelTitle icon={<LayoutDashboard size={15} />} title="Hierarchy" />
      {sampleEntities.map((entity) => (
        <button
          key={entity.id}
          className={activeEntityId === entity.id ? "active" : ""}
          onClick={() => onSelect(entity.id)}
        >
          <span>{entity.name}</span>
          <small>{entity.layer}</small>
        </button>
      ))}
    </aside>
  );
}

function EditorCanvas({
  activeModule,
  activeEntity,
  catalog,
  paintedTiles,
  selectedTileId,
  tileTool,
  onPaintTile
}: {
  activeModule: EditorModuleId;
  activeEntity?: EditorEntity;
  catalog: { totalAssets: number; packCount: number };
  paintedTiles: Record<string, PaintedTile>;
  selectedTileId: number;
  tileTool: TileTool;
  onPaintTile: (x: number, y: number) => void;
}) {
  const selectedTile = tilePalette.find((tile) => tile.id === selectedTileId) ?? tilePalette[0];

  return (
    <section className="scene-viewport">
      <div className="viewport-ruler top" />
      <div className="viewport-ruler left" />
      <div className="scene-grid">
        <div className="parallax-band sky" />
        <div className="parallax-band hills" />
        {activeModule === "tilemap" ? (
          <TilemapPaintGrid paintedTiles={paintedTiles} onPaintTile={onPaintTile} />
        ) : (
          <>
            <div className="tile-platform one" />
            <div className="tile-platform two" />
          </>
        )}
        <div className="entity-marker player" style={{ left: `${activeEntity?.x ?? 128}px`, top: `${activeEntity?.y ?? 128}px` }}>
          {activeEntity?.name ?? "Entity"}
        </div>
        <div className="entity-marker enemy">SlimePatrol</div>
        <div className="camera-frame">Camera</div>
      </div>
      <div className="viewport-footer">
        <span>{activeModule} mode</span>
        {activeModule === "tilemap" ? <span>{tileTool}: {selectedTile?.name}</span> : null}
        <span>{catalog.packCount} packs</span>
        <span>{catalog.totalAssets} assets</span>
      </div>
    </section>
  );
}

function InspectorPanel({
  activeEntity,
  catalog,
  activeModule,
  paintedTiles,
  selectedTileId
}: {
  activeEntity?: EditorEntity;
  catalog: { totalAssets: number; packCount: number };
  activeModule: EditorModuleId;
  paintedTiles: Record<string, PaintedTile>;
  selectedTileId: number;
}) {
  const selectedTile = tilePalette.find((tile) => tile.id === selectedTileId) ?? tilePalette[0];
  const collisionSummary = Object.values(paintedTiles).reduce<Record<string, number>>((summary, tile) => {
    summary[tile.collision] = (summary[tile.collision] ?? 0) + 1;
    return summary;
  }, {});

  return (
    <aside className="editor-panel inspector-panel">
      <PanelTitle icon={<Settings size={15} />} title="Inspector" />
      <div className="inspector-card">
        <label>Name</label>
        <strong>{activeEntity?.name}</strong>
      </div>
      <div className="property-grid">
        <Property label="Type" value={activeEntity?.type ?? "entity"} />
        <Property label="Layer" value={activeEntity?.layer ?? "Default"} />
        <Property label="X" value={activeEntity?.x ?? 0} />
        <Property label="Y" value={activeEntity?.y ?? 0} />
      </div>
      <div className="inspector-card">
        <label>Components</label>
        <div className="component-stack">
          <span>Transform2D</span>
          <span>SpriteRenderer</span>
          <span>Collider2D</span>
          <span>StateMachine</span>
        </div>
      </div>
      <div className="health-mini">
        <Property label="Packs" value={catalog.packCount} />
        <Property label="Assets" value={catalog.totalAssets} />
      </div>
      {activeModule === "tilemap" ? (
        <div className="inspector-card">
          <label>Tilemap Rules</label>
          <div className="component-stack">
            <span>Selected: {selectedTile?.name}</span>
            <span>Collision: {selectedTile?.collision}</span>
            <span>Painted: {Object.keys(paintedTiles).length}</span>
            {Object.entries(collisionSummary).map(([collision, count]) => (
              <span key={collision}>{collision}: {count}</span>
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
}

function TilemapPaintGrid({
  paintedTiles,
  onPaintTile
}: {
  paintedTiles: Record<string, PaintedTile>;
  onPaintTile: (x: number, y: number) => void;
}) {
  const cells = [];
  for (let y = 0; y < 12; y += 1) {
    for (let x = 0; x < 20; x += 1) {
      const key = tileKey(x, y);
      const paintedTile = paintedTiles[key];
      const definition = tilePalette.find((tile) => tile.id === paintedTile?.tileId);
      cells.push(
        <button
          key={key}
          className={`paint-cell ${paintedTile ? "painted" : ""}`}
          style={definition ? { backgroundColor: definition.color } : undefined}
          onClick={() => onPaintTile(x, y)}
          title={`${x}, ${y}${definition ? ` - ${definition.name} (${definition.collision})` : ""}`}
        >
          {paintedTile?.collision === "death" ? "!" : paintedTile?.collision === "ladder" ? "H" : ""}
        </button>
      );
    }
  }

  return <div className="tilemap-paint-grid">{cells}</div>;
}

function TilemapDock({
  selectedTileId,
  onSelectTile,
  tileTool,
  onSelectTool,
  paintedTiles
}: {
  selectedTileId: number;
  onSelectTile: (tileId: number) => void;
  tileTool: TileTool;
  onSelectTool: (tool: TileTool) => void;
  paintedTiles: Record<string, PaintedTile>;
}) {
  return (
    <section className="editor-panel tilemap-dock">
      <PanelTitle icon={<Grid3X3 size={15} />} title="Tile Palette" />
      <div className="tile-tools">
        {(["paint", "erase", "fill"] as const).map((tool) => (
          <button key={tool} className={tileTool === tool ? "active" : ""} onClick={() => onSelectTool(tool)}>
            {tool}
          </button>
        ))}
      </div>
      <div className="tile-palette-grid">
        {tilePalette.map((tile) => (
          <button
            key={tile.id}
            className={selectedTileId === tile.id ? "active" : ""}
            onClick={() => onSelectTile(tile.id)}
          >
            <span style={{ backgroundColor: tile.color }} />
            <strong>{tile.name}</strong>
            <small>{tile.collision}</small>
          </button>
        ))}
      </div>
      <small>{Object.keys(paintedTiles).length} painted cells in the current chunk.</small>
    </section>
  );
}

function AssetDock({
  packs,
  query,
  onQueryChange,
  totalAssets
}: {
  packs: readonly AssetPackSummary[];
  query: string;
  onQueryChange: (query: string) => void;
  totalAssets: number;
}) {
  return (
    <section className="editor-panel asset-dock">
      <PanelTitle icon={<Grid3X3 size={15} />} title="Assets" />
      <div className="mini-search">
        <Search size={14} />
        <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search assets" />
      </div>
      <div className="asset-pack-row">
        {packs.slice(0, 7).map((pack) => (
          <div key={pack.id} className="mini-pack">
            <img src={getLauncherAssetUrl(pack.coverPath)} alt="" />
            <strong>{pack.title.replace("Superpowers ", "").replace(" Asset Pack", "")}</strong>
            <span>{pack.assetCount}</span>
          </div>
        ))}
      </div>
      <small>{totalAssets} indexed assets available to editor tools.</small>
    </section>
  );
}

function FeaturePanel({ activeModule }: { activeModule: EditorModuleId }) {
  const featureMap: Record<EditorModuleId, readonly string[]> = {
    scene: ["Move", "Rotate", "Scale", "Snap", "Grid", "Prefab", "Undo/Redo"],
    tilemap: ["Terrain Brush", "Random Brush", "Bucket", "Collision Tiles", "Auto Tile", "Chunk Preview"],
    assets: ["Tags", "Favorites", "Search", "Preview", "Dependencies", "Install Pack"],
    sprite: ["Atlas Import", "Auto Slice", "Pivot", "Hitbox", "Hurtbox", "Origin"],
    animation: ["Timeline", "State Machine", "Events", "Loop", "Reverse", "Ping Pong"],
    physics: ["Gravity", "Mass", "Friction", "Damping", "Impulse", "Joints"],
    audio: ["Music", "Effects", "Mixer", "Groups", "Reverb", "Filters"],
    ai: ["Patrol", "Chase", "Attack", "Flee", "Wait", "Boss Phases"],
    dialogue: ["NPC", "Text", "Choice", "Event", "Reward", "Conditions"],
    quest: ["Main", "Side", "Daily", "Repeatable", "Tutorial", "Rewards"],
    inventory: ["Weapons", "Armor", "Consumables", "Currency", "Rarity", "Stacks"],
    profiler: ["FPS", "CPU", "GPU", "Draw Calls", "Entities", "System Time"]
  };

  return (
    <section className="editor-panel feature-panel">
      <PanelTitle icon={<Cpu size={15} />} title="Feature Matrix" />
      <div className="feature-grid">
        {featureMap[activeModule].map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
      </div>
    </section>
  );
}

function ConsolePanel() {
  return (
    <section className="editor-panel console-panel">
      <PanelTitle icon={<Activity size={15} />} title="Console" />
      {consoleMessages.map((message) => (
        <div key={`${message.source}-${message.message}`} className={`console-row ${message.level}`}>
          <span>{message.source}</span>
          <p>{message.message}</p>
        </div>
      ))}
    </section>
  );
}

function PanelTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="panel-title">
      {icon}
      <strong>{title}</strong>
    </div>
  );
}

function Property({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="property">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EditorState({ title, detail }: { title: string; detail: string }) {
  return (
    <main className="editor-state">
      <Sparkles size={34} />
      <h1>{title}</h1>
      <p>{detail}</p>
    </main>
  );
}

function groupModules() {
  const groups = new Map<string, typeof editorModules>();
  for (const module of editorModules) {
    groups.set(module.group, [...(groups.get(module.group) ?? []), module]);
  }
  return [...groups.entries()];
}

function createInitialTilemap(): Record<string, PaintedTile> {
  const tiles: Record<string, PaintedTile> = {};

  for (let x = 1; x < 18; x += 1) {
    tiles[tileKey(x, 10)] = { tileId: 1, collision: "solid" };
  }
  for (let x = 9; x < 15; x += 1) {
    tiles[tileKey(x, 6)] = { tileId: 3, collision: "solid" };
  }
  tiles[tileKey(4, 9)] = { tileId: 4, collision: "slope" };
  tiles[tileKey(5, 9)] = { tileId: 4, collision: "slope" };
  tiles[tileKey(2, 11)] = { tileId: 5, collision: "water" };
  tiles[tileKey(3, 11)] = { tileId: 5, collision: "water" };
  tiles[tileKey(16, 9)] = { tileId: 8, collision: "trigger" };

  return tiles;
}

function applyTileEdit(
  current: Record<string, PaintedTile>,
  x: number,
  y: number,
  selectedTileId: number,
  tool: TileTool
): Record<string, PaintedTile> {
  if (tool === "fill") {
    const selectedTile = tilePalette.find((tile) => tile.id === selectedTileId) ?? tilePalette[0];
    const next: Record<string, PaintedTile> = {};
    for (let fillX = 0; fillX < 20; fillX += 1) {
      next[tileKey(fillX, y)] = {
        tileId: selectedTile?.id ?? selectedTileId,
        collision: selectedTile?.collision ?? "solid"
      };
    }
    return { ...current, ...next };
  }

  const key = tileKey(x, y);
  if (tool === "erase") {
    const { [key]: _removed, ...next } = current;
    return next;
  }

  const selectedTile = tilePalette.find((tile) => tile.id === selectedTileId) ?? tilePalette[0];
  return {
    ...current,
    [key]: {
      tileId: selectedTile?.id ?? selectedTileId,
      collision: selectedTile?.collision ?? "solid"
    }
  };
}

function tileKey(x: number, y: number) {
  return `${x}:${y}`;
}
