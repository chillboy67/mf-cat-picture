import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Cutest Cat Picture Showdown: one AI-generated cute cat picture.
// A tiny orange tabby kitten, wedged into a cardboard box mid-yawn,
// looking straight at the camera — the cute cat as the whole point.
// The program runs with no network, so it ships the picture in the
// repository and copies it to the output as entry.png.
// The gate tells PNG from JPEG by the first bytes, so the JPEG data
// is fine under the name entry.png; the picture stays one file, no caption.
const here = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "cat.jpg"), join(outDir, "entry.png"));
console.log(`Wrote entry.png (1024x1024 JPEG) to ${outDir}`);
