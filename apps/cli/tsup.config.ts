import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node20",
  clean: true,
  dts: false,
  // Some bundled transitive dependencies are CommonJS and call `require()` on
  // Node built-ins. The banner provides a real CommonJS require in the ESM
  // output; tsup keeps the shebang first.
  banner: {
    js: 'import { createRequire as __devbyaiCreateRequire } from "node:module"; const require = __devbyaiCreateRequire(import.meta.url);',
  },
  // The @devbyai/* packages are private workspace packages. Inline them so the
  // published `devbyai` tarball is self-contained. Third-party packages stay
  // external and are declared in `dependencies`.
  noExternal: [/^@devbyai\//],
});
