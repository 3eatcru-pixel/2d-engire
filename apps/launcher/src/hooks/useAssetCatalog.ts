import { useEffect, useState } from "react";
import { loadAssetCatalog } from "../services/assetCatalogService";
import type { AssetCatalog } from "../types/assets";

export function useAssetCatalog() {
  const [catalog, setCatalog] = useState<AssetCatalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    loadAssetCatalog()
      .then((loadedCatalog) => {
        if (active) {
          setCatalog(loadedCatalog);
          setError(null);
        }
      })
      .catch((unknownError) => {
        if (active) {
          setError(unknownError instanceof Error ? unknownError.message : "Failed to load catalog.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { catalog, error, loading };
}
