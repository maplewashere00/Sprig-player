# Configuration reference

Import `SprigPlayer` and `defineSprigPlayerConfig` from `@maple-and-ember/sprig-player`. Import `@maple-and-ember/sprig-player/styles.css` exactly once in the framework's allowed global style entry.

## Required track fields

```ts
{
  id: "unique-track-id",
  title: "Track title",
  artist: "Artist name",
  audioSrc: "/sprig-player/audio/track.mp3",
  duration: 180, // optional fallback in seconds
  artwork: { // optional
    src: "/sprig-player/artwork/track.webp",
    alt: "Album artwork for Track title by Artist name",
  },
}
```

At least one track is required. IDs must be unique. Audio paths must be browser URLs, not local filesystem paths.

## Main configuration fields

| Field | Values | Guidance |
|---|---|---|
| `theme` | string | Use a stable site-owned identifier. |
| `storage` | `{ mode: "none" }`, `{ mode: "local", key }`, or `{ mode: "session", key }` | Use a unique key such as `sprig-player:site-slug:v1`. Playback intent is never stored. |
| `defaultVolume` | `0` to `1` | Defaults to `0.72`; mobile hardware may remain authoritative. |
| `companion` | built-in Sprig or custom image | See below. |
| `features.artwork` | boolean | Show artwork only when tracks provide it. |
| `features.playlist` | boolean | The selector appears only with multiple tracks. |
| `features.volume` | boolean | Hide on sites that rely on device volume. |
| `colors` | ink, accent, accentStrong, lavender, mint, cream, focus | Sample the target's existing palette and keep focus contrast visible. |
| `layout` | widths, bottom offsets, clearances, `reservePageSpace` | Account for fixed mobile navigation and safe-area insets. |
| `animation` | intensity and durations | Prefer gentle timing unless the site's identity is energetic. |
| `musicalNotes` | string array | Decorative and hidden from assistive technology. |
| `confetti` | piece definitions | Optional custom palette/trajectory. |

## Companion forms

Built-in Sprig needs no image file:

```ts
companion: {
  type: "sprig",
  effects: { notes: true, trackChangeConfetti: true },
  motion: { idle: "gentle-bob", dance: "sprig-bounce" },
}
```

A custom companion requires a site-owned image:

```ts
companion: {
  type: "custom-image",
  name: "Site DJ",
  imageSrc: "/sprig-player/companions/site-dj.webp",
  imageAlt: "Site DJ wearing headphones",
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
}
```

## Layout profiles

`compact` and `minimal` are integration choices, not package enum values.

- Compact: usually `desktopMaxWidth: "760px"`, artwork as chosen, playlist for multiple tracks, and optional volume.
- Minimal: usually `desktopMaxWidth: "680px"`, `playlist: false`, `volume: false`, and artwork as chosen.

Keep `mobileBottom` compatible with fixed navigation, for example `calc(68px + env(safe-area-inset-bottom))`. Keep `reservePageSpace: true` unless the target already reserves equivalent space.

## Package artifact

- Version: `0.1.0`
- File: `vendor/maple-and-ember-sprig-player-0.1.0.tgz` at the plugin root
- SHA-256: `3efbc61982b6d01776dcb4e115feba6fbbe22bbc152d3e4d7dfd6108f4d99648`
- License: MIT
- Network publication: none
