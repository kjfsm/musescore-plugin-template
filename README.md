# musescore-plugin-template

A simple MuseScore 4 plugin template using TypeScript and `@kjfsm/musescore-plugin-sdk-types`.

## Requirements

- [pnpm](https://pnpm.io/) v9+
- Node.js v20+
- MuseScore 4

## Getting Started

```bash
pnpm install
pnpm build
```

Install `plugin.qml` in MuseScore via **Plugins > Plugin Manager**.

## Project Structure

```
plugin.qml        # MuseScore plugin entry point (install this in MuseScore)
src/
  index.ts        # TypeScript source — same logic, with full type safety
  manifest.ts     # PluginManifest definition
dist/             # Compiled TypeScript output (gitignored)
.changeset/       # Pending version bumps (managed by Changesets)
.github/
  workflows/
    release.yml   # CI: creates version PRs and GitHub Releases automatically
```

## Plugin Overview

Iterates over all segments in the current score and counts chords and rests per track, then logs a summary to the MuseScore console.

### Key APIs used

| API | Description |
|-----|-------------|
| `curScore` | The currently open score (global) |
| `score.newCursor()` | Creates a `Cursor` to traverse the score |
| `cursor.rewind(0)` | Moves cursor to score start (`RewindMode.SCORE_START`) |
| `cursor.next()` | Advances to the next segment |
| `cursor.element` | The `EngravingItem` at the current position |
| `Qt.quit()` | Exits the plugin |

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm build` | Compile TypeScript to `dist/` |
| `pnpm typecheck` | Type-check without emitting files |
| `pnpm clean` | Remove `dist/` |
| `pnpm changeset` | Add a new changeset (version bump) |

## Release Flow

This project uses [Changesets](https://github.com/changesets/changesets) for versioning.

1. **Add a changeset** after making changes:
   ```bash
   pnpm changeset
   # choose: patch / minor / major
   # write a short summary
   ```
2. **Commit and push** to a feature branch, then open a PR to `main`.
3. **Merge the PR** — the Release CI workflow opens a **"Version Packages"** PR automatically.
4. **Merge the "Version Packages" PR** — CI builds the plugin and publishes a **GitHub Release** with `plugin.qml` and `dist/index.js` attached.
