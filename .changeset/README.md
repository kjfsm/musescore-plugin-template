# Changesets

This directory is used by [Changesets](https://github.com/changesets/changesets) to track pending version bumps.

## How to add a changeset

```bash
pnpm changeset
```

Follow the prompts to select a bump type (`major` / `minor` / `patch`) and write a summary.

## Release flow

1. Add a changeset: `pnpm changeset`
2. Commit and push to a feature branch, then open a PR
3. Merge the PR into `main`
4. The **Release** workflow automatically opens a "Version Packages" PR
5. Merge the "Version Packages" PR → the workflow builds the plugin and creates a GitHub Release with `plugin.qml` attached
