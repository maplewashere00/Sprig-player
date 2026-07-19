# Default Sprig example

This Pocket Goblin-inspired example is deliberately colorful and expressive: built-in Sprig, album artwork, a visible playlist, musical notes, and confetti. Volume is hidden so mobile device buttons remain authoritative.

## `sprig-player.config.ts`

```ts
import { defineSprigPlayerConfig } from "@maple-and-ember/sprig-player";

export const sprigPlayerConfig = defineSprigPlayerConfig({
  theme: "pocket-confetti",
  storage: {
    mode: "local",
    key: "sprig-player:sample-site:v1",
  },
  companion: {
    type: "sprig",
    effects: { notes: true, trackChangeConfetti: true },
    motion: { idle: "gentle-bob", dance: "sprig-bounce" },
  },
  features: {
    artwork: true,
    playlist: true,
    volume: false,
  },
  colors: {
    ink: "#4e3c6a",
    accent: "#d56f9f",
    accentStrong: "#9a5bb0",
    lavender: "#ddd2f4",
    mint: "#cfe8d9",
    cream: "#fffaf1",
    focus: "#7555a3",
  },
  layout: {
    desktopMaxWidth: "760px",
    mobileBottom: "calc(68px + env(safe-area-inset-bottom))",
    reservePageSpace: true,
  },
  tracks: [
    {
      id: "first-song",
      title: "First Song",
      artist: "Your Artist",
      audioSrc: "/sprig-player/audio/first-song.mp3",
      artwork: {
        src: "/sprig-player/artwork/first-song.webp",
        alt: "Album artwork for First Song by Your Artist",
      },
    },
    {
      id: "second-song",
      title: "Second Song",
      artist: "Your Artist",
      audioSrc: "/sprig-player/audio/second-song.mp3",
      artwork: {
        src: "/sprig-player/artwork/second-song.webp",
        alt: "Album artwork for Second Song by Your Artist",
      },
    },
  ],
});
```

## `SiteSprigPlayer.tsx`

```tsx
"use client";

import { SprigPlayer } from "@maple-and-ember/sprig-player";
import { sprigPlayerConfig } from "./sprig-player.config";

export function SiteSprigPlayer() {
  return <SprigPlayer config={sprigPlayerConfig} />;
}
```

Import `@maple-and-ember/sprig-player/styles.css` once from the target framework's allowed global style entry. Mount `<SiteSprigPlayer />` once in the shared app layout after existing page content.
