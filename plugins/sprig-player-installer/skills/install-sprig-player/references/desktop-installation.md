# Desktop installation and testing

This plugin is a local marketplace bundle. It is not published or installed automatically.

## Install on desktop

1. Extract or clone the `sprig-player` repository into a stable local folder, for example:

   - macOS/Linux: `~/CodexPlugins/sprig-player`
   - Windows: `%USERPROFILE%\CodexPlugins\sprig-player`

2. In a desktop terminal, add the extracted folder as a local marketplace:

   ```bash
   codex plugin marketplace add "$HOME/CodexPlugins/sprig-player"
   ```

   In PowerShell:

   ```powershell
   codex plugin marketplace add "$HOME\CodexPlugins\sprig-player"
   ```

3. Install the plugin from its local marketplace:

   ```bash
   codex plugin add sprig-player-installer@maple-and-ember-local
   ```

4. Confirm it appears:

   ```bash
   codex plugin list
   ```

5. Open a new Codex conversation so the new skill is loaded.

## Desktop test

Use a disposable clean React sample site with one real or test audio asset. Give Codex this prompt:

> Use the Sprig Player Installer plugin to add the private Sprig Player to this clean sample website. Use built-in Sprig, minimal layout, the existing site colors, no artwork, no volume control, local storage, and gentle notes/confetti. Use my supplied audio file as the only track. Keep playback paused by default, mount it site-wide, do not deploy or publish, and run every relevant check before reporting the exact files changed.

Confirm the plugin asks only for missing audio metadata or other genuinely unresolved setup values. Inspect both desktop and mobile layouts before treating the test as complete.
