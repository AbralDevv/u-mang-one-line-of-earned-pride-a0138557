import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "At 6:10 AM on the edge of his bed, 76-year-old Walter, post-stroke fingers shaking, works the pearl cuff button through the starched slit on his ninth try, tugs the sleeve straight, and walks downstairs already dressed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "ascii" });
