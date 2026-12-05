import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const issues = [];

/**
 * Check JSON files for validity and encoding
 */
function checkJSONFiles() {
  const jsonFiles = [];

  function walk(dir) {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "node_modules" && entry.name !== ".git") {
          walk(fullPath);
        }
      } else if (entry.name.endsWith(".json") && entry.name !== "pnpm-lock.yaml") {
        jsonFiles.push(fullPath);
      }
    }
  }

  walk(root);

  for (const file of jsonFiles) {
    try {
      const content = readFileSync(file, "utf-8");
      const _parsed = JSON.parse(content);
      // Check for BOM
      const raw = readFileSync(file);
      if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
        issues.push(`${file}: Has UTF-8 BOM (should be removed)`);
      }
    } catch (e) {
      issues.push(`${file}: Invalid JSON - ${e.message}`);
    }
  }

  return jsonFiles.length > 0 ? jsonFiles.length : 0;
}

/**
 * Check TypeScript/JS files for encoding issues
 */
function checkSourceFiles() {
  const sourceFiles = [];
  const extensions = [".ts", ".js", ".jsx", ".tsx"];

  function walk(dir) {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "node_modules" && entry.name !== ".git") {
          walk(fullPath);
        }
      } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
        sourceFiles.push(fullPath);
      }
    }
  }

  walk(root);

  for (const file of sourceFiles) {
    try {
      const content = readFileSync(file, "utf-8");
      // Check for NUL bytes, which indicate invalid text encoding
      if (content.length > 0 && content.includes("\u0000")) {
        issues.push(`${file}: Contains NUL bytes`);
      }
    } catch (e) {
      issues.push(`${file}: Read error - ${e.message}`);
    }
  }

  return sourceFiles.length;
}

/**
 * Check that key configuration files exist
 */
function checkConfigFiles() {
  const requiredFiles = ["package.json", "pnpm-workspace.yaml", "tsconfig.json", ".editorconfig"];

  const foundFiles = requiredFiles.filter((f) => existsSync(join(root, f)));
  const missingFiles = requiredFiles.filter((f) => !existsSync(join(root, f)));

  if (missingFiles.length > 0) {
    issues.push(`Missing required config files: ${missingFiles.join(", ")}`);
  }

  return { found: foundFiles.length, missing: missingFiles.length };
}

/**
 * Check Node.js version
 */
function checkNodeVersion() {
  const nodeVersion = process.version;
  const major = Number.parseInt(nodeVersion.slice(1).split(".")[0], 10);

  if (major < 18) {
    issues.push(`Node.js v18+ required, but running v${nodeVersion}`);
  }

  return nodeVersion;
}

/**
 * Run all validations and report results
 */
function main() {
  console.log("🔍 DevByAi Project Validation");
  console.log("=".repeat(50));
  console.log();

  // Check JSON files
  const jsonCount = checkJSONFiles();
  console.log(`📦 JSON files checked: ${jsonCount}`);

  // Check source files
  const sourceCount = checkSourceFiles();
  console.log(`📄 Source files checked: ${sourceCount}`);

  // Check config files
  const configResult = checkConfigFiles();
  console.log(`⚙️  Config files: ${configResult.found} found, ${configResult.missing} missing`);

  // Check Node version
  const nodeVersion = checkNodeVersion();
  console.log(`🟢 Node.js: ${nodeVersion}`);

  // Report results
  console.log();
  if (issues.length === 0) {
    console.log("✅ All validations passed!");
    return 0;
  }
  console.log("⚠️  Issues found:");
  for (const issue of issues) {
    console.log(`  - ${issue}`);
  }
  console.log();
  console.log(`Total issues: ${issues.length}`);
  return 1;
}

main();
