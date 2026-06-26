import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  copyDirectory,
  createManifest,
  ensureCleanDirectory,
  paths,
  sourcePacks,
  writeJson
} from "./package-utils.mjs";

mkdirSync(paths.packageRoot, { recursive: true });
const catalog = [];

for (const pack of sourcePacks) {
  if (!existsSync(pack.sourcePath)) {
    throw new Error(`Missing asset source: ${pack.sourcePath}`);
  }

  const packageDirectory = join(paths.packageRoot, pack.id);
  ensureCleanDirectory(packageDirectory);
  copyDirectory(pack.sourcePath, join(packageDirectory, "assets"));

  const manifest = createManifest(pack, packageDirectory);
  catalog.push({
    id: manifest.id,
    packageName: manifest.packageName,
    title: manifest.title,
    author: manifest.author,
    license: manifest.license,
    coverAssetId: manifest.coverAssetId,
    coverPath: `${pack.id}/${manifest.coverPath}`,
    manifestPath: `${pack.id}/manifest.json`,
    assetCount: manifest.assetCount,
    totalBytes: manifest.totalBytes,
    categories: manifest.categories,
    roles: manifest.roles
  });

  writeJson(join(packageDirectory, "manifest.json"), manifest);
  writeJson(join(packageDirectory, "package.json"), {
    name: pack.packageName,
    version: "0.0.1",
    private: true,
    type: "module",
    description: `${pack.title} packaged for BeatCru Engine.`,
    license: pack.license,
    files: ["assets", "manifest.json", "README.md"],
    exports: {
      "./manifest": "./manifest.json"
    },
    beatcru: {
      assetPack: true,
      manifest: "manifest.json"
    }
  });

  writeFileSync(
    join(packageDirectory, "README.md"),
    `# ${pack.title}

Package: \`${pack.packageName}\`

License: ${pack.license}

This package is generated from local source assets and can be installed into a BeatCru project with:

\`\`\`bash
npm run assets:install -- ${pack.id} ./examples/my-game/assets
\`\`\`

Asset count: ${manifest.assetCount}
Total bytes: ${manifest.totalBytes}
`
  );
}

writeJson(join(paths.packageRoot, "catalog.json"), {
  schemaVersion: 1,
  generatedFrom: "assets para jogos 2d/assets packs",
  packCount: catalog.length,
  totalAssets: catalog.reduce((total, pack) => total + pack.assetCount, 0),
  totalBytes: catalog.reduce((total, pack) => total + pack.totalBytes, 0),
  packs: catalog
});

console.log(`Generated ${sourcePacks.length} asset packages in ${paths.packageRoot}`);
