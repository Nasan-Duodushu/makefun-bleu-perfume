import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Citrus Woods (25 g, inspired by the public Bleu de Chanel notes, not its formula)
Weigh into a clean glass bottle: perfumer's alcohol 19.0 g, distilled water 1.0 g, lemon oil 1.2 g, grapefruit oil 1.0 g, mint oil 0.3 g, ginger oil 0.5 g, cedarwood oil 1.0 g, sandalwood oil 0.7 g, incense oil 0.3 g.
Cap and roll gently for 1 minute; do not shake hard. Rest in a dark cupboard 14 days, rolling once daily, then chill 1 hour and decant off any sediment. The citrus opens bright, mint and ginger cool it, and cedar, sandalwood and incense leave a dry woody trail.
Safety: patch-test one drop inside the elbow and wait 24 hours; stop if it itches or reddens, and keep away from flame.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe.length);
