// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tell the new succulent the sunlight's a rumor, the watering can's been decorative since March, and my will's written on a brown leaf.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  try {
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {}
}
console.log(line);
