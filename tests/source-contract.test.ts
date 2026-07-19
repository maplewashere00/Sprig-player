import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const component = await readFile(resolve(process.cwd(), "src/SprigPlayer.tsx"), "utf8");
const styles = await readFile(resolve(process.cwd(), "src/styles.css"), "utf8");

describe("reusable source contracts extracted from Pocket Goblin", () => {
  it("uses audio events for companion state and starts without autoplay", () => {
    expect(component).toMatch(/onPlay=\{\(\) => \{/);
    expect(component).toMatch(/onPause=\{\(\) => \{/);
    expect(component).toMatch(/data-playback-state=\{isPlaying \? "playing" : "paused"\}/);
    expect(component).not.toMatch(/\bautoPlay\b|\bautoplay\b/);
    expect(component).not.toMatch(/setInterval\s*\(/);
  });

  it("keeps styles namespaced, focus-visible, responsive, and reduced-motion safe", () => {
    expect(styles).toMatch(/\.mae-sprig-player/);
    expect(styles).not.toMatch(/(^|\n)\.sprig-player(?:\s|\{|:)/);
    expect(styles).toMatch(/:focus-visible/);
    expect(styles).toMatch(/@media \(max-width: 430px\)/);
    expect(styles).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(styles).toMatch(/animation:\s*none !important/);
    expect(styles).toMatch(
      /\.mae-sprig-player__notes,[\s\S]*\.mae-sprig-player__confetti[\s\S]*display:\s*none !important/,
    );
  });

  it("retains Pocket Goblin's exact default dock surfaces", () => {
    expect(styles).toMatch(/rgb\(255 249 242 \/ 97%\)/);
    expect(styles).toMatch(/rgb\(244 226 244 \/ 96%\) 48%/);
    expect(styles).toMatch(/rgb\(224 240 223 \/ 96%\)/);
    expect(styles).toMatch(/rgb\(251 230 237 \/ 82%\)/);
    expect(styles).toMatch(/rgb\(240 234 249 \/ 86%\)/);
    expect(styles).toMatch(/rgb\(224 242 232 \/ 76%\)/);
  });
});
