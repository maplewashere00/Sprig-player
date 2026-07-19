import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { SprigPlayer } from "../src/SprigPlayer";
import { defineSprigPlayerConfig } from "../src/config";
import { demoTracks, localStorageConfig, noStorageConfig } from "./fixtures";

describe("SprigPlayer", () => {
  it("server-renders paused and never adds autoplay", () => {
    const html = renderToString(<SprigPlayer config={noStorageConfig} />);
    expect(html).toContain("mae-sprig-player--resting");
    expect(html).toContain('data-playback-state="paused"');
    expect(html).not.toContain("mae-sprig-player--playing");
    expect(html.toLowerCase()).not.toContain("autoplay");
  });

  it("renders the bundled Sprig companion by default", async () => {
    render(<SprigPlayer config={noStorageConfig} />);

    const player = screen.getByLabelText("Sprig music player");
    expect(player.getAttribute("data-companion-type")).toBe("sprig");
    const image = player.querySelector<HTMLImageElement>(
      ".mae-sprig-player__companion-image",
    );
    expect(image?.src).toMatch(/^data:image\/webp;base64,/);
    await waitFor(() => expect(player.getAttribute("data-playback-state")).toBe("paused"));
  });

  it("renders and animates a custom image companion configuration", () => {
    const config = defineSprigPlayerConfig({
      tracks: demoTracks,
      storage: { mode: "none" },
      companion: {
        type: "custom-image",
        name: "DJ Neil",
        imageSrc: "/dj-neil-player.webp",
        imageAlt: "A round gray cat wearing pink and lavender headphones",
        motion: { dance: "dj-bounce" },
      },
    });

    render(<SprigPlayer config={config} />);
    const player = screen.getByLabelText("DJ Neil music player");
    expect(player.getAttribute("data-companion-type")).toBe("custom-image");
    expect(player.getAttribute("data-companion-dance")).toBe("dj-bounce");
    expect(
      player.querySelector<HTMLImageElement>(".mae-sprig-player__companion-image")
        ?.getAttribute("src"),
    ).toBe("/dj-neil-player.webp");
  });

  it("derives dancing state from real audio play and pause events", async () => {
    const user = userEvent.setup();
    const onPlaybackChange = vi.fn();
    render(
      <SprigPlayer config={noStorageConfig} onPlaybackChange={onPlaybackChange} />,
    );

    const player = screen.getByLabelText("Sprig music player");
    const playButton = screen.getByRole("button", { name: "Play Demo One" });
    await user.click(playButton);

    expect(player.getAttribute("data-playback-state")).toBe("playing");
    expect(player.className).toContain("mae-sprig-player--playing");
    expect(screen.getByRole("status").textContent).toContain("Tiny dance party!");
    expect(player.querySelector(".mae-sprig-player__notes")).not.toBeNull();
    expect(player.querySelector(".mae-sprig-player__confetti")).not.toBeNull();
    expect(onPlaybackChange).toHaveBeenLastCalledWith(true, demoTracks[0]);

    await user.click(screen.getByRole("button", { name: "Pause Demo One" }));
    expect(player.getAttribute("data-playback-state")).toBe("paused");
    expect(onPlaybackChange).toHaveBeenLastCalledWith(false, demoTracks[0]);
  });

  it("supports keyboard playback from the companion control", async () => {
    const user = userEvent.setup();
    render(<SprigPlayer config={noStorageConfig} />);

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Play music with Sprig" }),
    );
    await user.keyboard("{Enter}");

    expect(screen.getByLabelText("Sprig music player").getAttribute("data-playback-state")).toBe(
      "playing",
    );
    expect(screen.getByRole("button", { name: "Pause music with Sprig" })).toBeTruthy();
  });

  it("restores and updates track, time, and volume without resuming playback", async () => {
    window.localStorage.setItem(
      "sprig-player:test:v1",
      JSON.stringify({ trackIndex: 1, currentTime: 12, volume: 0.35 }),
    );
    render(<SprigPlayer config={localStorageConfig} />);

    await waitFor(() => expect(screen.getByText("Demo Two")).toBeTruthy());
    const volume = screen.getByLabelText<HTMLInputElement>("Volume");
    expect(volume.value).toBe("0.35");

    const audio = document.querySelector("audio");
    expect(audio).not.toBeNull();
    Object.defineProperty(audio, "duration", { configurable: true, value: 120 });
    fireEvent.loadedMetadata(audio as HTMLAudioElement);
    expect((audio as HTMLAudioElement).currentTime).toBe(12);

    fireEvent.change(volume, { target: { value: "0.5" } });
    fireEvent.change(screen.getByLabelText("Demo Two playback position"), {
      target: { value: "22" },
    });

    const stored = window.localStorage.getItem("sprig-player:test:v1") ?? "{}";
    expect(JSON.parse(stored)).toEqual({
      trackIndex: 1,
      currentTime: 22,
      volume: 0.5,
    });
    expect(stored).not.toMatch(/isPlaying|wasPlaying|shouldPlay/);
    expect(screen.getByLabelText("Sprig music player").getAttribute("data-playback-state")).toBe(
      "paused",
    );
  });

  it("opens the playlist, changes tracks, and reports the change", async () => {
    const user = userEvent.setup();
    const onTrackChange = vi.fn();
    render(<SprigPlayer config={noStorageConfig} onTrackChange={onTrackChange} />);

    await user.click(
      screen.getByRole("button", {
        name: "Open playlist. Current track: Demo One by Maple",
      }),
    );
    const playlist = screen.getByLabelText("Playlist");
    const demoTwoButton = Array.from(playlist.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Demo Two"),
    );
    expect(demoTwoButton).toBeTruthy();
    await user.click(demoTwoButton as HTMLButtonElement);

    expect(screen.getByText("Demo Two")).toBeTruthy();
    expect(onTrackChange).toHaveBeenCalledWith(demoTracks[1], 1);
  });

  it("announces audio errors and exposes them through a callback", () => {
    const onError = vi.fn();
    render(<SprigPlayer config={noStorageConfig} onError={onError} />);
    const audio = document.querySelector("audio");
    fireEvent.error(audio as HTMLAudioElement);

    expect(screen.getByRole("status").textContent).toContain(
      "This track needs a tiny technical pause.",
    );
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "audio", track: demoTracks[0] }),
    );
  });
});
