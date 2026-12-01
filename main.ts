// One Pack, One Seriously Upgraded Bowl — entry for @berkahmuse
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: the recipe text is a fixed constant; no input, no randomness,
// no network, no clock. Two runs always produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `MISO-BUTTER NOODLES + CRISPY NOODLE CRUNCH
1 pack instant noodles, 500ml water.
BOOST: 1 tsp miso, 10g butter, 1 tsp sesame oil, 1/2 tsp chilli crisp.
PROTEIN: 60g chicken thigh, sliced, 1 tsp soy, 1/2 tsp cornstarch, 5 min.
VEG: 40g shredded cabbage, 30g sweetcorn.
EGG: 1 egg, jammy, 6.5 min.
TOP: 1 spring onion, 1 tsp sesame, lime wedge, handful dry noodles, fried.
COOK: 1) Boil water, high heat; egg 6.5 min, ice bath, halve. 2) Same pot: noodles, chicken, corn, medium-high, 2.5 min. 3) Drain, keep 60ml; off heat, stir in seasoning + boost. 4) Toss cabbage in, 30 sec. 5) Bowl; top egg, onion, sesame, lime, crispy noodles.
VARIATIONS: Veggie: 80g fried tofu + 1 tsp peanut butter for the chicken. Fiery: 1 tsp gochujang in the broth, pickled jalapeno for the lime.
TIPS: 1) Cook noodles 30 sec under packet time; they finish in the broth, stay springy. 2) Melt miso-butter off heat so the broth stays glossy, not greasy. 3) Fry crispy noodles last; scatter at the table so they stay crunchy.`;

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
