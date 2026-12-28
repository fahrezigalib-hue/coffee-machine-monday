// The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow on Monday
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "It's Monday, I spent the weekend full of cold grounds and your regrets, so forgive me if my first cup is also processing things.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${ENTRY_LINE}\n`, "utf8");
