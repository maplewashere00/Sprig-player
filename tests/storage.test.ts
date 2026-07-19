import { describe, expect, it } from "vitest";
import { readStoredPlayerState, writeStoredPlayerState } from "../src/storage";

describe("Sprig Player storage", () => {
  it("persists track, playback position, and volume without play intent", () => {
    const storage = { mode: "local", key: "sprig:test:local" } as const;
    expect(
      writeStoredPlayerState(storage, {
        trackIndex: 1,
        currentTime: 23.5,
        volume: 0.4,
      }),
    ).toBe(true);

    const raw = window.localStorage.getItem(storage.key);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw ?? "{}")).toEqual({
      trackIndex: 1,
      currentTime: 23.5,
      volume: 0.4,
    });
    expect(raw).not.toMatch(/isPlaying|wasPlaying|shouldPlay/);
    expect(readStoredPlayerState(storage, 2, 0.72)).toEqual({
      trackIndex: 1,
      currentTime: 23.5,
      volume: 0.4,
    });
  });

  it("supports session storage and a no-storage mode", () => {
    const session = { mode: "session", key: "sprig:test:session" } as const;
    writeStoredPlayerState(session, { trackIndex: 0, currentTime: 8, volume: 0.5 });
    expect(window.sessionStorage.getItem(session.key)).toContain('"currentTime":8');

    expect(
      writeStoredPlayerState(
        { mode: "none" },
        { trackIndex: 0, currentTime: 2, volume: 0.5 },
      ),
    ).toBe(false);
  });

  it("falls back safely when stored data is malformed or out of range", () => {
    const storage = { mode: "local", key: "sprig:test:bad" } as const;
    window.localStorage.setItem(storage.key, "not-json");
    expect(readStoredPlayerState(storage, 2, 0.72)).toEqual({
      trackIndex: 0,
      currentTime: 0,
      volume: 0.72,
    });

    window.localStorage.setItem(
      storage.key,
      JSON.stringify({ trackIndex: 10, currentTime: -4, volume: 9 }),
    );
    expect(readStoredPlayerState(storage, 2, 0.72)).toEqual({
      trackIndex: 0,
      currentTime: 0,
      volume: 0.72,
    });
  });
});
