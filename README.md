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

The compiled plugin will be output to `dist/index.js`.

## Project Structure

```
src/
  index.ts      # Plugin entry point
  manifest.ts   # Plugin metadata (PluginManifest)
dist/           # Compiled output (gitignored)
```

## Plugin Overview

This template plugin iterates over all segments in the current score and counts chords and rests per track.

### Key APIs used

| API | Description |
|-----|-------------|
| `curScore` | The currently open score (global) |
| `score.newCursor()` | Creates a `Cursor` to traverse the score |
| `cursor.rewind(RewindMode.SCORE_START)` | Moves cursor to the beginning |
| `cursor.next()` | Advances to the next segment |
| `cursor.element` | The `EngravingItem` at the current position |
| `Qt.quit()` | Exits the plugin |

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm build` | Compile TypeScript to `dist/` |
| `pnpm typecheck` | Type-check without emitting files |
| `pnpm clean` | Remove `dist/` |
