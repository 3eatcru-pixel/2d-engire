import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const paths = {
  repoRoot,
  sourceRoot: join(repoRoot, "assets para jogos 2d", "assets packs"),
  packageRoot: join(repoRoot, "asset-packs")
};

export const sourcePacks = [
  {
    id: "kenney-platformer-complete",
    packageName: "@beatcru-assets/kenney-platformer-complete",
    title: "Kenney Platformer Art Complete Pack",
    author: "Kenney",
    license: "CC0-1.0",
    sourcePath: join(paths.sourceRoot, "Platformer Art Complete Pack"),
    includeRootFiles: true
  },
  ...[
    "backgrounds",
    "medieval-fantasy",
    "ninja-adventure",
    "prehistoric-platformer",
    "rpg-battle-system",
    "space-shooter",
    "top-down-shooter",
    "western-fps-2d"
  ].map((packId) => ({
    id: `superpowers-${packId}`,
    packageName: `@beatcru-assets/superpowers-${packId}`,
    title: `Superpowers ${toTitle(packId)} Asset Pack`,
    author: "Sparklin Labs / Pixel-boy",
    license: "CC0-1.0",
    sourcePath: join(paths.sourceRoot, "superpowers-asset-packs-master", packId),
    includeRootFiles: true
  }))
];

export function toTitle(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => `${part[0]?.toUpperCase() ?? ""}${part.slice(1)}`)
    .join(" ");
}

export function ensureCleanDirectory(path) {
  if (existsSync(path)) {
    rmSync(path, { recursive: true, force: true });
  }
  mkdirSync(path, { recursive: true });
}

export function copyDirectory(source, destination) {
  mkdirSync(dirname(destination), { recursive: true });
  cpSync(source, destination, {
    recursive: true,
    filter: (sourcePath) => !sourcePath.split(/[\\/]/).includes(".git")
  });
}

export function listFiles(root) {
  const files = [];
  const visit = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.name === ".git") continue;
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) {
        visit(fullPath);
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
  };

  visit(root);
  return files;
}

export function createManifest(pack, packageDirectory) {
  const assetRoot = join(packageDirectory, "assets");
  const files = listFiles(assetRoot).map((filePath) => {
    const assetPath = normalizePath(relative(packageDirectory, filePath));
    const assetRelativePath = normalizePath(relative(assetRoot, filePath));
    const kind = classifyAsset(filePath);
    const category = inferCategory(assetRelativePath, kind, pack);
    const role = inferRole(assetRelativePath, kind, category);
    const tags = inferTags(assetRelativePath, kind, category, role);
    const rules = inferRules(assetRelativePath, kind, category, role);
    const dimensions = readDimensions(filePath, kind);

    return {
      id: normalizeId(assetRelativePath),
      kind,
      category,
      role,
      tags,
      rules,
      path: assetPath,
      bytes: statSync(filePath).size,
      ...(dimensions ? { dimensions } : {})
    };
  });
  const cover = chooseCover(files);
  const categories = summarize(files, "category");
  const roles = summarize(files, "role");

  return {
    schemaVersion: 2,
    id: pack.id,
    packageName: pack.packageName,
    title: pack.title,
    author: pack.author,
    license: pack.license,
    coverAssetId: cover?.id,
    coverPath: cover?.path,
    assetCount: files.length,
    totalBytes: files.reduce((total, file) => total + file.bytes, 0),
    categories,
    roles,
    files
  };
}

