import type { SprigPlayerStorage } from "./types";

export type StoredPlayerState = Readonly<{
  trackIndex: number;
  currentTime: number;
  volume: number;
}>;

function resolveBrowserStorage(config: SprigPlayerStorage): Storage | null {
  if (typeof window === "undefined" || config.mode === "none") return null;
  return config.mode === "local" ? window.localStorage : window.sessionStorage;
}

export function readStoredPlayerState(
  config: SprigPlayerStorage,
  trackCount: number,
  defaultVolume: number,
): StoredPlayerState {
  const fallback = { trackIndex: 0, currentTime: 0, volume: defaultVolume };
  const storage = resolveBrowserStorage(config);
  if (!storage || config.mode === "none") return fallback;

  try {
    const saved = storage.getItem(config.key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved) as Partial<StoredPlayerState>;
    return {
      trackIndex:
        Number.isInteger(parsed.trackIndex) &&
        Number(parsed.trackIndex) >= 0 &&
        Number(parsed.trackIndex) < trackCount
          ? Number(parsed.trackIndex)
          : 0,
      currentTime:
        typeof parsed.currentTime === "number" &&
        Number.isFinite(parsed.currentTime) &&
        parsed.currentTime > 0
          ? parsed.currentTime
          : 0,
      volume:
        typeof parsed.volume === "number" &&
        Number.isFinite(parsed.volume) &&
        parsed.volume >= 0 &&
        parsed.volume <= 1
          ? parsed.volume
          : defaultVolume,
    };
  } catch {
    return fallback;
  }
}

export function writeStoredPlayerState(
  config: SprigPlayerStorage,
  state: StoredPlayerState,
): boolean {
  const storage = resolveBrowserStorage(config);
  if (!storage || config.mode === "none") return false;

  try {
    storage.setItem(config.key, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
