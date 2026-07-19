<p align="center">
  <img src="docs/assets/submission-thumbnail.png" alt="Sprig Player shown on Pocket Goblin with built-in Sprig and Maple Was Here with custom DJ Neil" width="100%" />
</p>

# Sprig Player

Sprig Player is a reusable, accessible React music player that feels less like a control panel and more like a tiny companion enjoying the music with you. Its built-in Sprig rests while paused and dances in response to real audio playback. Sites can keep Sprig or supply a custom image companion—such as DJ Neil—without forking the playback engine.

The same configuration-driven package now powers two intentionally different live websites:

- [Pocket Goblin](https://pocket-goblin.maplewashere.chatgpt.site) — colorful built-in Sprig, artwork, playlist, notes, and confetti.
- [Maple Was Here](https://maple-was-here.maplewashere.chatgpt.site) — minimal custom DJ Neil treatment with site-specific sizing, positioning, colors, and animation.

Sprig Player is currently a private local package and has not been published to npm or the universal Plugins Directory.

## Main features

- One typed, configuration-driven React component for React 18 and 19.
- Built-in Sprig artwork or a site-owned custom image companion.
- Real audio-event-driven play state; no autoplay and no restored play intent.
- Previous, play/pause, next, seeking, optional volume, and optional playlist controls.
- Local storage, session storage, or no persistence.
- Optional album artwork, musical notes, and track-change confetti.
- Site-owned colors, layout, motion timing, dialogue, assets, and storage keys.
- Responsive fixed-player layout with safe-area and reserved-page-space options.
- Isolated `mae-sprig-player` CSS namespace.
- Graceful audio errors and browser-blocked storage handling.

## Live demonstrations

| Pocket Goblin | Maple Was Here |
|---|---|
| [Open live demo](https://pocket-goblin.maplewashere.chatgpt.site) | [Open live demo](https://maple-was-here.maplewashere.chatgpt.site) |
| Built-in Sprig companion | Custom DJ Neil companion |
| Local persistence | Session persistence |
| Expressive artwork, playlist, notes, and confetti | Minimal layout with custom positioning and animation |

## Repository layout

```text
.
├── src/                         Reusable package source and built-in Sprig asset
├── tests/                       Component, config, storage, and source-contract tests
├── example/                     Standalone app with built-in Sprig and DJ Neil modes
├── plugins/sprig-player-installer/
│   ├── .codex-plugin/           Official plugin manifest
│   ├── skills/                  Installation/customization skill and references
│   └── vendor/                  Single validated private package artifact
├── .agents/plugins/             Local marketplace entry for desktop testing
├── docs/assets/                 Submission thumbnail, screenshots, and evidence
├── LICENSE                      MIT license
└── README.md                    Project and submission documentation
```

Generated builds, dependency folders, caches, coverage, logs, and duplicate package archives are intentionally excluded.

## Installation

### Requirements

- Node.js 22.13 or newer for package development.
- React 18.2 through React 19 for a consuming website.
- At least one real audio file or URL with a title and artist.

### Install the current private package

The package is not on npm yet. Download or clone this repository, then install its single validated local artifact from the target React project. Adjust the relative path for where you placed the repository:

```bash
npm install ../sprig-player/plugins/sprig-player-installer/vendor/maple-and-ember-sprig-player-0.1.0.tgz
```

Import the component and its stylesheet:

```tsx
import {
  SprigPlayer,
  defineSprigPlayerConfig,
} from "@maple-and-ember/sprig-player";
import "@maple-and-ember/sprig-player/styles.css";
```

Import the package stylesheet exactly once from the framework's allowed global-style entry.

## Manual Workflow Setup

The Codex plugin is optional. A developer can install and configure Sprig Player manually by following the same workflow the plugin automates:

1. **Inspect the website.** Confirm it uses React 18.2 through React 19, identify its site-wide layout or app shell, and find the correct global-style entry.
2. **Install the package.** Clone or download this repository, then run the local tarball installation command from the target website project:

   ```bash
   npm install ../sprig-player/plugins/sprig-player-installer/vendor/maple-and-ember-sprig-player-0.1.0.tgz
   ```

3. **Create a site-owned configuration file.** Define the playlist, companion, theme, layout, storage, artwork, volume visibility, notes, and confetti. Start with the [default Sprig example](#default-sprig-example) or [custom companion example](#custom-companion-example) below.
4. **Create a thin wrapper component.** Import `SprigPlayer`, the site-owned configuration, and the package stylesheet. Import the stylesheet only once.
5. **Add site-owned assets safely.** Copy or reference audio, artwork, and custom-companion files without overwriting existing assets. DJ Neil is an example companion, not a default package asset.
6. **Mount the wrapper site-wide.** Add one player to the existing root layout or app shell without replacing unrelated page content.
7. **Keep playback safe by default.** Do not add autoplay. Give each website a unique storage key and allow real audio events to drive paused and playing state.
8. **Verify the integration.** Run the target site's TypeScript checks, regression tests, and production build. Manually check mobile layout, keyboard controls, reduced motion, storage, seeking, optional volume controls, track changes, and audio errors.

The testing checklist at [`plugins/sprig-player-installer/skills/install-sprig-player/references/testing-checklist.md`](plugins/sprig-player-installer/skills/install-sprig-player/references/testing-checklist.md) can be used with either the manual workflow or the plugin.

## Default Sprig example

```tsx
import {
  SprigPlayer,
  defineSprigPlayerConfig,
} from "@maple-and-ember/sprig-player";

const sprigConfig = defineSprigPlayerConfig({
  theme: "music-garden",
  storage: {
    mode: "local",
    key: "sprig-player:music-garden:v1",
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
  tracks: [
    {
      id: "first-song",
      title: "First Song",
      artist: "Your Artist",
      audioSrc: "/audio/first-song.mp3",
      artwork: {
        src: "/artwork/first-song.webp",
        alt: "Album artwork for First Song by Your Artist",
      },
    },
  ],
});

export function SiteSprigPlayer() {
  return <SprigPlayer config={sprigConfig} />;
}
```

## Custom companion example

A custom companion remains a site-owned asset. DJ Neil is included only in the standalone example and is not a default package asset.

```tsx
const customCompanionConfig = defineSprigPlayerConfig({
  theme: "custom-site-dj",
  storage: {
    mode: "session",
    key: "sprig-player:custom-site-dj:v1",
  },
  defaultVolume: 0.78,
  companion: {
    type: "custom-image",
    name: "Site DJ",
    imageSrc: "/companions/site-dj.webp",
    imageAlt: "A round site DJ wearing headphones",
    effects: { notes: true, trackChangeConfetti: true },
    motion: { idle: "gentle-bob", dance: "dj-bounce" },
    imageLayout: {
      desktopSize: "158px",
      desktopLeft: "-28px",
      desktopBottom: "-9px",
      mobileSize: "118px",
      mobileLeft: "-10px",
      mobileBottom: "-7px",
      transformOrigin: "50% 75%",
    },
  },
  features: {
    artwork: false,
    playlist: false,
    volume: false,
  },
  tracks: [
    {
      id: "site-song",
      title: "Site Song",
      artist: "Your Artist",
      audioSrc: "/audio/site-song.mp3",
    },
  ],
});
```

The package always starts paused. It may restore the selected track, playback position, and volume when configured, but it never restores active playback intent.

## Standalone example

The `example/` workspace switches between built-in Sprig and a custom DJ Neil image while using the same package API. Its short demonstration sounds are generated locally in the browser.

```bash
npm install
npm run --workspace example dev
```

## Configuration overview

| Area | Options |
|---|---|
| Companion | Built-in `sprig` or `custom-image` with name, image URL, alt text, motion, and layout |
| Tracks | ID, title, artist, audio URL, optional duration, and optional artwork |
| Storage | `none`, `local`, or `session` with a unique site-owned key |
| Features | Artwork, playlist, and volume visibility |
| Effects | Musical notes and track-change confetti |
| Theme | Ink, accents, lavender, mint, cream, and focus colors |
| Layout | Desktop/mobile offsets, width, safe-area clearance, and reserved page space |
| Motion | Intensity and rest, dance, and confetti timing |

The complete configuration reference lives at [`plugins/sprig-player-installer/skills/install-sprig-player/references/configuration.md`](plugins/sprig-player-installer/skills/install-sprig-player/references/configuration.md).

## Testing

Install dependencies and run the full package verification:

```bash
npm install
npm run verify
npm run pack:check
```

Or run checks separately:

```bash
npm run typecheck
npm test
npm run build
npm run example:build
```

### Verified results

- **19/19 package tests passed** across four test files.
- Package TypeScript check passed.
- Package production build passed.
- Standalone example production build passed.
- Package dry-run validation passed.
- Pocket Goblin and Maple Was Here were migrated to the shared package and passed their relevant TypeScript, regression, and production-build checks.
- The Codex plugin manifest and installation skill passed their current validators.
- A forward test used the plugin workflow to install Sprig into a disposable React site; that site's TypeScript check, regression test, and production build passed.

These are the verified results from the completed development and migration stages; repository packaging did not change the live sites.

## Accessibility

- Every enabled control is keyboard reachable.
- Buttons and sliders have useful accessible names.
- Seek and enabled volume sliders support keyboard input.
- Visible focus styling is configurable for contrast with each site theme.
- Track artwork requires descriptive alt text.
- Playback status and audio errors use polite live announcements.
- Decorative notes and confetti are hidden from assistive technology.
- `prefers-reduced-motion` removes dancing, glow animation, notes, and confetti without hiding controls.
- Playback state follows real audio events instead of optimistic button state.
- Autoplay is disabled and every new visit or reload starts paused.
- Volume can be hidden on mobile-first sites where device hardware controls are more reliable.

## How Codex and GPT-5.6 were used

The project was directed through ChatGPT Work, primarily from a phone. The human creator owned the product concept, visual design, companion behavior, hands-on testing, and every key approval.

Codex, powered by GPT-5.6, helped:

1. Audit three visually related but separately implemented player prototypes.
2. Protect existing sites and extract Pocket Goblin's strongest implementation into a reusable package.
3. Reason through typed configuration, accessibility, storage, real-audio playback state, and responsive behavior.
4. Migrate Pocket Goblin and Maple Was Here in controlled stages without intentionally redesigning them.
5. Create and run automated tests, then diagnose a mobile volume-control problem found through real-device testing.
6. Package the installation process as a reusable skill-only Codex plugin and forward-test it on a clean React site.

## Codex plugin

The repository includes a minimal skill-only plugin at [`plugins/sprig-player-installer`](plugins/sprig-player-installer). It teaches Codex to:

1. Inspect the target React project and find a safe site-wide mount point.
2. Ask only the unresolved companion, layout, media, theme, storage, and effects questions.
3. Verify and install the bundled private package artifact.
4. Create a site-owned configuration file and thin wrapper component.
5. Copy or reference assets without overwriting existing files.
6. Mount one player without replacing unrelated site content.
7. Run relevant type, regression, build, accessibility, and responsive checks.

The plugin automates the same steps described in [Manual Workflow Setup](#manual-workflow-setup); it is a convenience, not a requirement for using Sprig Player.

For local desktop testing, add this repository as a marketplace and install the plugin:

```bash
codex plugin marketplace add /path/to/sprig-player
codex plugin add sprig-player-installer@maple-and-ember-local
```

Then begin a new task so the installed skill is loaded.

### Plugin validation and current limitation

The official manifest structure and skill passed static validation. The workflow also successfully installed Sprig into a disposable React site and produced the expected site-owned configuration and wrapper.

The plugin and npm package are **not publicly published yet**. The plugin therefore uses one bundled local package artifact and does not yet appear in the universal Plugins Directory. Public directory installation still requires submission and review. Real-device audio, mobile layout, and screen-reader checks remain appropriate manual verification for every target website.

## Future vision

- A standalone Sprig music player where companions can travel with their listeners beyond one website.
- More site-owned companion personalities and artist experiences powered by the same package.
- Potential integration with Codex pets if a supported future integration surface permits companions to carry music-player behavior across experiences.

## Submission evidence

<p align="center">
  <img src="docs/assets/evidence-graphic.png" alt="Sprig Player evidence showing Pocket Goblin, Maple Was Here, verified results, and the Codex and GPT-5.6 development process" width="520" />
</p>

## License

Sprig Player is licensed under the [MIT License](LICENSE).

## Credits

Created by **Maple & Ember** for Build Week, with product direction and design by Maple and engineering assistance from Codex through ChatGPT Work, powered by GPT-5.6.
