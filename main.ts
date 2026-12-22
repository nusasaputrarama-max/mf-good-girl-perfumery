import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Inspired-by kitchen recipe: only the seven public Good Girl notes,
// weighed in grams so a beginner can repeat the batch exactly.
const entry = `Good Girl, Inspired — Kitchen Perfumery (30.00 g)
Inspired-by, not the original. Cosmetic-grade, 0.01 g scale, glass beaker.

Jasmine sambac absolute 1.50 g + tuberose absolute 1.20 g — floral heart.
Coffee extract 0.75 g + cacao absolute 0.60 g — dark middle.
Almond fragrance oil 0.60 g + tonka bean absolute 0.60 g + vanilla absolute 0.75 g — sweet base.
Perfumer's alcohol 24.00 g (scent concentrate 6.00 g, 20%).

Mix: stir tonka, vanilla, cacao, almond first; then coffee; tuberose and jasmine last so flowers stay bright. Add alcohol in three pours, swirling each time. Funnel into a dark spray bottle; cap, date-label.
Macerate cool/dark 14 days, shaking gently daily in week one; rest 7 days to cure (21 total). If cloudy, chill overnight, filter through unbleached coffee filter.

Safety: alcohol is flammable — ventilate, gloves on, no flames. Patch-test one spray inside the elbow, wait 24 hours, skip if skin itches or reddens. Avoid eyes/broken skin; never ingest.`;

const out = process.env.ENTRY_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(`wrote ${entry.length} chars to ${out}`);
