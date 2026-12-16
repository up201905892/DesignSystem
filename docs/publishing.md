# Publishing guide

This guide describes how the maintainer publishes the packages to npm. Publishing is a **manual step**: no agent publishes to npm or pushes to the remote. The commands in steps 4 to 6 (`pnpm publish --dry-run`, `changeset publish` and `git push`) are blocked in the agents' permissions, so only the maintainer can run them.

The repository publishes three packages that always share the same version (`fixed` group in `.changeset/config.json`):

- `@up201905892/tokens`
- `@up201905892/icons`
- `@up201905892/ui`

The repository is left ready for version `1.0.0`: the versions are already bumped, every `CHANGELOG.md` has its `1.0.0` entry and no changeset is pending.

## When to publish

Publish only after the Documentation phase (DS-042 to DS-048) is done. The README files and the `homepage` field of each `package.json` are included in the published packages, so they must be the final ones before the first release.

## 1. Prerequisites

- An npm account with the `@up201905892` scope created (the scope is your username, or an organization you own).
- Two-factor authentication enabled on the account (npm asks for a one-time password when publishing).
- Authenticated in the terminal: `npm login`, then check with `npm whoami`.

## 2. Check the repository

- The `develop` branch is merged into `main` (pull request `develop` to `main`).
- The CI is green on `main`.
- Your local checkout is on `main`, up to date and clean: `git checkout main && git pull && git status`.

## 3. Install, build and verify

```sh
pnpm install --frozen-lockfile && pnpm build && pnpm verify:package
```

`pnpm verify:package` packs the three packages, runs publint and attw on every tarball and installs them in a consumer project. It needs network access and takes about a minute. It must exit with code 0.

## 4. Dry run

```sh
pnpm -r publish --dry-run --access public
```

Nothing is uploaded. Check in the output that:

- the three packages are listed, each with version `1.0.0`;
- the tarball only has `dist/`, `package.json`, `README.md` and `LICENSE` (plus `LICENSE-LUCIDE` in icons), with no `src/`, tests or stories;
- the access is `public` and the registry is `https://registry.npmjs.org/`.

## 5. Publish

```sh
pnpm changeset publish
```

npm asks for the one-time password. The command publishes every package whose version is not yet on the registry and creates one git tag per package (for example `@up201905892/ui@1.0.0`).

## 6. Push the commits and tags

```sh
git push --follow-tags
```

## 7. Confirm the release

```sh
npm view @up201905892/ui version
npm view @up201905892/tokens version
npm view @up201905892/icons version
```

All three must print `1.0.0`. Then install the library in an empty project:

```sh
mkdir ds-smoke && cd ds-smoke && npm init -y
npm install react react-dom @up201905892/ui
```

Import `@up201905892/ui/styles.css` and render a `Button` to confirm it works.

## 8. Create the GitHub release

Create a release on GitHub for the tag `@up201905892/ui@1.0.0` and paste the `1.0.0` section of `packages/ui/CHANGELOG.md` as the description (add the tokens and icons sections if you want a single release note).

## 9. If something goes wrong

- **The version is already published** (npm does not allow overwriting a version): do not try to publish it again. Fix the problem and release a `patch` (see below).
- **A broken version was published**: mark it with `npm deprecate "@up201905892/ui@1.0.0" "Broken release, use 1.0.1"`, then release a `patch` with the fix. Do not use `npm unpublish` except in the first 72 hours and when nobody can have installed it.
- **Only some packages were published** (for example a network error halfway): run `pnpm changeset publish` again; it skips the versions that already exist on the registry.

## Releasing later versions

1. Add a changeset for each change: `pnpm changeset` (choose `patch`, `minor` or `major`).
2. Run `pnpm version-packages` to bump the versions and write the changelogs.
3. Commit, merge into `main`, and repeat steps 3 to 9 of this guide.
