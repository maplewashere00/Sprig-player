import { describe, expect, it } from "vitest";
import {
  builtInSprigImageSrc,
  defineSprigPlayerConfig,
  resolveSprigPlayerConfig,
} from "../src/config";
import { demoTracks } from "./fixtures";

describe("Sprig Player configuration", () => {
  it("resolves the built-in Sprig companion and Pocket-inspired defaults", () => {
    const resolved = resolveSprigPlayerConfig({ tracks: demoTracks });

    expect(resolved.companion.type).toBe("sprig");
    expect(resolved.companion.name).toBe("Sprig");
    expect(resolved.companion.imageSrc).toBe(builtInSprigImageSrc);
    expect(builtInSprigImageSrc).toMatch(/^data:image\/webp;base64,/);
    expect(resolved.defaultVolume).toBe(0.72);
    expect(resolved.layout.desktopMaxWidth).toBe("820px");
    expect(resolved.storage).toEqual({ mode: "none" });
  });

  it("accepts a custom image companion such as DJ Neil", () => {
    const resolved = resolveSprigPlayerConfig({
      tracks: demoTracks,
      companion: {
        type: "custom-image",
        name: "DJ Neil",
        imageSrc: "/dj-neil-player.webp",
        imageAlt: "A round gray cat in pink and lavender headphones",
        motion: { idle: "gentle-bob", dance: "dj-bounce" },
        imageLayout: {
          desktopSize: "158px",
          desktopLeft: "-28px",
          desktopBottom: "-9px",
        },
      },
    });

    expect(resolved.companion).toMatchObject({
      type: "custom-image",
      name: "DJ Neil",
      imageSrc: "/dj-neil-player.webp",
      motion: { idle: "gentle-bob", dance: "dj-bounce" },
      imageLayout: {
        desktopSize: "158px",
        desktopLeft: "-28px",
        desktopBottom: "-9px",
      },
    });
  });

  it("keeps defineSprigPlayerConfig zero-cost and type-friendly", () => {
    const input = { tracks: demoTracks } as const;
    expect(defineSprigPlayerConfig(input)).toBe(input);
  });

  it("rejects empty playlists and duplicate track ids", () => {
    expect(() => resolveSprigPlayerConfig({ tracks: [] })).toThrow(
      "requires at least one track",
    );
    expect(() =>
      resolveSprigPlayerConfig({ tracks: [demoTracks[0], demoTracks[0]] }),
    ).toThrow("track ids must be unique");
  });

  it("rejects incomplete custom image companions", () => {
    expect(() =>
      resolveSprigPlayerConfig({
        tracks: demoTracks,
        companion: {
          type: "custom-image",
          name: "DJ Neil",
          imageSrc: "",
          imageAlt: "A gray cat wearing headphones",
        },
      }),
    ).toThrow("needs a name, imageSrc, and imageAlt");
  });
});
