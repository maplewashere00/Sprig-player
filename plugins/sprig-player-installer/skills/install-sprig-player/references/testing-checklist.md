# Testing checklist

Record each item as passed, failed, blocked, or still manual. Never infer a browser pass from a build pass.

## Automated checks

- [ ] Vendored tarball SHA-256 matches the documented value.
- [ ] Installed package name is `@maple-and-ember/sprig-player` and version is `0.1.0`.
- [ ] Package entry point and `styles.css` export resolve.
- [ ] Target TypeScript check passes.
- [ ] Relevant target regression tests pass.
- [ ] Target lint passes when configured and relevant.
- [ ] Target production build passes.
- [ ] Matching package source tests pass when that source checkout is already available; otherwise clearly report that tests are not shipped in the tarball.
- [ ] Source search finds no `autoplay`, `autoPlay`, mount-time `play()`, copied playback engine, or duplicate site-wide mount.

## Desktop and mobile layout

- [ ] Desktop player preserves the site's hierarchy and does not hide content.
- [ ] Mobile widths near 390px and 430px have no clipping or horizontal scroll.
- [ ] Fixed mobile navigation and safe areas remain clear.
- [ ] Playlist, artwork, and volume visibility match the user's choices.
- [ ] Companion artwork remains visible without covering track text or controls.
- [ ] Track title truncation remains readable at narrow widths.

## Keyboard and accessibility

- [ ] Tab reaches companion play/pause, playlist trigger when enabled, seek, previous/play/next, and volume when enabled.
- [ ] Enter and Space activate buttons.
- [ ] Arrow keys move seek and enabled volume sliders.
- [ ] Focus indicators remain visible against the selected palette.
- [ ] Player, buttons, sliders, playlist, artwork, and status/error messages have useful accessible names.
- [ ] Audio errors appear in the polite live status region.

## Playback behavior

- [ ] New visit and reload start paused.
- [ ] Play/pause animation follows real audio events.
- [ ] Seeking changes the actual audio position.
- [ ] Previous, next, ended-track advancement, and playlist selection work.
- [ ] Track changes update title, artist, artwork, status, and stored index.
- [ ] Pausing and returning preserves only the selected storage mode's track/time/volume values.
- [ ] Volume changes actual audio where supported; unsupported mobile platforms use hardware buttons or hide the control.
- [ ] A bad audio URL produces a graceful error without breaking other controls.

## Motion and effects

- [ ] Paused companion uses the chosen idle behavior.
- [ ] Playing companion uses the chosen dance behavior.
- [ ] Notes and confetti match configuration.
- [ ] Reduced-motion mode removes dance, glow animation, notes, and confetti without hiding controls.

## Final report

- [ ] List every target file created, changed, or copied.
- [ ] List exact commands/checks and results.
- [ ] Name real-device or screen-reader checks still needed.
- [ ] Confirm no unrelated content, deployment, publication, push, or branch promotion occurred.
