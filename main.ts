import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 1000;
const OUTPUT_FILENAME = "entry.txt";

// Inspired-by only, built solely from the seven public notes. The grams
// sum to a 3.00g concentrate in 17.00g perfumer's alcohol (a 15% spray):
// tuberose leads the floral heart, almond/coffee open, and the
// tonka-cacao-vanilla base carries the drydown. Safety is stated before
// mixing (supplier skin-safe maxima) and again at first use (patch test).
const RECIPE =
  "Good Girl-inspired (not original), 20g spray: weigh cosmetic-grade oils — almond 0.30g, coffee 0.45g, tuberose 0.60g, jasmine sambac 0.45g, tonka bean 0.45g, cacao 0.30g, vanilla 0.45g (3.00g total) — checking each supplier's skin-safe maximum first. In a clean beaker add tonka, cacao, vanilla; swirl. Add tuberose, jasmine; then almond, coffee, swirling 30 seconds each time. Stir in 17.00g perfumer's alcohol, funnel into a dark spray bottle, cap, shake 1 minute. Macerate cool and dark 3-4 weeks, shaking daily the first week, then rest 48 hours; if cloudy, chill overnight and coffee-filter. Label with date and ingredients. Expect almond-coffee opening, white-floral heart, warm tonka-cacao-vanilla drydown; if coffee dominates, next batch move 0.10g from coffee to tuberose. Patch-test one spray inside the elbow, wait 24-48 hours, and do not use if redness, itching or burning occurs; avoid eyes, broken skin, flames; keep from children.";

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function validateRecipe(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Recipe must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("Recipe must be a single line");
  if (trimmed.length > MAX_LENGTH) {
    throw new Error(`Recipe exceeds ${MAX_LENGTH} characters: ${trimmed.length}`);
  }
  return trimmed;
}

function main(): void {
  const recipe = validateRecipe(RECIPE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILENAME), `${recipe}\n`, "utf8");
}

main();
