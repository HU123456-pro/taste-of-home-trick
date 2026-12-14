// Taste of Home: One Line, One Trick
// One named dish, one specific trick, within 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mom's tomato-egg noodles: fry the eggs first in smoking oil until they puff, let the tomatoes collapse into them, and serve it in the chipped blue bowl.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
