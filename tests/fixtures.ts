import { defineSprigPlayerConfig } from "../src/config";

export const demoTracks = [
  {
    id: "demo-one",
    title: "Demo One",
    artist: "Maple",
    audioSrc: "/demo-one.mp3",
    artwork: {
      src: "/demo-one.webp",
      alt: "Pastel demo artwork",
    },
    duration: 90,
  },
  {
    id: "demo-two",
    title: "Demo Two",
    artist: "Ember",
    audioSrc: "/demo-two.mp3",
    artwork: {
      src: "/demo-two.webp",
      alt: "Glowing demo artwork",
    },
    duration: 120,
  },
] as const;

export const localStorageConfig = defineSprigPlayerConfig({
  theme: "test-confetti",
  storage: { mode: "local", key: "sprig-player:test:v1" },
  defaultVolume: 0.72,
  companion: { type: "sprig" },
  tracks: demoTracks,
});

export const noStorageConfig = defineSprigPlayerConfig({
  storage: { mode: "none" },
  companion: { type: "sprig" },
  tracks: demoTracks,
});
