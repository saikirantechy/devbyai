# Installation

## Status

The supported installation path builds the CLI from this repository. Use a
checkout you trust. No public npm release of DevByAi is required.

| Method | Status |
| --- | --- |
| One-command installer (`node scripts/install.mjs`) | Verified on Linux with Node.js 24 |
| Local tarball install (`npm pack` + `npm install -g ./devbyai-0.1.0.tgz`) | Verified |
| From source (`pnpm install && pnpm build && pnpm dev`) | Verified |

Do not advertise the public-registry command as working until a real publish
has been completed and re-verified.

## Install and run

In a checkout of DevByAi, run the following from the repository root.

```sh
node scripts/install.mjs
```

- The source installer needs Node.js 22.13 or later, npm, internet access
  and a writable npm global directory. Node.js 24 is recommended. Use Git to
  clone and update the source. The built CLI declares Node.js 20 or later.
- npm temporarily provides pnpm 11.25.0. The installer uses the frozen lockfile,
  builds the workspace, packs the CLI and replaces the npm global copy.
- The session starts in the calling directory on an interactive terminal.
  Use `node scripts/install.mjs --no-start` to install without starting it.
- Check `devbyai --version` in a new terminal. If needed, add the printed
  executable directory to your user PATH. On Windows use `npm prefix -g`.
  On macOS or Linux add the `bin` directory under that prefix.
- The installed package is independent of the checkout. Run `devbyai` in any
  project. To upgrade, update the original checkout and rerun the installer.
  Remove the global copy with `npm uninstall -g devbyai`.

## Verified local installation

For manual packaging, install pnpm 11 first. From a clone of the repository:

```bash
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai
pnpm install
pnpm build
npm pack ./apps/cli
npm install -g ./devbyai-0.1.0.tgz
devbyai --version
```

The CLI package is named `devbyai` and exposes a `devbyai` executable. The
build inlines the private `@devbyai/*` workspace packages into a single ESM
bundle, so the published tarball has no dependencies on unpublished workspace
packages.

## Automated verification

```bash
pnpm verify:install
```

The verifier runs the installer from a temporary directory with an isolated
npm prefix. It checks the package name, files, shebang, bundled workspace
dependencies, installed entry point and generated launcher. Both entry points
must return the version declared by the CLI.

The temporary prefix is removed afterwards. Pass `--keep` to inspect it:

```bash
node scripts/verify-install.mjs --keep
```

## Publishing (maintainers)

Publishing is an owner decision and is not automated. When authorized:

```bash
cd apps/cli
npm publish
```

`prepack` rebuilds the CLI before the tarball is created. After publishing,
re-run the public onboarding flow from a clean machine or container:

```bash
npm install -g devbyai
devbyai --version
```

Only then should the README and website present `npm install -g devbyai` as
available.
