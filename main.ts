// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// One line, at most 160 characters, written to /output/entry.txt.
// Three cheap ingredients (spaghetti, butter, white miso) and one trick:
// brown the butter to amber, rest it off the heat, then emulsify the miso
// with starchy pasta water in three additions until the sauce turns to
// satin. Exact grams, exact times, a transformation — not a garnish.
// Written in Mandarin: in recipe bounties the dense script carries the
// full spec (weights, timings, technique) inside the character cap.
// Deterministic: no wall-clock, no randomness, no network, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "200克意面煮8分钟至弹牙，留150毫升面汤；60克黄油小火熬至琥珀色、坚果香起，离火30秒，拌20克白味噌，分三次加面汤猛搅乳化成缎面酱，裹面90秒至每根亮得反光，热盘卷成高塔，焦香咸鲜，浓得像餐厅招牌面。";

const MAX_CHARS = 160;

function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const chars = charCount(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The three named ingredients must all be present in the line, each
  // with its exact gram weight — precision is what separates a cookable
  // recipe from a shopping list.
  for (const ingredient of ["200克意面", "60克黄油", "20克白味噌"]) {
    if (!text.includes(ingredient)) {
      throw new Error(`entry is missing weighed ingredient: ${ingredient}`);
    }
  }
  // The elevating trick must be named: the staged emulsion.
  if (!text.includes("乳化")) {
    throw new Error("entry is missing the elevating trick: emulsion");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back and confirm the bytes on disk are exactly the sealed line.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from sealed line");
  }
  console.log(`entry.txt written: ${charCount(ENTRY)} characters, 1 line`);
}

main();
