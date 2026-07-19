# Troubleshooting

## Package will not install

- Confirm the target uses React 18 or 19.
- Confirm the tarball checksum matches the configuration reference.
- Copy the tarball into the target before adding the dependency so the lockfile stores a stable relative `file:` reference.
- Use the package manager that owns the existing lockfile.
- Do not fall back to npm or GitHub publication; this release is private.

## Styles are missing or rejected

Import `@maple-and-ember/sprig-player/styles.css` exactly once.

Next.js may require global CSS imports in `app/layout.tsx` or `pages/_app.tsx`. Keep the player wrapper as a client component, but move only the stylesheet import to the framework-approved global entry.

## Hydration or browser-global error

Add `"use client"` to a Next.js wrapper and mount the wrapper from the shared layout. Do not render the audio player inside a server-only component without a client boundary.

## Player appears twice

Search for every `<SiteSprigPlayer />` and `<SprigPlayer />` mount. Keep exactly one shared-layout mount. Do not also mount it per route.

## Player covers navigation or content

- Inspect the site's fixed mobile navigation height and z-index.
- Set `mobileBottom` with `env(safe-area-inset-bottom)`.
- Keep `reservePageSpace: true` or preserve equivalent site-owned clearance.
- Test widths around 390px, 430px, 760px, and desktop.

## Audio does not load

- Open the configured audio URL directly and confirm a successful response and audio MIME type.
- Confirm copied assets are under the framework's public/static root.
- Check filename case on case-sensitive hosts.
- For remote audio, check CORS and mixed-content restrictions.
- Trigger an invalid URL once during testing and confirm the polite error message is announced.

## Volume slider moves but sound does not change

Some mobile browsers reserve media volume for device hardware controls. If real-device testing shows no effect, set `features.volume: false` and document that the phone's volume buttons control sound. Do not leave a known-dead slider visible.

## Stored state is surprising

- Use a unique site-owned storage key.
- Increment the key suffix only when intentionally starting a new saved-state schema.
- `local` survives browser restarts; `session` survives reloads in the same tab session; `none` restores nothing.
- Track, time, and volume may restore. Active playback never restores and autoplay must remain absent.

## Custom companion is missing or poorly sized

- Confirm the root-relative image URL and asset filename.
- Keep transparent padding in mind when tuning `imageLayout` sizes and offsets.
- Check desktop, mobile, and compact values separately.
- Use `objectFit: "contain"` unless the user explicitly wants cropping.

## Reduced motion still animates

Confirm the package stylesheet is loaded and no site rule overrides its `prefers-reduced-motion` selectors. Do not add `!important` site animations over the package's reduced-motion behavior.
