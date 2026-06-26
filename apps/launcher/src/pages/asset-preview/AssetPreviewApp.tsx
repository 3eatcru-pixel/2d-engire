import { useEffect, useMemo, useState } from "react";
import {
  Boxes,
  CheckCircle2,
  Database,
  Filter,
  Image,
  Layers3,
  PackageOpen,
  Search,
  ShieldCheck,
  Tags
} from "lucide-react";
import { useAssetCatalog } from "../../hooks/useAssetCatalog";
import {
  getLauncherAssetUrl,
  loadAssetManifest
} from "../../services/assetCatalogService";
import type { AssetFile, AssetManifest, AssetPackSummary } from "../../types/assets";

export function AssetPreviewApp() {
  const { catalog, error, loading } = useAssetCatalog();
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");
  const [query, setQuery] = useState("");
  const [manifest, setManifest] = useState<AssetManifest | null>(null);
  const [manifestError, setManifestError] = useState<string | null>(null);

  const selectedPack = useMemo(() => {
    if (!catalog) return null;
    return catalog.packs.find((pack) => pack.id === selectedPackId) ?? catalog.packs[0] ?? null;
  }, [catalog, selectedPackId]);

  useEffect(() => {
    if (!catalog || selectedPackId) return;
    setSelectedPackId(catalog.packs[0]?.id ?? null);
  }, [catalog, selectedPackId]);

  useEffect(() => {
    if (!selectedPack) return;
    let active = true;
    setManifest(null);
    setManifestError(null);

    loadAssetManifest(selectedPack.manifestPath)
      .then((loadedManifest) => {
        if (active) setManifest(loadedManifest);
      })
      .catch((unknownError) => {
        if (active) {
          setManifestError(
            unknownError instanceof Error ? unknownError.message : "Failed to load manifest."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [selectedPack]);

  const categories = useMemo(() => collectKeys(catalog?.packs, "categories"), [catalog]);
  const roles = useMemo(() => collectKeys(catalog?.packs, "roles"), [catalog]);
  const filteredPacks = useMemo(() => {
    if (!catalog) return [];
    return catalog.packs.filter((pack) => {
      const matchesCategory = selectedCategory === "all" || Boolean(pack.categories[selectedCategory]);
      const matchesRole = selectedRole === "all" || Boolean(pack.roles[selectedRole]);
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        pack.title.toLowerCase().includes(normalizedQuery) ||
        pack.id.toLowerCase().includes(normalizedQuery) ||
        pack.author.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesRole && matchesQuery;
    });
  }, [catalog, query, selectedCategory, selectedRole]);

  const visibleAssets = useMemo(() => {
    if (!manifest) return [];
    return manifest.files
      .filter((asset) => selectedCategory === "all" || asset.category === selectedCategory)
      .filter((asset) => selectedRole === "all" || asset.role === selectedRole)
      .filter((asset) => asset.kind === "image")
      .slice(0, 36);
  }, [manifest, selectedCategory, selectedRole]);

  if (loading) return <ShellState title="Loading asset catalog" detail="Reading launcher metadata." />;
  if (error) return <ShellState title="Catalog unavailable" detail={error} />;
  if (!catalog) return <ShellState title="No catalog" detail="Run npm run launcher:sync-assets." />;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">BC</div>
          <div>
            <strong>BeatCru</strong>
            <span>Asset Lab</span>
          </div>
        </div>

        <div className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search packs"
          />
        </div>

        <FilterGroup
          title="Category"
          value={selectedCategory}
          options={categories}
          onChange={setSelectedCategory}
        />
        <FilterGroup title="Role" value={selectedRole} options={roles} onChange={setSelectedRole} />
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <h1>Asset Package Test Harness</h1>
            <p>Validate covers, categories, roles, rules, and installable metadata.</p>
          </div>
          <div className="status-chip">
            <CheckCircle2 size={16} />
            {catalog.packCount} packs synced
          </div>
        </header>

        <section className="metrics-grid">
          <Metric icon={<PackageOpen size={18} />} label="Packages" value={catalog.packCount} />
          <Metric icon={<Database size={18} />} label="Assets" value={catalog.totalAssets} />
          <Metric icon={<ShieldCheck size={18} />} label="License" value="CC0" />
          <Metric icon={<Layers3 size={18} />} label="Categories" value={categories.length} />
        </section>

        <section className="content-grid">
          <div className="pack-list" aria-label="Asset packages">
            {filteredPacks.map((pack) => (
              <PackCard
                key={pack.id}
                pack={pack}
                selected={pack.id === selectedPack?.id}
                onSelect={() => setSelectedPackId(pack.id)}
              />
            ))}
          </div>

          <div className="details-panel">
            {selectedPack ? (
              <PackDetails
                pack={selectedPack}
                manifest={manifest}
                error={manifestError}
                assets={visibleAssets}
              />
            ) : (
              <ShellState title="No pack selected" detail="Choose a package from the list." compact />
            )}
          </div>
        </section>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="metric">
      <span>{icon}</span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  value,
  options,
  onChange
}: {
  title: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="filter-group">
      <div className="filter-title">
        <Filter size={14} />
        {title}
      </div>
      <button className={value === "all" ? "active" : ""} onClick={() => onChange("all")}>
        All
      </button>
      {options.map((option) => (
        <button key={option} className={value === option ? "active" : ""} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function PackCard({
  pack,
  selected,
  onSelect
}: {
  pack: AssetPackSummary;
  selected: boolean;
  onSelect: () => void;
}) {
  const coverUrl = getLauncherAssetUrl(pack.coverPath);
  const topCategory = getTopKey(pack.categories);

  return (
    <button className={`pack-card ${selected ? "selected" : ""}`} onClick={onSelect}>
      <div className="cover-frame">{coverUrl ? <img src={coverUrl} alt="" /> : <Image size={24} />}</div>
      <div className="pack-copy">
        <strong>{pack.title}</strong>
        <span>{pack.assetCount} assets</span>
        <small>{topCategory}</small>
      </div>
    </button>
  );
}

function PackDetails({
  pack,
  manifest,
  error,
  assets
}: {
  pack: AssetPackSummary;
  manifest: AssetManifest | null;
  error: string | null;
  assets: readonly AssetFile[];
}) {
  const coverUrl = getLauncherAssetUrl(pack.coverPath);

  return (
    <div className="pack-details">
      <div className="details-hero">
        <div className="details-cover">{coverUrl ? <img src={coverUrl} alt="" /> : <Image size={32} />}</div>
        <div>
          <h2>{pack.title}</h2>
          <p>{pack.packageName}</p>
          <div className="tag-row">
            <span>{pack.license}</span>
            <span>{formatBytes(pack.totalBytes)}</span>
            <span>{pack.author}</span>
          </div>
        </div>
      </div>

      <div className="summary-columns">
        <Summary title="Categories" data={pack.categories} />
        <Summary title="Roles" data={pack.roles} />
      </div>

      {error ? <ShellState title="Manifest error" detail={error} compact /> : null}
      {!manifest && !error ? <ShellState title="Loading manifest" detail="Preparing asset preview." compact /> : null}

      {manifest ? (
        <div className="asset-strip">
          <div className="section-title">
            <Tags size={16} />
            Previewable assets
          </div>
          <div className="asset-grid">
            {assets.map((asset) => (
              <AssetTile key={asset.id} asset={asset} packId={pack.id} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Summary({ title, data }: { title: string; data: Record<string, number> }) {
  return (
    <div className="summary">
      <h3>{title}</h3>
      {Object.entries(data)
        .sort(([, left], [, right]) => right - left)
        .slice(0, 8)
        .map(([key, value]) => (
          <div key={key} className="summary-row">
            <span>{key}</span>
            <strong>{value}</strong>
          </div>
        ))}
    </div>
  );
}

function AssetTile({ asset, packId }: { asset: AssetFile; packId: string }) {
  const src = getLauncherAssetUrl(`${packId}/${asset.path}`);
  return (
    <div className="asset-tile" title={asset.id}>
      {src ? <img src={src} alt="" loading="lazy" /> : null}
      <span>{asset.role}</span>
    </div>
  );
}

function ShellState({ title, detail, compact = false }: { title: string; detail: string; compact?: boolean }) {
  return (
    <div className={compact ? "state compact" : "state"}>
      <Boxes size={compact ? 24 : 36} />
      <h2>{title}</h2>
      <p>{detail}</p>
    </div>
  );
}

function collectKeys(packs: readonly AssetPackSummary[] | undefined, field: "categories" | "roles") {
  const keys = new Set<string>();
  for (const pack of packs ?? []) {
    for (const key of Object.keys(pack[field])) keys.add(key);
  }
  return [...keys].sort();
}

function getTopKey(record: Record<string, number>) {
  return Object.entries(record).sort(([, left], [, right]) => right - left)[0]?.[0] ?? "uncategorized";
}

function formatBytes(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
