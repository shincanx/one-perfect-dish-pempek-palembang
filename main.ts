// One Perfect Dish — entry 2: Pempek Palembang.
// Writes a single concrete Indonesian recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The bounty gate requires 1–1000 characters of UTF-8 text.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `PEMPEK PALEMBANG — Fish Cakes in Sweet-Sour Cuko (Serves 4)

Bite through the golden crust: springy fish cake, then the cuko hits — dark, sour, sweet, spiked with chilli — and you are on your fourth piece at the counter.

FISH CAKES: 500 g mackerel, minced · 250 g tapioca starch · 1 egg · 2 garlic cloves · 1 tsp salt · 1/2 tsp pepper · 300 ml water
CUKO: 250 g palm sugar · 500 ml water · 4 tbsp tamarind · 5 bird's eye chillies · 3 garlic cloves · 1 tsp dried shrimp · 1 tsp salt

1. Mix fish, salt, pepper, garlic, egg until sticky; fold in starch and water bit by bit. Soft and tacky, never stiff.
2. Wet hands, roll finger-length logs; for kapal selam, seal dough around a raw egg.
3. Boil in salted water till they float, 5 min. Springy, not dense.
4. Simmer cuko 10 min till it coats a spoon: sour first, sweet second, hot third.
5. Fry golden, 2 min a side. Chunk, drown in warm cuko, top with cucumber, shrimp flakes.

Mince the fish yourself — frozen paste tastes of nothing.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// The bounty gate refuses any entry.txt over 1000 characters: refuse
// to write an over-long recipe rather than silently submitting an
// invalid entry (entry 1 failed exactly this way at 2679 chars).
if (RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters; gate allows at most 1000.`);
}
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
