import builtInSprigImageSrc from "./assets/sprig-player.webp?inline";
import type {
  ResolvedSprigCompanion,
  ResolvedSprigPlayerConfig,
  SprigCompanion,
  SprigPlayerConfig,
} from "./types";

const defaultColors = {
  ink: "#4e3c6a",
  accent: "#d56f9f",
  accentStrong: "#9a5bb0",
  lavender: "#ddd2f4",
  mint: "#cfe8d9",
  cream: "#fffaf1",
  focus: "#7555a3",
} as const;

const defaultLayout = {
  desktopMaxWidth: "820px",
  desktopBottom: "14px",
  desktopClearance: "132px",
  mobileBottom: "calc(68px + env(safe-area-inset-bottom))",
  mobileClearance: "198px",
  reservePageSpace: true,
} as const;

const defaultAnimation = {
  intensity: "medium",
  restDuration: "3.6s",
  danceDuration: "680ms",
  confettiDuration: "1100ms",
} as const;

const defaultFeatures = {
  artwork: true,
  playlist: true,
  volume: true,
} as const;

const defaultImageLayout = {
  desktopSize: "122px",
  desktopLeft: "4px",
  desktopBottom: "-1px",
  mobileSize: "88px",
  mobileLeft: "-2px",
  mobileBottom: "0px",
  compactSize: "79px",
  compactLeft: "-6px",
  compactBottom: "0px",
  objectFit: "contain",
  transformOrigin: "50% 80%",
} as const;

const defaultDialogue = {
  paused: "Resting between songs",
  playing: "Tiny dance party!",
  unavailable: "This track needs a tiny technical pause.",
} as const;

const defaultConfetti = [
  { color: "#f5ba5d", x: "-42px", y: "-48px", delay: "0ms", rotation: "180deg" },
  { color: "#ec9db5", x: "-18px", y: "-62px", delay: "35ms", rotation: "-210deg" },
  { color: "#b778b8", x: "8px", y: "-68px", delay: "70ms", rotation: "240deg" },
  { color: "#7bb9ac", x: "34px", y: "-55px", delay: "105ms", rotation: "-190deg" },
  { color: "#d5e77e", x: "50px", y: "-34px", delay: "140ms", rotation: "260deg" },
  { color: "#f6a8b9", x: "45px", y: "-8px", delay: "175ms", rotation: "-230deg" },
  { color: "#a890cf", x: "24px", y: "-46px", delay: "55ms", rotation: "205deg" },
  { color: "#efc56e", x: "-34px", y: "-22px", delay: "125ms", rotation: "-250deg" },
] as const;

function resolveCompanion(companion: SprigCompanion | undefined): ResolvedSprigCompanion {
  const selected = companion ?? { type: "sprig" as const };
  const isBuiltInSprig = selected.type === "sprig";

  return {
    type: selected.type,
    name: selected.name ?? "Sprig",
    imageSrc:
      selected.imageSrc ?? (isBuiltInSprig ? builtInSprigImageSrc : ""),
    imageAlt:
      selected.imageAlt ??
      "Sprig, a cheerful green music sprout wearing pink and lavender headphones",
    dialogue: {
      ...defaultDialogue,
      ...selected.dialogue,
    },
    effects: {
      notes: selected.effects?.notes ?? true,
      trackChangeConfetti: selected.effects?.trackChangeConfetti ?? true,
    },
    motion: {
      idle: selected.motion?.idle ?? "gentle-bob",
      dance: selected.motion?.dance ?? "sprig-bounce",
    },
    imageLayout: {
      ...defaultImageLayout,
      ...selected.imageLayout,
    },
  };
}

function validateConfig(config: SprigPlayerConfig) {
  if (config.tracks.length === 0) {
    throw new TypeError("Sprig Player requires at least one track.");
  }

  const ids = new Set<string>();
  for (const track of config.tracks) {
    if (!track.id.trim() || !track.title.trim() || !track.artist.trim() || !track.audioSrc.trim()) {
      throw new TypeError("Every Sprig Player track needs an id, title, artist, and audioSrc.");
    }
    if (ids.has(track.id)) {
      throw new TypeError(`Sprig Player track ids must be unique: ${track.id}`);
    }
    ids.add(track.id);
    if (track.duration !== undefined && (!Number.isFinite(track.duration) || track.duration < 0)) {
      throw new TypeError(`Sprig Player track duration must be a non-negative number: ${track.id}`);
    }
  }

  if (config.storage && config.storage.mode !== "none" && !config.storage.key.trim()) {
    throw new TypeError("Sprig Player storage needs a non-empty key.");
  }

  if (config.companion?.type === "custom-image") {
    if (
      !config.companion.name.trim() ||
      !config.companion.imageSrc.trim() ||
      !config.companion.imageAlt.trim()
    ) {
      throw new TypeError(
        "A custom Sprig Player companion needs a name, imageSrc, and imageAlt.",
      );
    }
  }
}

export function defineSprigPlayerConfig<const Config extends SprigPlayerConfig>(
  config: Config,
): Config {
  return config;
}

export function resolveSprigPlayerConfig(
  config: SprigPlayerConfig,
): ResolvedSprigPlayerConfig {
  validateConfig(config);
  const requestedVolume = config.defaultVolume ?? 0.72;
  const defaultVolume = Number.isFinite(requestedVolume)
    ? Math.min(1, Math.max(0, requestedVolume))
    : 0.72;

  return {
    theme: config.theme ?? "sprig-player",
    position: config.position ?? "bottom",
    storage: config.storage ?? { mode: "none" },
    defaultVolume,
    companion: resolveCompanion(config.companion),
    colors: { ...defaultColors, ...config.colors },
    layout: { ...defaultLayout, ...config.layout },
    animation: { ...defaultAnimation, ...config.animation },
    features: { ...defaultFeatures, ...config.features },
    musicalNotes: config.musicalNotes ?? ["♪", "♫", "✦"],
    confetti: config.confetti ?? defaultConfetti,
    tracks: config.tracks,
  };
}

export { builtInSprigImageSrc };
