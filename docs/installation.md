# Installation

## Status

The public npm package name is `devbyai`. The name is available on the npm
registry, but the package has **not been published yet**.

| Method | Status |
| --- | --- |
| `npm install -g devbyai` (public registry) | Not available until the package is published |
| Local tarball install (`npm pack` + `npm install -g ./devbyai-0.1.0.tgz`) | Verified |
| From source (`pnpm install && pnpm build && pnpm dev`) | Verified |

Do not advertise the public-registry command as working until a real publish
has been completed and re-verified.

## Requirements

- Node.js **v20 or later**
- npm (bundled with Node.js)

Building from source also requires pnpm and Git.

```bash
node --version
npm --version
```

## Verified local installation

From a clone of the repository:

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

The script performs the complete local onboarding path:

1. builds the CLI with tsup;
2. checks the shebang and confirms no `@devbyai/*` imports remain;
3. creates an npm tarball with `npm pack`;
4. verifies the tarball name and contents;
5. installs it into an isolated global prefix;
6. runs `devbyai --version` through both the package entry point and the
   generated global executable.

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

## Upgrade and uninstall

Once published:

```bash
npm install -g devbyai@latest
npm uninstall -g devbyai
```

Until then, replace the tarball version and reinstall it to upgrade.
