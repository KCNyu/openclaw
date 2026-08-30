import { expect, it } from "vitest";
import type { CachedPluginState } from "./loader.js";
import {
  fullWorkspacePluginLoaderCacheState,
  markPluginRegistryRetired,
  pluginLoaderCacheState,
} from "./registry-lifecycle.js";

it("retires all matching registry snapshots and preserves unrelated registrations", () => {
  const old = { registry: {} } as CachedPluginState;
  const active = { registry: {} } as CachedPluginState;
  const caches = [pluginLoaderCacheState, fullWorkspacePluginLoaderCacheState];
  try {
    for (const cache of caches) {
      cache.set("first", old);
      cache.set("second", { ...old });
      cache.set("current", active);
    }
    markPluginRegistryRetired(old.registry);
    for (const cache of caches) {
      expect(cache.get("first")).toBeUndefined();
      expect(cache.get("second")).toBeUndefined();
      expect(cache.get("current")).toBe(active);
    }
  } finally {
    for (const cache of caches) {
      cache.clear();
    }
  }
});
