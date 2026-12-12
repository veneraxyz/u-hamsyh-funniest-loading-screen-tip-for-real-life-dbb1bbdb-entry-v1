import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Meal-prep five identical lunches on Sunday; by Wednesday, you'll pay for takeout to escape your own cooking.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip + "\n", "utf8");
