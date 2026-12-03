import { mkdirSync, writeFileSync } from "node:fs";

const line = "Most meetings exist so nobody has to own the decision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
