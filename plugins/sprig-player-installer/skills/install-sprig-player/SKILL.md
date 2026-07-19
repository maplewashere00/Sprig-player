---
name: install-sprig-player
description: Install and configure the private @maple-and-ember/sprig-player package in an existing React website. Use when Codex should add a site-wide Sprig music player, choose built-in Sprig or a custom image companion, preserve the site's visual identity, migrate an existing player onto the package, or validate a Sprig Player integration from a local package tarball.
---

# Install Sprig Player

Add one configuration-driven music player without redesigning the target site. Keep the work local unless the user separately authorizes deployment, publication, pushing, or branch promotion.

## Load only what is needed

- Read [configuration.md](references/configuration.md) before writing the config.
- Read [default-sprig-example.md](references/default-sprig-example.md) for a built-in Sprig integration.
- Read [custom-companion-example.md](references/custom-companion-example.md) for a DJ Neil-style custom image.
- Read [troubleshooting.md](references/troubleshooting.md) when a check fails or the target framework has a constraint.
- Read [testing-checklist.md](references/testing-checklist.md) before the final report.
- Read [desktop-installation.md](references/desktop-installation.md) only when installing or testing this plugin itself on desktop Codex.

## Safety rules

- Modify only the target project the user names.
- Preserve unrelated content, layout, routes, components, styles, assets, storage, and Git changes.
- Never overwrite an existing asset or vendored package. Reuse byte-identical files; otherwise choose a new collision-free filename and reference it.
- Never add autoplay, call `play()` on mount, or restore active playback intent. The player must load paused.
- Mount exactly one player. Do not replace the site's root content or navigation.
- Do not edit the Sprig package, publish it, fetch an npm release, create an MCP server, or add authentication.
- Do not deploy, push, or promote a branch unless the user explicitly asks in a separate instruction.

## 1. Inspect before changing anything

Read the target's local instructions and inspect its worktree. Identify:

- package manager from its lockfile;
- React version and framework;
- global stylesheet entry;
- public/static asset directory;
- site-wide mount point;
- existing music/player code and storage keys;
- brand colors, spacing, z-index, mobile navigation, safe-area behavior, and reduced-motion rules;
- available typecheck, lint, test, build, accessibility, and preview commands.

Prefer these site-wide mount points when present:

- Next.js App Router: `app/layout.tsx` or `src/app/layout.tsx`;
- Next.js Pages Router: `pages/_app.tsx` or `src/pages/_app.tsx`;
- Vite or Create React App: the root `App` component or existing app shell;
- React Router: the top shared layout outside route replacement.

Require an existing React 18 or 19 project. If the target is not React-capable, stop and explain the compatibility gap instead of converting the site.

## 2. Ask one concise setup question

Infer safe answers from the target and the user's request first. Ask only unresolved items, grouped into one message:

1. Companion: built-in Sprig or a supplied custom image?
2. Layout: compact or minimal?
3. Tracks: which audio files or URLs, titles, artists, optional artwork, and should a multi-track playlist be visible?
4. Theme: reuse the site's existing colors or use specified overrides?
5. Show album artwork?
6. Show the volume control?
7. Storage: local, session, or none?
8. Effects: musical notes and track-change confetti on or off?

If the user asks Codex to decide, prefer built-in Sprig, minimal layout, existing brand colors, artwork only when supplied, hidden volume on mobile-first sites, local storage with a unique site key, and gentle notes/confetti. Audio assets and track metadata still require a real source; never invent media.

## 3. Install the private tarball safely

Resolve the plugin root from this skill directory. The validated package is:

`../../vendor/maple-and-ember-sprig-player-0.1.0.tgz`

Its SHA-256 is:

`3efbc61982b6d01776dcb4e115feba6fbbe22bbc152d3e4d7dfd6108f4d99648`

Verify the checksum before installing. Copy the tarball into a target-owned `vendor/sprig-player/` directory using a collision-safe filename, then install that relative file with the target's existing package manager. Do not change package managers or install from the network.

Confirm that the installed dependency resolves as `@maple-and-ember/sprig-player` version `0.1.0` and that both package exports work:

- `@maple-and-ember/sprig-player`
- `@maple-and-ember/sprig-player/styles.css`

## 4. Add only site-owned integration files

Create:

- one site-owned configuration file, normally `sprig-player.config.ts`;
- one thin client wrapper, normally `SiteSprigPlayer.tsx`.

Use `defineSprigPlayerConfig` in the config and render only `<SprigPlayer config={config} />` in the wrapper. Keep assets and design choices in configuration rather than copying package logic or package CSS.

For Next.js, add `"use client"` to the wrapper. Import the package stylesheet from the framework's allowed global CSS entry. For other React builds, import it once from the wrapper or existing global entry, following the project's convention.

Translate layout intent without inventing package options:

- Compact: retain fuller information density and normally use a width near `760px` to `820px`.
- Minimal: normally hide playlist and volume, optionally hide artwork, and use a width near `640px` to `700px`.

Explicit answers always override these profiles.

## 5. Handle media and companion assets without overwriting

- Reference an existing public URL when the target already owns the asset.
- Otherwise copy into a dedicated target path such as `public/sprig-player/`.
- Compare bytes before reusing an existing filename.
- If different bytes occupy the desired path, add a descriptive suffix instead of replacing the file.
- Use root-relative browser URLs in configuration, not filesystem paths.
- Require useful artwork alt text. Require a name, URL, and description for a custom companion.
- Do not extract DJ Neil from the documentation example or make him a package default; the target must supply its own custom image.

## 6. Mount once without replacing the site

Import the wrapper into the identified shared layout and add it as a sibling after the site's existing content. Preserve providers, metadata, navigation, footers, route outlets, and children exactly as they are.

Use `layout.reservePageSpace` and the existing mobile navigation/safe-area measurements to prevent overlap. Keep the package's isolated `mae-sprig-player` styles and avoid broad selectors.

## 7. Preserve playback and accessibility behavior

- Keep playback driven by the audio element's real `play`, `pause`, `ended`, metadata, time, and error events.
- Keep initial and restored state paused.
- Restore only the selected track, time, and volume allowed by the chosen storage mode.
- Keep seek, previous, play/pause, next, and any enabled playlist/volume controls keyboard reachable.
- Preserve visible focus, live error/status announcements, meaningful track artwork text, and reduced-motion behavior.
- If a mobile platform ignores element volume, recommend hiding the volume control and using device buttons. Never leave a known-dead control without reporting it.

## 8. Validate proportionately

Follow [testing-checklist.md](references/testing-checklist.md). At minimum:

1. Verify the vendored tarball checksum and installed package/version.
2. Run the target's typecheck, regression tests, lint when relevant, and production build.
3. Run the Sprig package tests only when the matching package source checkout is already available. The distribution tarball intentionally contains no source tests; report that distinction instead of claiming they ran.
4. Inspect the rendered desktop and mobile layouts, including mobile navigation and safe areas.
5. Check keyboard operation, accessible names/status, reduced motion, storage, seeking, chosen volume behavior, track changes, asset loading, and audio errors.
6. Search the final target for accidental autoplay and duplicate site-wide mounts.

Do not delete copied legacy player code until the package-backed player passes. For a fresh integration, do not add copied playback or CSS engines at all.

## 9. Report concisely

Return:

- framework and mount point used;
- files created, changed, or copied;
- exact tarball/version installed;
- tests and builds with pass/fail/blocked status;
- visible differences requested by the user;
- manual browser/platform checks still needed;
- confirmation that autoplay is absent and no deployment or publication occurred.