export function writeJson(path, value) {
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

export function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

export function normalizePath(path) {
  return path.replaceAll("\\", "/");
}

function normalizeId(path) {
  return normalizePath(path)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");
}

function classifyAsset(path) {
  const extension = basename(path).toLowerCase().split(".").pop();
  if (["png", "jpg", "jpeg", "gif", "webp"].includes(extension)) return "image";
  if (["wav", "ogg", "mp3", "flac"].includes(extension)) return "audio";
  if (["tmx", "tsx", "json", "xml"].includes(extension)) return "data";
  if (["txt", "md", "license"].includes(extension)) return "document";
  return "binary";
}

function inferCategory(path, kind, pack) {
  const value = path.toLowerCase();
  if (kind === "audio") {
    if (value.includes("/music/") || value.includes("\\music\\") || value.includes("theme")) return "music";
    return "sound";
  }
  if (kind === "document") return "documentation";
  if (kind === "data") {
    if (value.includes("spritesheet") || value.endsWith(".xml")) return "atlas-data";
    return "data";
  }
  if (pack.id.includes("backgrounds") && kind === "image") return "background";
  if (value.includes("preview") || value.includes("sample")) return "preview";
  if (value.includes("/tile") || value.includes("\\tile") || value.includes("tiles_")) return "tileset";
  if (value.includes("/background") || value.includes("\\background") || value.includes("bg")) return "background";
  if (value.includes("/character") || value.includes("\\character") || value.includes("/player") || value.includes("playable")) return "character";
  if (value.includes("/enemy") || value.includes("\\enemy") || value.includes("/monster") || value.includes("\\monster")) return "enemy";
  if (value.includes("/item") || value.includes("\\item") || value.includes("/hud") || value.includes("\\hud")) return "item";
  if (value.includes("/particle") || value.includes("\\particle") || value.includes("/fx") || value.includes("\\fx")) return "effect";
  if (value.includes("/ui") || value.includes("\\ui") || value.includes("font") || value.includes("hud")) return "ui";
  if (value.includes("/building") || value.includes("\\building")) return "building";
  return kind === "image" ? "sprite" : "misc";
}

function inferRole(path, kind, category) {
  const value = path.toLowerCase();
  if (category === "preview") return "cover-candidate";
  if (kind === "audio") return category === "music" ? "music-track" : "sound-effect";
  if (kind === "document") return value.includes("license") ? "license" : "notes";
  if (kind === "data") return "metadata";
  if (value.includes("spritesheet") || value.includes("sheet")) return "atlas";
  if (value.endsWith(".gif")) return "animation-preview";
  if (category === "tileset") {
    if (value.includes("ladder")) return "climbable-tile";
    if (value.includes("liquidwater") || value.includes("water")) return "water-tile";
    if (value.includes("liquidlava") || value.includes("lava")) return "hazard-tile";
    if (value.includes("slope") || value.includes("hill") || value.includes("cliff")) return "slope-tile";
    if (value.includes("door")) return "door";
    if (value.includes("lock")) return "lock";
    if (value.includes("sign")) return "sign";
    return "solid-tile";
  }
  if (category === "background") return "parallax-layer";
  if (category === "character") return "playable-sprite";
  if (category === "enemy") return "enemy-sprite";
  if (category === "effect") return "particle";
  if (category === "ui") return "ui-element";
  if (category === "item") return "collectible-or-prop";
  if (category === "building") return "environment-prop";
  return "sprite";
}

function inferTags(path, kind, category, role) {
  const normalized = normalizePath(path).toLowerCase();
  const parts = normalized
    .replace(extname(normalized), "")
    .split(/[\/._\-\s]+/)
    .filter((part) => part.length > 1);
  const tags = new Set([kind, category, role]);

  for (const part of parts) {
    if (part.length <= 24) tags.add(part);
  }

  for (const token of ["idle", "walk", "run", "jump", "fall", "attack", "death", "hit", "coin", "key", "door", "water", "lava", "grass", "dirt", "stone", "snow", "sand", "space", "ninja", "medieval"]) {
    if (normalized.includes(token)) tags.add(token);
  }

  return [...tags].sort();
}

function inferRules(path, kind, category, role) {
  const value = path.toLowerCase();
  const rules = {
    usableInRuntime: ["image", "audio", "data"].includes(kind),
    usableInEditor: true,
    collision: "none",
    renderLayer: inferRenderLayer(category, role),
    animated: value.endsWith(".gif") || value.includes("anim") || /\d+$/.test(value.replace(extname(value), "")),
    installable: true
  };

  if (role === "solid-tile") rules.collision = "solid";
  if (role === "slope-tile") rules.collision = "slope";
  if (role === "water-tile") rules.collision = "water";
  if (role === "hazard-tile") rules.collision = "death";
  if (role === "climbable-tile") rules.collision = "ladder";
  if (role === "door" || role === "lock" || role === "sign") rules.collision = "trigger";

  return rules;
}

function inferRenderLayer(category, role) {
  if (category === "background") return "background";
  if (category === "tileset") return "terrain";
  if (category === "effect" || role === "particle") return "effects";
  if (category === "ui") return "hud";
  if (["character", "enemy", "item", "building", "sprite"].includes(category)) return "actors";
  return "none";
}

function chooseCover(files) {
  const candidates = [
    (file) => file.kind === "image" && /^assets\/preview/i.test(file.path),
    (file) => file.kind === "image" && /^assets\/sample/i.test(file.path),
    (file) => file.category === "preview" && file.path.toLowerCase().endsWith("preview.png"),
    (file) => file.category === "preview" && file.kind === "image",
    (file) => file.kind === "image" && file.path.toLowerCase().includes("cover"),
    (file) => file.kind === "image"
  ];

  for (const predicate of candidates) {
    const match = files.find(predicate);
    if (match) return match;
  }

  return undefined;
}

function summarize(files, field) {
  return files.reduce((summary, file) => {
    summary[file[field]] = (summary[file[field]] ?? 0) + 1;
    return summary;
  }, {});
}

function readDimensions(path, kind) {
  if (kind !== "image") return undefined;
  const extension = extname(path).toLowerCase();
  const buffer = readFileSync(path);

  if (extension === ".png" && buffer.length >= 24 && buffer.toString("ascii", 1, 4) === "PNG") {
    return {
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20)
    };
  }

  if (extension === ".gif" && buffer.length >= 10 && buffer.toString("ascii", 0, 3) === "GIF") {
    return {
      width: buffer.readUInt16LE(6),
      height: buffer.readUInt16LE(8)
    };
  }

  if ((extension === ".jpg" || extension === ".jpeg") && buffer.length > 4) {
    return readJpegDimensions(buffer);
  }

  return undefined;
}

function readJpegDimensions(buffer) {
  let offset = 2;
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) return undefined;
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return {
        width: buffer.readUInt16BE(offset + 7),
        height: buffer.readUInt16BE(offset + 5)
      };
    }
    offset += 2 + length;
  }

  return undefined;
}
