// Entry program for news-image-20261128.
// It copies the approved artwork beside this file to the output folder.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const artworkPath = join(here, "entry.png");

if (!existsSync(artworkPath)) {
  throw new Error(`entry.png missing beside main.ts: ${artworkPath}`);
}

const artworkSize = statSync(artworkPath).size;
if (artworkSize === 0) {
  throw new Error("entry.png is empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outputPath = join(outDir, "entry.png");
copyFileSync(artworkPath, outputPath);

const outputSize = statSync(outputPath).size;
if (outputSize !== artworkSize) {
  throw new Error(`copy size mismatch: ${outputSize} !== ${artworkSize}`);
}
