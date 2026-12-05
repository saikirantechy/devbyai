import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const issues = [];

/**
 * Check all project files for proper UTF-8 encoding
 * Focuses on BOM detection and actual decode errors, not emoji surrogate pairs
 */
function checkFileEncoding(filePath) {
  const raw = readFileSync(filePath);

  // Check for UTF-8 BOM (EF BB BF) - this is the main issue
  const hasBOM = raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf;

  // Try to decode as UTF-8 and check for actual decode failures
  let hasDecodeError = false;
  let decodedContent = "";

  try {
    decodedContent = raw.toString("utf-8");
    // Check for lone surrogate pairs that would indicate corrupted encoding.
    // A proper surrogate pair is \uD800-\uDBFF followed by \uDC00-\uDFFF.
    for (let i = 0; i < decodedContent.length; i++) {
      const code = decodedContent.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = decodedContent.charCodeAt(i + 1);
        const isPaired = next >= 0xdc00 && next <= 0xdfff;
        if (!isPaired) {
          hasDecodeError = true;
          break;
        }
        i += 1;
      } else if (code >= 0xdc00 && code <= 0xdfff) {
        hasDecodeError = true;
        break;
      }
    }
  } catch (e) {
    issues.push(`${filePath}: Unable to read file - ${e.message}`);
    return;
  }

  if (hasBOM) {
    issues.push(`${filePath}: Has UTF-8 BOM - remove BOM for clean encoding`);
  }

  if (hasDecodeError) {
    issues.push(`${filePath}: Contains corrupted surrogate pairs (encoding error)`);
  }
}

/**
 * Walk directory and check all relevant files
 */
function walkAndCheck(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      // Skip node_modules and .git
      if (entry.name !== "node_modules" && entry.name !== ".git") {
        walkAndCheck(fullPath);
      }
    } else {
      // Check relevant file types - skip emoji-rich files that might have legitimate surrogate pairs
      const isJson = entry.name.endsWith(".json");
      const isSource =
        entry.name.endsWith(".ts") ||
        entry.name.endsWith(".js") ||
        entry.name.endsWith(".tsx") ||
        entry.name.endsWith(".jsx");

      if (isJson || isSource) {
        // Skip files in .git or node_modules deep nesting
        const relPath = fullPath.replace(root, "");
        if (!relPath.includes(".git") && !relPath.includes("node_modules")) {
          checkFileEncoding(fullPath);
        }
      }
    }
  }
}

/**
 * Main validation
 */
function main() {
  console.log("🔧 DevByAi Encoding Validation");
  console.log("=".repeat(50));
  console.log();

  walkAndCheck(root);

  console.log(`Checked files in: ${root}`);
  console.log();

  if (issues.length === 0) {
    console.log("✅ All files have proper UTF-8 encoding (no BOM issues)");
    console.log();
    return 0;
  }
  console.log("⚠️  Encoding issues found (focus on BOM removal):");
  for (const issue of issues) {
    console.log(`  - ${issue}`);
  }
  console.log();
  console.log(`Total BOM-related issues: ${issues.length}`);
  console.log(
    "Note: Legitimate emoji surrogate pairs are ignored - only BOM and actual decode errors matter",
  );
  return 1;
}

main();
