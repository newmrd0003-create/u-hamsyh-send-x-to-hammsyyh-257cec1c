import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Copies POST.json into the output directory for the make.fun submission.
// No network access, no wall-clock use, fully deterministic.

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
copyFileSync("POST.json", join(outputDir, "POST.json"));
console.log(`POST.json copied to ${join(outputDir, "POST.json")}`);
