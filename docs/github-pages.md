# Publishing Storybook on GitHub Pages

The Storybook is built as a static site that works under the repository path
(`/DesignSystem/`) and is published with GitHub Actions. Agents never edit `.github/`, so the
workflow below is a proposal: the maintainer copies it and enables Pages once.

## Expected URL

`https://up201905892.github.io/DesignSystem/`

It is computed from the `repository` field of the root `package.json`
(`https://<owner>.github.io/<repository-name>/`). The link only works after the maintainer has
completed the steps below.

## Example app

The example app (`apps/example`) is published in the same site, in the `example/` sub-folder:
`https://up201905892.github.io/DesignSystem/example/`. `pnpm build:pages` builds it (with a
relative base, so it opens from any sub-folder) and copies it to
`apps/docs/storybook-static/example/` with a Node script (`apps/docs/scripts/copy-example.mjs`);
nothing from the Storybook is replaced. The proposed workflow below does not change: the same
artifact now includes the sub-folder, so if it is already installed nothing more is needed.

## Proposed workflow

Save this content as `.github/workflows/pages.yml`:

```yaml
name: Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build:pages
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: apps/docs/storybook-static

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Steps for the maintainer

1. Copy the file above to `.github/workflows/pages.yml` and commit it to `main`.
2. In the repository go to Settings → Pages and set the source to "GitHub Actions".
3. Run the workflow (push to `main`, or "Run workflow" in the Actions tab) and confirm that the
   site opens at `https://up201905892.github.io/DesignSystem/`.

## Testing locally

```
pnpm build:pages     # builds the packages and the static Storybook in apps/docs/storybook-static/
pnpm preview:pages   # serves it at http://localhost:6008/DesignSystem/ (app: .../DesignSystem/example/)
pnpm test:pages      # opens the site under the base path in Chromium and checks it
```

`pnpm build:pages` leaves a `.nojekyll` file in the output folder. All assets use relative paths,
so the site also works at `/`. `pnpm test:pages` needs Chromium (`pnpm test:a11y:setup`) and exits
with a non-zero code if "Getting started" does not appear, if the `Button/Primary` story does not
render, if the example app does not show "Overview", the "Tasks" table and a working theme toggle,
or if any request ends in an error status. The port can be changed with `PAGES_PORT`.
