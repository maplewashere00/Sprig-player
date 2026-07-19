"use client";

/* Companion and album artwork are intentionally rendered with plain img elements
   so this package remains framework-agnostic. */

import type { CSSProperties } from "react";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { resolveSprigPlayerConfig } from "./config";
import { formatTime } from "./formatTime";
import {
  readStoredPlayerState,
  writeStoredPlayerState,
  type StoredPlayerState,
} from "./storage";
import type { SprigPlayerProps, SprigTrack } from "./types";

type SprigStyle = CSSProperties & Record<`--mae-sprig-${string}`, string | number>;

function NowPlayingContent({
  error,
  message,
  track,
}: Readonly<{
  error: string;
  message: string;
  track: SprigTrack;
}>) {
  return (
    <>
      <span className={error ? "has-error" : ""}>{error || message}</span>
      <strong>{track.title}</strong>
      <small>{track.artist}</small>
    </>
  );
}

export function SprigPlayer({
  config,
  className = "",
  style,
  onPlaybackChange,
  onTrackChange,
  onError,
}: SprigPlayerProps) {
  const resolved = useMemo(() => resolveSprigPlayerConfig(config), [config]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingPlayRef = useRef(false);
  const restoreRef = useRef<{ trackIndex: number; currentTime: number } | null>(null);
  const trackIndexRef = useRef(0);
  const currentTimeRef = useRef(0);
  const volumeRef = useRef(resolved.defaultVolume);
  const lastPersistedSecondRef = useRef(-1);
  const lastCelebratedTrackRef = useRef<number | null>(null);
  const callbacksRef = useRef({ onPlaybackChange, onTrackChange, onError });

  const playlistId = useId();
  const [isReady, setIsReady] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(resolved.tracks[0].duration ?? 0);
  const [volume, setVolume] = useState(resolved.defaultVolume);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [trackBurst, setTrackBurst] = useState(0);
  const [audioError, setAudioError] = useState("");
  const [companionMessage, setCompanionMessage] = useState(
    resolved.companion.dialogue.paused,
  );

  const track = resolved.tracks[trackIndex] ?? resolved.tracks[0];
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const playlistEnabled = resolved.features.playlist && resolved.tracks.length > 1;
  const artworkVisible = resolved.features.artwork && Boolean(track.artwork);

  useEffect(() => {
    callbacksRef.current = { onPlaybackChange, onTrackChange, onError };
  }, [onError, onPlaybackChange, onTrackChange]);

  const savePlayerState = useCallback(
    (overrides: Partial<StoredPlayerState> = {}) => {
      writeStoredPlayerState(resolved.storage, {
        trackIndex: overrides.trackIndex ?? trackIndexRef.current,
        currentTime: overrides.currentTime ?? currentTimeRef.current,
        volume: overrides.volume ?? volumeRef.current,
      });
    },
    [resolved.storage],
  );

  useEffect(() => {
    setIsReady(false);
    const restoreTimer = window.setTimeout(() => {
      const saved = readStoredPlayerState(
        resolved.storage,
        resolved.tracks.length,
        resolved.defaultVolume,
      );

      trackIndexRef.current = saved.trackIndex;
      currentTimeRef.current = saved.currentTime;
      volumeRef.current = saved.volume;
      restoreRef.current = {
        trackIndex: saved.trackIndex,
        currentTime: saved.currentTime,
      };
      setTrackIndex(saved.trackIndex);
      setCurrentTime(saved.currentTime);
      setDuration(resolved.tracks[saved.trackIndex].duration ?? 0);
      setVolume(saved.volume);
      setCompanionMessage(resolved.companion.dialogue.paused);
      setIsReady(true);

      if (saved.trackIndex !== 0) {
        callbacksRef.current.onTrackChange?.(
          resolved.tracks[saved.trackIndex],
          saved.trackIndex,
        );
      }
    }, 0);

    return () => window.clearTimeout(restoreTimer);
  }, [resolved]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isReady) return;

    setAudioError("");
    setCurrentTime(0);
    currentTimeRef.current = 0;
    setDuration(track.duration ?? 0);
    audio.load();
  }, [isReady, track.duration, trackIndex]);

  useEffect(() => {
    const saveBeforeLeaving = () => savePlayerState();
    window.addEventListener("pagehide", saveBeforeLeaving);
    return () => window.removeEventListener("pagehide", saveBeforeLeaving);
  }, [savePlayerState]);

  function finishPendingPlay(audio: HTMLAudioElement) {
    if (!pendingPlayRef.current) return;
    pendingPlayRef.current = false;
    void audio.play().catch(() => {
      setIsPlaying(false);
      setCompanionMessage(resolved.companion.dialogue.paused);
    });
  }

  function handleLoadedMetadata(audio: HTMLAudioElement) {
    const nextDuration = Number.isFinite(audio.duration)
      ? audio.duration
      : (track.duration ?? 0);
    setDuration(nextDuration);

    const savedPosition = restoreRef.current;
    if (savedPosition?.trackIndex === trackIndex) {
      const safeTime = Math.min(
        savedPosition.currentTime,
        Math.max(0, nextDuration - 0.25),
      );
      audio.currentTime = safeTime;
      currentTimeRef.current = safeTime;
      setCurrentTime(safeTime);
      restoreRef.current = null;
    }

    finishPendingPlay(audio);
  }

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    setAudioError("");
    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0;
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
        setCompanionMessage(resolved.companion.dialogue.paused);
      }
    } else {
      audio.pause();
    }
  }

  function changeTrack(nextIndex: number, playAfterLoad: boolean) {
    const normalizedIndex =
      (nextIndex + resolved.tracks.length) % resolved.tracks.length;

    if (normalizedIndex === trackIndex) {
      setPlaylistOpen(false);
      if (playAfterLoad && audioRef.current?.paused) void togglePlayback();
      return;
    }

    pendingPlayRef.current = playAfterLoad;
    restoreRef.current = null;
    lastPersistedSecondRef.current = -1;
    trackIndexRef.current = normalizedIndex;
    currentTimeRef.current = 0;
    setCurrentTime(0);
    setTrackIndex(normalizedIndex);
    setPlaylistOpen(false);
    savePlayerState({ trackIndex: normalizedIndex, currentTime: 0 });
    callbacksRef.current.onTrackChange?.(
      resolved.tracks[normalizedIndex],
      normalizedIndex,
    );
  }

  function previousTrack() {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 4) {
      audio.currentTime = 0;
      currentTimeRef.current = 0;
      setCurrentTime(0);
      savePlayerState({ currentTime: 0 });
      return;
    }
    changeTrack(trackIndex - 1, isPlaying);
  }

  function nextTrack(playAfterLoad = isPlaying) {
    changeTrack(trackIndex + 1, playAfterLoad);
  }

  function seek(nextTime: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    currentTimeRef.current = nextTime;
    setCurrentTime(nextTime);
    savePlayerState({ currentTime: nextTime });
  }

  function changeVolume(nextVolume: number) {
    setVolume(nextVolume);
    volumeRef.current = nextVolume;
    if (audioRef.current) audioRef.current.volume = nextVolume;
    savePlayerState({ volume: nextVolume });
  }

  const playerStyle = {
    ...style,
    "--mae-sprig-ink": resolved.colors.ink,
    "--mae-sprig-accent": resolved.colors.accent,
    "--mae-sprig-accent-strong": resolved.colors.accentStrong,
    "--mae-sprig-lavender": resolved.colors.lavender,
    "--mae-sprig-mint": resolved.colors.mint,
    "--mae-sprig-cream": resolved.colors.cream,
    "--mae-sprig-focus": resolved.colors.focus,
    "--mae-sprig-dock-width": resolved.layout.desktopMaxWidth,
    "--mae-sprig-desktop-bottom": resolved.layout.desktopBottom,
    "--mae-sprig-mobile-bottom": resolved.layout.mobileBottom,
    "--mae-sprig-desktop-clearance": resolved.layout.desktopClearance,
    "--mae-sprig-mobile-clearance": resolved.layout.mobileClearance,
    "--mae-sprig-rest-duration": resolved.animation.restDuration,
    "--mae-sprig-dance-duration": resolved.animation.danceDuration,
    "--mae-sprig-confetti-duration": resolved.animation.confettiDuration,
    "--mae-sprig-companion-desktop-size": resolved.companion.imageLayout.desktopSize,
    "--mae-sprig-companion-desktop-left": resolved.companion.imageLayout.desktopLeft,
    "--mae-sprig-companion-desktop-bottom": resolved.companion.imageLayout.desktopBottom,
    "--mae-sprig-companion-mobile-size": resolved.companion.imageLayout.mobileSize,
    "--mae-sprig-companion-mobile-left": resolved.companion.imageLayout.mobileLeft,
    "--mae-sprig-companion-mobile-bottom": resolved.companion.imageLayout.mobileBottom,
    "--mae-sprig-companion-compact-size": resolved.companion.imageLayout.compactSize,
    "--mae-sprig-companion-compact-left": resolved.companion.imageLayout.compactLeft,
    "--mae-sprig-companion-compact-bottom": resolved.companion.imageLayout.compactBottom,
    "--mae-sprig-companion-fit": resolved.companion.imageLayout.objectFit,
    "--mae-sprig-companion-origin": resolved.companion.imageLayout.transformOrigin,
  } as SprigStyle;

  const nowPlayingContent = (
    <NowPlayingContent error={audioError} message={companionMessage} track={track} />
  );

  return (
    <div className="mae-sprig-player-host" style={playerStyle}>
      <aside
        className={`mae-sprig-player ${
          isPlaying ? "mae-sprig-player--playing" : "mae-sprig-player--resting"
        } ${className}`.trim()}
        data-theme={resolved.theme}
        data-position={resolved.position}
        data-playback-state={isPlaying ? "playing" : "paused"}
        data-animation-intensity={resolved.animation.intensity}
        data-companion-type={resolved.companion.type}
        data-companion-idle={resolved.companion.motion.idle}
        data-companion-dance={resolved.companion.motion.dance}
        data-artwork={artworkVisible ? "visible" : "hidden"}
        data-volume={resolved.features.volume ? "visible" : "hidden"}
        aria-label={`${resolved.companion.name} music player`}
      >
        {playlistOpen && playlistEnabled && (
          <div
            className="mae-sprig-player__playlist"
            id={playlistId}
            aria-label="Playlist"
          >
            {resolved.tracks.map((playlistTrack, index) => (
              <button
                className={index === trackIndex ? "is-current" : ""}
                type="button"
                onClick={() => changeTrack(index, true)}
                aria-current={index === trackIndex ? "true" : undefined}
                key={playlistTrack.id}
              >
                {playlistTrack.artwork ? (
                  <img
                    src={playlistTrack.artwork.src}
                    alt=""
                    width="46"
                    height="46"
                  />
                ) : (
                  <span className="mae-sprig-player__playlist-art" aria-hidden="true">
                    ♪
                  </span>
                )}
                <span>
                  <strong>{playlistTrack.title}</strong>
                  <small>{playlistTrack.artist}</small>
                </span>
                <span className="mae-sprig-player__playlist-action" aria-hidden="true">
                  {index === trackIndex && isPlaying ? "❚❚" : "▶"}
                </span>
              </button>
            ))}
          </div>
        )}

        <button
          className="mae-sprig-player__companion"
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying
              ? `Pause music with ${resolved.companion.name}`
              : `Play music with ${resolved.companion.name}`
          }
        >
          <span className="mae-sprig-player__glow" aria-hidden="true" />
          <img
            className="mae-sprig-player__companion-image"
            src={resolved.companion.imageSrc}
            alt=""
            width="600"
            height="600"
          />
          {isPlaying && resolved.companion.effects.notes && (
            <span className="mae-sprig-player__notes" aria-hidden="true">
              {resolved.musicalNotes.map((note, index) => (
                <i key={`${note}-${index}`}>{note}</i>
              ))}
            </span>
          )}
          {trackBurst > 0 && resolved.companion.effects.trackChangeConfetti && (
            <span
              className="mae-sprig-player__confetti"
              key={trackBurst}
              aria-hidden="true"
            >
              {resolved.confetti.map((piece, index) => (
                <i
                  key={index}
                  style={
                    {
                      "--mae-sprig-piece-color": piece.color,
                      "--mae-sprig-piece-x": piece.x,
                      "--mae-sprig-piece-y": piece.y,
                      "--mae-sprig-piece-delay": piece.delay,
                      "--mae-sprig-piece-rotation": piece.rotation,
                    } as SprigStyle
                  }
                />
              ))}
            </span>
          )}
        </button>

        {artworkVisible && track.artwork && (
          <img
            className="mae-sprig-player__artwork"
            src={track.artwork.src}
            alt={track.artwork.alt}
            width="64"
            height="64"
          />
        )}

        <div className="mae-sprig-player__now-playing">
          {playlistEnabled ? (
            <button
              className="mae-sprig-player__track-button"
              type="button"
              onClick={() => setPlaylistOpen((open) => !open)}
              aria-expanded={playlistOpen}
              aria-controls={playlistId}
              aria-label={`${playlistOpen ? "Close" : "Open"} playlist. Current track: ${
                track.title
              } by ${track.artist}`}
            >
              {nowPlayingContent}
            </button>
          ) : (
            <div className="mae-sprig-player__track-button is-static">
              {nowPlayingContent}
            </div>
          )}

          <div className="mae-sprig-player__timeline">
            <input
              type="range"
              min="0"
              max={Math.max(duration, 0.1)}
              step="0.1"
              value={Math.min(currentTime, Math.max(duration, 0.1))}
              onChange={(event) => seek(Number(event.target.value))}
              aria-label={`${track.title} playback position`}
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              style={{ "--mae-sprig-progress": `${progress}%` } as SprigStyle}
            />
            <span>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>

        <div className="mae-sprig-player__controls" aria-label="Playback controls">
          <button type="button" onClick={previousTrack} aria-label="Previous track">
            <span aria-hidden="true">|◀</span>
          </button>
          <button
            className="mae-sprig-player__play"
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
          </button>
          <button type="button" onClick={() => nextTrack()} aria-label="Next track">
            <span aria-hidden="true">▶|</span>
          </button>
        </div>

        {resolved.features.volume && (
          <label className="mae-sprig-player__volume">
            <span aria-hidden="true">♪</span>
            <span className="mae-sprig-player__sr-only">Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(event) => changeVolume(Number(event.target.value))}
              aria-label="Volume"
              style={{ "--mae-sprig-progress": `${volume * 100}%` } as SprigStyle}
            />
          </label>
        )}

        <audio
          ref={audioRef}
          src={track.audioSrc}
          preload="metadata"
          onLoadedMetadata={(event) => handleLoadedMetadata(event.currentTarget)}
          onDurationChange={(event) => {
            const nextDuration = event.currentTarget.duration;
            if (Number.isFinite(nextDuration)) setDuration(nextDuration);
          }}
          onTimeUpdate={(event) => {
            const nextTime = event.currentTarget.currentTime;
            currentTimeRef.current = nextTime;
            setCurrentTime(nextTime);
            const currentSecond = Math.floor(nextTime);
            if (currentSecond !== lastPersistedSecondRef.current) {
              lastPersistedSecondRef.current = currentSecond;
              savePlayerState({ currentTime: nextTime });
            }
          }}
          onPlay={() => {
            setIsPlaying(true);
            setAudioError("");
            setCompanionMessage(resolved.companion.dialogue.playing);
            callbacksRef.current.onPlaybackChange?.(true, track);
            if (
              resolved.companion.effects.trackChangeConfetti &&
              lastCelebratedTrackRef.current !== trackIndex
            ) {
              lastCelebratedTrackRef.current = trackIndex;
              setTrackBurst((burst) => burst + 1);
            }
          }}
          onPause={() => {
            setIsPlaying(false);
            setCompanionMessage(resolved.companion.dialogue.paused);
            savePlayerState();
            callbacksRef.current.onPlaybackChange?.(false, track);
          }}
          onEnded={() => nextTrack(true)}
          onError={() => {
            pendingPlayRef.current = false;
            setIsPlaying(false);
            const message = resolved.companion.dialogue.unavailable;
            setAudioError(message);
            callbacksRef.current.onError?.({ kind: "audio", message, track });
          }}
        />
        <p className="mae-sprig-player__sr-only" role="status" aria-live="polite">
          {track.title} by {track.artist}. {audioError || companionMessage}
        </p>
      </aside>
      {resolved.layout.reservePageSpace && (
        <div className="mae-sprig-player-host__clearance" aria-hidden="true" />
      )}
    </div>
  );
}

export default SprigPlayer;
