# Custom companion example

This Maple Was Here-inspired example is intentionally different from the built-in Sprig treatment: a larger custom DJ image, minimal information density, no artwork, no playlist, and no volume bar. DJ Neil is an example shape only; his image is not a package default and must be supplied by the site owner.

## `sprig-player.config.ts`

```ts
import { defineSprigPlayerConfig } from "@maple-and-ember/sprig-player";

export const sprigPlayerConfig = defineSprigPlayerConfig({
  theme: "custom-site-dj",
  storage: {
    mode: "session",
    key: "sprig-player:custom-site-dj:v1",
  },
  defaultVolume: 0.78,
  companion: {
    type: "custom-image",
    name: "DJ Neil",
    imageSrc: "/sprig-player/companions/dj-neil-player.webp",
    imageAlt: "DJ Neil, a round gray cat wearing pink and lavender headphones",
    dialogue: {
      paused: "DJ Neil is ready",
      playing: "DJ paws on the decks!",
      unavailable: "DJ Neil needs a tiny technical pause.",
    },
    effects: { notes: true, trackChangeConfetti: true },
    motion: { idle: "gentle-bob", dance: "dj-bounce" },
    imageLayout: {
      desktopSize: "158px",
      desktopLeft: "-28px",
      desktopBottom: "-9px",
      mobileSize: "118px",
      mobileLeft: "-10px",
      mobileBottom: "-7px",
      compactSize: "109px",
      compactLeft: "-14px",
      compactBottom: "-7px",
      transformOrigin: "50% 75%",
    },
  },
  features: {
    artwork: false,
    playlist: false,
    volume: false,
  },
  colors: {
    ink: "#402a52",
    accent: "#cb5a9e",
    accentStrong: "#a547a8",
    lavender: "#e8d9f4",
    mint: "#deeee7",
    cream: "#fff9f5",
    focus: "#77418e",
  },
  layout: {
    desktopMaxWidth: "680px",
    reservePageSpace: true,
  },
  animation: {
    restDuration: "3.8s",
    danceDuration: "640ms",
  },
  tracks: [
    {
      id: "site-song",
      title: "Site Song",
      artist: "Your Artist",
      audioSrc: "/sprig-player/audio/site-song.mp3",
    },
  ],
});
```

Use the same thin wrapper shown in the default example. Copy the custom companion only when the user supplies it, and never overwrite an existing destination file.
