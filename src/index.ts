"use client";

import "./styles.css";

export { builtInSprigImageSrc, defineSprigPlayerConfig, resolveSprigPlayerConfig } from "./config";
export { formatTime } from "./formatTime";
export { SprigPlayer, default } from "./SprigPlayer";
export {
  readStoredPlayerState,
  writeStoredPlayerState,
  type StoredPlayerState,
} from "./storage";
export type {
  BuiltInSprigCompanion,
  CustomImageSprigCompanion,
  ResolvedSprigCompanion,
  ResolvedSprigPlayerConfig,
  SprigCompanion,
  SprigCompanionDialogue,
  SprigCompanionEffects,
  SprigCompanionImageLayout,
  SprigCompanionMotion,
  SprigConfettiPiece,
  SprigPlayerAnimation,
  SprigPlayerColors,
  SprigPlayerConfig,
  SprigPlayerError,
  SprigPlayerFeatures,
  SprigPlayerLayout,
  SprigPlayerProps,
  SprigPlayerStorage,
  SprigTrack,
  SprigTrackArtwork,
} from "./types";
