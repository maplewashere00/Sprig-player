import { useMemo, useState } from "react";
import {
  SprigPlayer,
  defineSprigPlayerConfig,
} from "@maple-and-ember/sprig-player";
import "@maple-and-ember/sprig-player/styles.css";
import { meadowChime, starlightPing } from "./demoAudio";

const tracks = [
  {
    id: "meadow-chime",
    title: "Meadow Chime",
    artist: "Sprig",
    audioSrc: meadowChime,
    duration: 0.2,
  },
  {
    id: "starlight-ping",
    title: "Starlight Ping",
    artist: "DJ Neil",
    audioSrc: starlightPing,
    duration: 0.2,
  },
] as const;

export default function App() {
  const [useCustomCompanion, setUseCustomCompanion] = useState(false);

  const config = useMemo(
    () =>
      defineSprigPlayerConfig({
        theme: useCustomCompanion ? "dj-neil-demo" : "sprig-demo",
        storage: { mode: "none" },
        features: { artwork: false },
        layout: {
          desktopMaxWidth: "760px",
          desktopBottom: "18px",
          mobileBottom: "10px",
        },
        animation: {
          danceDuration: useCustomCompanion ? "640ms" : "680ms",
        },
        companion: useCustomCompanion
          ? {
              type: "custom-image",
              name: "DJ Neil",
              imageSrc: "/dj-neil-player.webp",
              imageAlt: "DJ Neil, a round gray cat wearing pink and lavender headphones",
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
              dialogue: {
                paused: "DJ Neil is ready",
                playing: "DJ paws on the decks!",
                unavailable: "DJ Neil needs a tiny technical pause.",
              },
            }
          : { type: "sprig" },
        tracks,
      }),
    [useCustomCompanion],
  );

  return (
    <main className="demo-shell">
      <section className="demo-card">
        <p className="demo-eyebrow">@maple-and-ember/sprig-player</p>
        <h1>One player, different little DJs.</h1>
        <p>
          This standalone example uses the package’s built-in Sprig artwork and the
          same custom-image API that can host DJ Neil later—without changing any live
          site today.
        </p>
        <div className="demo-switcher" aria-label="Companion preview">
          <button
            type="button"
            aria-pressed={!useCustomCompanion}
            onClick={() => setUseCustomCompanion(false)}
          >
            Built-in Sprig
          </button>
          <button
            type="button"
            aria-pressed={useCustomCompanion}
            onClick={() => setUseCustomCompanion(true)}
          >
            Custom DJ Neil
          </button>
        </div>
        <p className="demo-note">Tap play below: the two demo sounds are generated locally.</p>
      </section>
      <SprigPlayer config={config} />
    </main>
  );
}
