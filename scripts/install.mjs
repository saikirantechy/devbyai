// Build the current checkout, install a real copy via npm, and start in the caller's directory.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const cli = join(root, "apps", "cli");
const windows = process.platform === "win32";
const pnpm = ["exec", "--yes", "--package=pnpm@11.25.0", "--", "pnpm"];

function run(program, args, options = {}) {
  const result = spawnSync(program, args, { encoding: "utf8", stdio: "inherit", ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${program} ${args.join(" ")} failed (${result.signal ?? result.status}).`);
  }
  return result.stdout?.trim();
}

function npm(args, cwd, capture = false, env = process.env) {
  // Never interpolate project or temporary directory paths into a command shell.
  if (!args.every((arg) => /^[a-zA-Z0-9@=./_-]+$/.test(arg)))
    throw new Error("Invalid npm argument.");
  const options = { cwd, env, stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit" };
  return windows
    ? run("cmd.exe", ["/d", "/c", "npm.cmd", ...args], options)
    : run("npm", args, options);
}

function install() {
  const [major, minor] = process.versions.node.split(".").map(Number);
  if (major < 22 || (major === 22 && minor < 13)) {
    throw new Error("Building requires Node.js 22.13+ with npm. Node.js 24 is recommended.");
  }
  if (process.argv.slice(2).some((arg) => arg !== "--no-start")) {
    throw new Error("Usage: node scripts/install.mjs [--no-start]");
  }
  const { version } = JSON.parse(readFileSync(join(cli, "package.json"), "utf8"));
  const temp = mkdtempSync(join(tmpdir(), "devbyai-"));
  try {
    const prefix = npm(["prefix", "-g"], temp, true);
    const modules = npm(["root", "-g"], temp, true);
    const bin = windows ? prefix : join(prefix, "bin");
    const entry = join(modules, "devbyai", "dist", "index.js");

    console.log(`Building DevByAi ${version} for ${prefix}`);
    npm([...pnpm, "install", "--frozen-lockfile"], root);
    npm([...pnpm, "run", "build"], root);
    const [pack] = JSON.parse(
      npm(["pack", "--ignore-scripts", "--json"], cli, true, {
        ...process.env,
        npm_config_pack_destination: temp,
      }),
    );
    if (pack.filename !== `devbyai-${version}.tgz` || !existsSync(join(temp, pack.filename))) {
      throw new Error("npm did not produce the expected CLI package.");
    }
    npm(
      ["install", "-g", `./${pack.filename}`, "--ignore-scripts", "--no-audit", "--no-fund"],
      temp,
    );
    const installed = run(process.execPath, [entry, "--version"], {
      cwd: temp,
      stdio: ["ignore", "pipe", "inherit"],
    });
    const shim = join(bin, windows ? "devbyai.cmd" : "devbyai");
    if (installed !== version || !existsSync(shim)) {
      throw new Error(`Could not verify DevByAi ${version} at ${shim}.`);
    }
    console.log(`Installed DevByAi ${version} at ${shim}`);
    const normalize = (path) => (windows ? resolve(path).toLowerCase() : resolve(path));
    if (
      !(process.env.PATH ?? "").split(delimiter).some((p) => p && normalize(p) === normalize(bin))
    ) {
      console.warn(`Add "${bin}" to your user PATH and reopen the terminal to use devbyai.`);
    }
    return entry;
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

try {
  const entry = install();
  if (process.stdin.isTTY && !process.argv.includes("--no-start")) {
    run(process.execPath, [entry]);
  }
} catch (error) {
  console.error(`DevByAi: ${error.message}`);
  process.exitCode = 1;
}
