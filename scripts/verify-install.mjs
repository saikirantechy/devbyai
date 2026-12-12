#!/usr/bin/env node
// Exercise the documented installer without touching the user's global CLI.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../apps/cli/", import.meta.url));
const installer = fileURLToPath(new URL("./install.mjs", import.meta.url));
const windows = process.platform === "win32";
const temp = mkdtempSync(join(tmpdir(), "devbyai-check-"));
const prefix = join(temp, "global prefix");
const env = { ...process.env };
for (const key of Object.keys(env)) {
  if (key.toLowerCase() === "npm_config_prefix") delete env[key];
}
env.NPM_CONFIG_PREFIX = prefix;
const options = { cwd: temp, env, encoding: "utf8" };

try {
  console.log("Testing the source installer from outside the repository");
  execFileSync(process.execPath, [installer, "--no-start"], { ...options, stdio: "inherit" });

  const manifest = JSON.parse(readFileSync(join(cli, "package.json"), "utf8"));
  const args = ["pack", "--dry-run", "--ignore-scripts", "--json"];
  const pack = windows
    ? execFileSync("cmd.exe", ["/d", "/c", "npm.cmd", ...args], { ...options, cwd: cli })
    : execFileSync("npm", args, { ...options, cwd: cli });
  const [info] = JSON.parse(pack);
  assert.equal(info.name, "devbyai");
  assert.equal(info.filename, `devbyai-${manifest.version}.tgz`);
  for (const file of ["package.json", "dist/index.js"]) {
    assert.ok(
      info.files.some(({ path }) => path === file),
      `Missing from tarball: ${file}`,
    );
  }

  const pkg = join(windows ? prefix : join(prefix, "lib"), "node_modules", "devbyai");
  assert.ok(!lstatSync(pkg).isSymbolicLink(), "Installation must survive moving the checkout");
  const entry = join(pkg, "dist", "index.js");
  const source = readFileSync(entry, "utf8");
  assert.ok(source.startsWith("#!/usr/bin/env node"), "Missing Node.js shebang");
  assert.doesNotMatch(source, /from\s+["']@devbyai\//);
  assert.equal(
    execFileSync(process.execPath, [entry, "--version"], options).trim(),
    manifest.version,
  );

  const bin = windows ? prefix : join(prefix, "bin");
  const shim = windows
    ? execFileSync("cmd.exe", ["/d", "/c", ".\\devbyai.cmd", "--version"], { ...options, cwd: bin })
    : execFileSync(join(bin, "devbyai"), ["--version"], options);
  assert.equal(shim.trim(), manifest.version);
  console.log(
    `PASS  DevByAi ${manifest.version} package, installed entry point and global command`,
  );
} finally {
  if (process.argv.includes("--keep")) console.log(`Kept test files at ${temp}`);
  else rmSync(temp, { recursive: true, force: true });
}
