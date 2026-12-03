import { mkdirSync, writeFileSync } from "node:fs";

const line = "Nobody wants honesty; they want their opinion back in better wording.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
