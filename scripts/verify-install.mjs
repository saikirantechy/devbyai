#!/usr/bin/env node
/**
 * Verify that the CLI can be packaged and installed through npm.
 *
 * This reproduces the public onboarding flow locally:
 *   1. build the CLI
 *   2. produce an npm tarball
 *   3. install it into a throw-away global prefix
 *   4. run the installed `devbyai` executable
 *
 * It does not publish anything. Pass --keep to keep the temporary directory.
 */

import { execSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cliDir = join(root, "apps", "cli");
const keep = process.argv.includes("--keep");
const isWin = process.platform === "win32";

const failures = [];

function step(message) {
  console.log(`\n  ${message}`);
}

function pass(message) {
  console.log(`  PASS  ${message}`);
}

function fail(message) {
  console.log(`  FAIL  ${message}`);
  failures.push(message);
}

function run(command, args, options = {}) {
  const line = [command, ...args].map(quoteArg).join(" ");
  return execSync(line, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  });
}

function quoteArg(value) {
  return /[\s"&|<>^]/.test(value) ? `"${value.replaceAll('"', '\\"')}"` : value;
}

// ---------------------------------------------------------------------------
// 1. Build
// ---------------------------------------------------------------------------

step("Building the CLI");
run(isWin ? "pnpm.cmd" : "pnpm", ["--filter", "devbyai", "build"], { cwd: root });
pass("CLI build completed");

const entry = join(cliDir, "dist", "index.js");
if (!existsSync(entry)) {
  fail(`Missing build output: ${entry}`);
  process.exit(1);
}

const source = readFileSync(entry, "utf8");

if (!source.startsWith("#!/usr/bin/env node")) {
  fail("dist/index.js is missing the node shebang");
} else {
  pass("dist/index.js starts with the node shebang");
}

const unresolved = source.match(/from\s+"@devbyai\/[^"]+"/g);
if (unresolved) {
  fail(`Bundle still imports workspace packages: ${unresolved.join(", ")}`);
} else {
  pass("Bundle inlines all @devbyai/* workspace packages");
}

// ---------------------------------------------------------------------------
// 2. Pack
// ---------------------------------------------------------------------------

const tmp = mkdtempSync(join(tmpdir(), "devbyai-install-"));
process.on("exit", () => {
  if (!keep) {
    rmSync(tmp, { recursive: true, force: true });
  }
});
const packDir = join(tmp, "pack");
const prefix = join(tmp, "prefix");
mkdirSync(packDir, { recursive: true });

step("Packing the npm tarball");
const packOutput = run(
  isWin ? "npm.cmd" : "npm",
  ["pack", "--ignore-scripts", "--json", "--pack-destination", packDir],
  { cwd: cliDir },
);
const [packResult] = JSON.parse(packOutput);
const tarball = join(packDir, packResult.filename);

pass(`Created ${packResult.filename} (${packResult.size} bytes)`);

const fileNames = new Set((packResult.files ?? []).map((file) => file.path));
for (const required of ["package.json", "dist/index.js"]) {
  if (fileNames.has(required)) {
    pass(`Tarball contains ${required}`);
  } else {
    fail(`Tarball is missing ${required}`);
  }
}

if (packResult.name !== "devbyai") {
  fail(`Unexpected package name: ${packResult.name}`);
} else {
  pass(`Package name is ${packResult.name}`);
}

// ---------------------------------------------------------------------------
// 3. Install globally into an isolated prefix
// ---------------------------------------------------------------------------

step("Installing the tarball into an isolated global prefix");
run(
  isWin ? "npm.cmd" : "npm",
  ["install", "-g", "--prefix", prefix, tarball, "--no-audit", "--no-fund", "--ignore-scripts"],
  { cwd: root },
);
pass("Global install completed");

const installedEntry = join(prefix, "node_modules", "devbyai", "dist", "index.js");
if (existsSync(installedEntry)) {
  pass("Installed package entry point exists");
} else {
  fail(`Installed entry point is missing: ${installedEntry}`);
}

// ---------------------------------------------------------------------------
// 4. Run the installed executable
// ---------------------------------------------------------------------------

const expectedVersion = JSON.parse(readFileSync(join(cliDir, "package.json"), "utf8")).version;
const versionPattern = new RegExp(`\\b${expectedVersion.replaceAll(".", "\\.")}\\b`);

function checkVersion(label, result) {
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
  if (result.status === 0 && versionPattern.test(output)) {
    pass(`${label} reports version ${expectedVersion}`);
  } else {
    fail(`${label} failed (exit ${result.status}): ${output || "<no output>"}`);
  }
}

step("Running the installed command");
checkVersion(
  "node dist/index.js --version",
  spawnSync(process.execPath, [installedEntry, "--version"], { encoding: "utf8" }),
);

const shim = isWin ? join(prefix, "devbyai.cmd") : join(prefix, "bin", "devbyai");
if (!existsSync(shim)) {
  fail(`Global executable shim is missing: ${shim}`);
} else {
  pass(`Global executable shim exists: ${shim}`);
  const shimResult = isWin
    ? spawnSync("cmd.exe", ["/c", shim, "--version"], { encoding: "utf8" })
    : spawnSync(shim, ["--version"], { encoding: "utf8" });
  checkVersion("devbyai --version (global shim)", shimResult);
}

// ---------------------------------------------------------------------------
// Cleanup and report
// ---------------------------------------------------------------------------

if (keep) {
  console.log(`\n  Kept temporary files at ${tmp}`);
} else {
  rmSync(tmp, { recursive: true, force: true });
}

console.log();
if (failures.length > 0) {
  console.log(`  INSTALL VERIFICATION FAILED (${failures.length} problem(s))`);
  process.exit(1);
}

console.log("  INSTALL VERIFICATION PASSED");
console.log("  Verified: build -> npm pack -> isolated global install -> devbyai --version");
